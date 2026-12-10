export const id = 137;
export const ids = [137, 260];
export const modules = {
  37205: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      EverythingMenu: () => GE
    });
    var mr = or(68),
      xr = or(79),
      Vr = or(1247),
      Zr = or.n(Vr),
      dr = or(1644),
      Rr = or(1329),
      gr = or(2517),
      Xr = or(1733),
      nr = or(1259),
      Sr = or(1425);

    function Er(rr) {
      return !!rr.iconElement || !!rr.faIcon
    }

    function Br(rr) {
      let {
        items: Wr,
        link: or,
        onClick: mr,
        selectedItemId: xr,
        className: Vr,
        padStartsOnTab: Br = !0
      } = rr;
      const {
        t: Nr
      } = (0, Rr.v)(), Ur = (0, nr.h)(), zr = [];
      for (const Zr of Wr) {
        var Dr;
        const rr = zr[zr.length - 1];
        var pr;
        if (rr && rr.title === (null !== (Dr = Zr.section) && void 0 !== Dr ? Dr : null)) rr.items.push(Zr);
        else zr.push({
          title: null !== (pr = Zr.section) && void 0 !== pr ? pr : null,
          items: [Zr]
        })
      }
      const Kr = Ur && Wr.every(Er);
      return (0, Sr.jsxs)("div", {
        className: Zr()("MenuSideBarBody", Vr),
        "data-pad-tabs": "2",
        children: [zr.map(((rr, Wr) => {
          var or;
          return (0, Sr.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [rr.title && (0, Sr.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: Nr(rr.title)
            }), rr.items.map((rr => {
              var Wr;
              const or = Er(rr);
              return (0, Sr.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": xr === rr.id ? "true" : void 0,
                "data-pad-default-focus": Br && xr === rr.id || void 0,
                className: Zr()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: xr === rr.id
                }),
                onClick: () => {
                  mr(rr.id)
                },
                children: [or && (0, Sr.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Wr = rr.iconElement) && void 0 !== Wr ? Wr : (0, Sr.jsx)(dr.e, {
                    name: rr.faIcon
                  })
                }), (!Ur || !or) && (0, Sr.jsx)("div", {
                  children: Nr(rr.title)
                }), rr.redDot && (0, Sr.jsx)(gr.b, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, rr.id)
            }))]
          }, null !== (or = rr.title) && void 0 !== or ? or : Wr)
        })), or && (0, Sr.jsxs)("div", {
          ...(0, Xr.lb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": Kr ? Nr(or.title) : void 0,
          title: Kr ? Nr(or.title) : void 0,
          onClick: or.onClick,
          children: [(0, Sr.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Sr.jsx)(dr.e, {
              name: or.faIcon
            })
          }), !Kr && (0, Sr.jsx)("div", {
            children: Nr(or.title)
          }), !Kr && (0, Sr.jsx)(dr.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var Nr = or(6318);

    function Ur(rr) {
      let {
        columnRef: Wr,
        shown: or = !0,
        ...xr
      } = rr;
      const Vr = (0, mr.useRef)(null),
        {
          before: Rr,
          after: gr
        } = (0, Nr.g)(Vr, "y");
      return (0, mr.useLayoutEffect)((() => {
        const rr = Vr.current,
          Wr = rr.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Wr || 0 === rr.clientHeight) return;
        const or = parseFloat(getComputedStyle(rr).scrollPaddingTop) || 0,
          mr = rr.getBoundingClientRect(),
          xr = Wr.getBoundingClientRect();
        xr.top < mr.top + or ? rr.scrollTop -= mr.top + or - xr.top : xr.bottom > mr.bottom - or && (rr.scrollTop += xr.bottom - (mr.bottom - or))
      }), [xr.selectedItemId, or]), (0, Sr.jsxs)("div", {
        ref: Wr,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, Sr.jsx)("div", {
          ref: Vr,
          className: Zr()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: Rr,
            MenuSidebarScrollMoreBelow: gr
          }),
          children: (0, Sr.jsx)(Br, {
            ...xr
          })
        }), gr && (0, Sr.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, Sr.jsx)(dr.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var zr = or(3695),
      Dr = or(1267),
      pr = or(6457),
      Kr = or(3951),
      Lr = or(4571),
      lr = or(103),
      Qr = or(2321),
      Fr = or(3842),
      ar = or(3848),
      Cr = or(2016),
      Ar = or(1743),
      fr = or(8896),
      wr = or(20),
      Or = or(37214);

    function kr(rr) {
      let {
        setApplySettingsCallback: Wr
      } = rr;
      const {
        clientEscMenuOptions: or
      } = (0, wr.s)(["clientEscMenuOptions"]), [xr, Vr] = (0, mr.useState)(!1), [Zr, dr] = (0, mr.useState)(!1), [Rr, gr] = (0, mr.useState)(6400), [nr, Er] = (0, mr.useState)(3600), [Br, Nr] = (0, mr.useState)(!1), [Ur, zr] = (0, mr.useState)(!1);

      function Dr(rr) {
        const Wr = "screenshot" === rr ? dr : Vr;
        Wr(!0);
        const or = Br ? "normals" : Ur ? "depth" : null;
        Or.devTools.downloadScene(rr, {
          width: Rr,
          height: nr,
          colouring: or
        }).catch((rr => {
          console.error("Couldn't download the scene", rr)
        })).finally((() => {
          Wr(!1)
        }))
      }
      return (0, Sr.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Sr.jsx)(fr.b, {
          label: "Disable Ambient Occlusion",
          checked: or.disableAmbientOcclusion,
          onClick: rr => {
            wr.d.setClientEscMenuOptions({
              disableAmbientOcclusion: rr
            }), Wr((() => fr.l))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Or.devTools.supports("ambientLight") && (0, Sr.jsx)(fr.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: or.ambientLightIntensity,
          onChange: rr => {
            Or.devTools.setAmbientLightIntensity(rr).then((() => {
              wr.d.setClientEscMenuOptions({
                ambientLightIntensity: rr
              })
            })).catch((rr => {
              console.error("Couldn't set the ambient light", rr)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Or.devTools.supports("weaponRaycasts") && (0, Sr.jsx)(fr.b, {
          label: "Show Weapon Raycasts",
          checked: or.showWeaponRaycasts,
          onClick: rr => {
            wr.d.setClientEscMenuOptions({
              showWeaponRaycasts: rr
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, Sr.jsx)(fr.b, {
          label: "Hide Nametags",
          checked: or.hideNametags,
          onClick: rr => {
            wr.d.setClientEscMenuOptions({
              hideNametags: rr
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Or.devTools.supports("sceneDownload") && (0, Sr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Sr.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, Sr.jsx)(fr.b, {
              label: "Apply normal-based coloring",
              checked: Br,
              onClick: rr => {
                Nr(rr), rr && zr(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, Sr.jsx)(fr.b, {
              label: "Apply depth-based coloring",
              checked: Ur,
              onClick: rr => {
                zr(rr), rr && Nr(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, Sr.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, Sr.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, Sr.jsx)(Cr.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (rr, Wr) => {
                  const or = parseInt(rr) || 6400;
                  gr(or)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: Rr.toString()
              }), (0, Sr.jsx)("span", {
                children: "X"
              }), (0, Sr.jsx)(Cr.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (rr, Wr) => {
                  const or = parseInt(rr) || 3600;
                  Er(or)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: nr.toString()
              })]
            }), (0, Sr.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Sr.jsxs)(Xr.e, {
                onClick: () => {
                  Dr("screenshot")
                },
                disabled: Zr,
                children: [Zr && (0, Sr.jsx)(Ar.d, {}), "Download Screenshot"]
              }), (0, Sr.jsxs)(Xr.e, {
                onClick: () => {
                  Dr("glb")
                },
                disabled: xr,
                children: [xr && (0, Sr.jsx)(Ar.d, {}), "Download GLB"]
              })]
            })]
          }), (0, Sr.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var hr = or(5170),
      cr = or(773),
      br = or(1270),
      Gr = or(6460),
      tr = or(37225),
      er = or(4449),
      Ir = or(4471),
      vr = or(1806),
      Mr = or(1398),
      Jr = or(721),
      qr = or(2475),
      Hr = or(2592),
      ur = or(1793),
      Tr = or(423),
      Yr = or(675),
      sr = or(3855),
      yr = or(2426),
      ir = or(6100),
      Pr = or(1363),
      jr = or(684),
      rW = or(4348),
      WW = or(1604),
      oW = or(4276),
      mW = or(4653);

    function xW(rr) {
      let {
        preview: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), mr = (0, mW.l)(Wr, "store:retiredRankRefundText"), xr = Wr.premiumCurrency.toLocaleString();
      return (0, Sr.jsx)(Sr.Fragment, {
        children: or("store:retiredRankRefundText", {
          time: mr,
          amount: xr,
          superFriendLimit: (0, Pr.b)([Yr.v.rank]),
          friendLimit: (0, Pr.b)([])
        })
      })
    }

    function VW(rr, Wr) {
      WW.NotificationProvider.showAlertPopup({
        title: rr,
        textOpts: Wr,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function ZW(rr, Wr, or) {
      const mr = Wr instanceof jr.e ? Wr.errorMessageForUser : null;
      null === mr && console.error(`Retired rank refund: ${rr} failed:`, Wr), VW(null !== mr && void 0 !== mr ? mr : or)
    }

    function dW(rr) {
      let {
        className: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), [xr, Vr] = (0, mr.useState)(!1);
      return (0, Sr.jsx)(Xr.g, {
        className: Wr,
        loading: xr,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Vr(!0), async function() {
            let rr;
            try {
              rr = await (0, rW.g)()
            } catch (Wr) {
              return void ZW("loading the preview", Wr, "store:rankCheckFailed")
            }
            if (!0 === await WW.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, Sr.jsx)(xW, {
                  preview: rr
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const rr = await (0, rW.k)();
              (await br.userContextManager.getCurrentUserContext()).setRanks(rr.ranks), oW.premiumCurrencyWalletStore.refresh(), VW("store:retiredRankRefunded", {
                title: {
                  amount: rr.premiumCurrency.toLocaleString()
                }
              })
            } catch (Wr) {
              ZW("refunding", Wr, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Vr(!1)
          }))
        },
        children: or("store:retiredRankRefund")
      })
    }
    var RW = or(936),
      gW = or(1533);

    function XW(rr) {
      let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const [or, xr] = (0, mr.useState)((() => Wr && !0 === (0, gW.f)(rr)));
      return (0, mr.useEffect)((() => {
        if (!Wr) return;
        let or = !0;
        return (0, gW.i)(rr).then((rr => {
          or && null !== rr && xr(rr)
        })), () => {
          or = !1
        }
      }), [rr, Wr]), Wr && or
    }
    var nW = or(6083),
      SW = or(6091);
    var EW = or(5964),
      BW = or(4458),
      NW = or(2406),
      UW = or(4384),
      zW = or(2414),
      DW = or(1079),
      pW = or(4369);
    const KW = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function LW(rr, Wr) {
      return null !== Wr && void 0 !== Wr ? Wr : UW.n[rr]
    }

    function lW(rr, Wr) {
      let {
        store: or,
        managementUrl: mr
      } = rr;
      if (!(0, UW.i)(or)) return null;
      return {
        store: or,
        url: or === Wr || !(0, zW.b)(Wr) ? LW(or, mr) : null
      }
    }
    async function QW() {
      try {
        return function(rr) {
          const Wr = new Map;
          for (const {
              store: or,
              status: mr,
              autoRenewStatus: xr,
              managementUrl: Vr
            }
            of Object.values(rr.subscriptions)) !(0, UW.i)(or) || (0, UW.m)(mr) || "willNotRenew" === xr || Wr.has(or) || Wr.set(or, LW(or, Vr));
          return Array.from(Wr, (rr => {
            let [Wr, or] = rr;
            return {
              store: Wr,
              managementUrl: or
            }
          }))
        }(await (0, DW.k)((0, pW.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (rr) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", rr), null
      }
    }
    var FW = or(4393),
      aW = or(128),
      CW = or(2585),
      AW = or(1928),
      fW = or(1383),
      wW = or(4141),
      OW = or(4410);

    function kW(rr, Wr, or) {
      const mr = Yr.s[(0, Yr.n)(Yr.s, Wr)],
        xr = void 0 === mr ? void 0 : (0, aW.d)(rr.entitlements, mr.entitlementId);
      return void 0 === xr || null === xr.expiresAt || (0, UW.g)(xr) <= or ? null : xr.willRenew && null === xr.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(xr.expiresAt, or)
      } : {
        renews: !1,
        at: (0, UW.g)(xr)
      }
    }
    var hW = or(4362);
    const cW = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function bW() {
      (0, CW.h)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function GW() {
      try {
        var rr;
        const {
          offering: Wr
        } = await (0, pW.getBillingClient)().getOfferings((0, sr.q)(Yr.f.id).placementId);
        return null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.packages.find(hW.isPricedPackage)) && void 0 !== rr ? rr : null
      } catch (Wr) {
        return console.warn("Billing: loading the rank plan's price failed:", Wr), null
      }
    }

    function tW(rr) {
      const {
        userContext: Wr
      } = (0, Dr.d)(), {
        superRankInfo: or
      } = Wr, xr = (0, NW.usePurchasesAllowed)(), Vr = (0, Tr.Ic)(or), Zr = rr && xr && (Vr || Wr.ranksMayChange), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(!1), [Er, Br] = (0, mr.useState)(null);
      (0, mr.useEffect)((() => {
        if (!Zr) return;
        let rr = !1;
        const or = () => {
          Promise.all([(0, pW.getBillingClient)().getSubscriptions(), GW()]).then((or => {
            let [mr, xr] = or;
            rr || (Rr({
              for: Wr,
              answer: mr,
              pkg: xr
            }), Xr(!1))
          }), (Wr => {
            console.error("Billing: loading the player's subscriptions failed:", Wr), rr || Xr(!0)
          }))
        };
        or();
        const mr = AW.e.addRefetchListener("billing", or);
        return () => {
          rr = !0, mr()
        }
      }), [Zr, Wr]);
      const Nr = Zr && Vr && null !== dr && dr.for === Wr ? function(rr, Wr, or, mr) {
        var xr;
        const {
          customerInfo: Vr,
          actions: Zr
        } = rr, dr = Yr.s[(0, Yr.n)(Yr.s, Wr)], Rr = void 0 === dr ? void 0 : (0, aW.d)(Vr.entitlements, dr.entitlementId), gr = kW(Vr, Wr, mr);
        if (void 0 === Rr || null === gr) return null;
        const Xr = Object.entries(Vr.subscriptions).find((rr => {
          let [, Wr] = rr;
          return Wr.productId === Rr.productId && Wr.store === Rr.store && !(0, UW.m)(Wr.status)
        }));
        if (void 0 === Xr) return null;
        const [nr, Sr] = Xr, Er = (0, NW.getBillingStore)(), Br = (null === or || void 0 === or ? void 0 : or.productId) === Sr.productId && Sr.store === Er;
        return {
          key: nr,
          tierId: Wr,
          info: Sr,
          actions: null !== (xr = (0, aW.d)(Zr, nr)) && void 0 !== xr ? xr : cW,
          date: gr,
          pkg: Br ? or : null,
          storePage: lW(Sr, Er)
        }
      }(dr.answer, or.tier, dr.pkg, Date.now()) : null;

      function Ur() {
        return !(0, NW.sessionActsForAccount)(Wr) && (bW(), !0)
      }

      function zr(rr) {
        rr instanceof FW.c && "loginRequired" === rr.code ? bW() : Br(function(rr) {
          return rr instanceof FW.c && "storeUnavailable" === rr.code ? (console.warn("Billing: the store didn't take a subscription change:", rr), "store:subscriptionStoreUnavailable") : rr instanceof FW.c && "subscriptionActionUnavailable" === rr.code ? (console.warn("Billing: a subscription action billing no longer offers:", rr), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", rr), "store:subscriptionChangeFailed")
        }(rr))
      }
      return {
        subscription: Nr,
        loadFailed: Zr && Vr && gr,
        busy: nr,
        errorKey: Er,
        change: async function(rr, or) {
          if (null === Nr || nr || Ur()) return;
          if (void 0 !== or && !await or()) return;
          Sr(!0), Br(null);
          const mr = (0, pW.getBillingClient)();
          try {
            const or = await ("cancel" === rr ? mr.cancelSubscription(Nr.key) : mr.resumeSubscription(Nr.key));
            Rr({
              for: Wr,
              answer: or,
              pkg: Nr.pkg
            }), (0, OW.c)()
          } catch (xr) {
            zr(xr)
          } finally {
            Sr(!1)
          }
        },
        openManagePage: async function() {
          if (null === Nr || nr || Ur()) return;
          const rr = (0, cr.isDiscordClient)() ? null : window.open("", "_blank");
          Sr(!0), Br(null);
          try {
            const Wr = await (0, pW.getBillingClient)().subscriptionManagementUrl(Nr.key, fW.h.get().getCurrentLanguageCode());
            null === rr ? await (0, wW.h)(Wr) : (rr.opener = null, rr.location.href = Wr)
          } catch (Wr) {
            null === rr || void 0 === rr || rr.close(), zr(Wr)
          } finally {
            Sr(!1)
          }
        }
      }
    }
    var eW = or(4583);

    function IW(rr, Wr) {
      return new Date(rr).toLocaleDateString(Wr, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function vW(rr) {
      var Wr;
      let {
        showing: or,
        className: mr
      } = rr;
      const {
        t: xr,
        selectedLanguage: Vr
      } = (0, Rr.v)(), {
        subscription: gr,
        loadFailed: nr,
        busy: Er,
        errorKey: Br,
        change: Nr,
        openManagePage: Ur
      } = tW(or);
      if (nr) return (0, Sr.jsx)("div", {
        className: Zr()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", mr),
        children: xr("store:subscriptionLoadFailed")
      });
      if (null === gr) return null;
      const {
        date: zr,
        info: Dr,
        actions: pr,
        pkg: Kr,
        storePage: Lr
      } = gr, lr = zr.renews ? "store:renewsOn" : "store:endsOn", Qr = IW(zr.at, (0, Rr.l)(Vr.code, lr)), Fr = xr((0, sr.q)(gr.tierId).nameKey), ar = null !== Dr.billingIssueDetectedAt, Cr = null === Lr ? null : xr("store:manageInStore", {
        store: KW[Lr.store]
      }), Ar = null !== (Wr = null === Lr || void 0 === Lr ? void 0 : Lr.url) && void 0 !== Wr ? Wr : null;
      return (0, Sr.jsxs)("div", {
        className: Zr()("RankSubscriptionManage", mr),
        children: [(0, Sr.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [xr(lr, {
            date: Qr
          }), zr.renews && null !== Kr && (0, NW.subscriptionsSold)() && (0, Sr.jsxs)(Sr.Fragment, {
            children: [" \xb7 ", xr("store:pricePerMonth", {
              price: (0, eW.f)(Kr)
            })]
          })]
        }), ar && (0, Sr.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Sr.jsx)(dr.e, {
            name: "triangle-exclamation"
          }), " ", xr("store:paymentFailing", {
            rank: Fr
          })]
        }), null !== Cr && null === Ar && (0, Sr.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Cr
        }), (0, Sr.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Ar && (0, Sr.jsx)(Xr.g, {
            onClick: () => {
              (0, wW.h)(Ar).catch((() => {}))
            },
            children: Cr
          }), pr.manage && (0, Sr.jsx)(Xr.g, {
            disabled: Er,
            onClick: () => {
              Ur()
            },
            children: xr(ar ? "store:updatePayment" : "payments:manageSubscription")
          }), pr.resume && (0, Sr.jsx)(Xr.e, {
            loading: Er,
            onClick: () => {
              Nr("resume")
            },
            children: xr("store:resumeSubscription")
          }), pr.cancel && (0, Sr.jsx)(Xr.T, {
            loading: Er,
            onClick: () => {
              Nr("cancel", (() => async function(rr, Wr, or) {
                const mr = Date.now() >= rr.info.currentPeriodEnd;
                return !0 === await WW.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: mr ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Wr
                    },
                    subtitle: {
                      rank: Wr,
                      date: or
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(gr, Fr, IW(Dr.currentPeriodEnd, (0, Rr.l)(Vr.code, "store:cancelKeepsUntil")))))
            },
            children: xr("store:cancelSubscription")
          })]
        }), null !== Br && (0, Sr.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: xr(Br)
        })]
      })
    }
    var MW = or(2865),
      JW = or(4312),
      qW = or(4282);

    function HW(rr) {
      const {
        t: Wr,
        selectedLanguage: or
      } = (0, Rr.v)(), {
        userContext: xr
      } = (0, Dr.d)(), {
        superRankInfo: Vr
      } = xr, Zr = (0, NW.usePurchasesAllowed)(), dr = rr && ((0, Tr.Ic)(Vr) || xr.ranksMayChange) && Zr, {
        accountId: gr,
        data: Xr
      } = (0, qW.h)(OW.b, dr);
      if ((0, mr.useEffect)((() => {
          if (dr) return OW.b.watchAccount(), AW.e.addRefetchListener("billing", ((rr, Wr) => {
            "reconnected" === rr ? OW.b.refreshAfterReconnect(Wr) : OW.b.refresh()
          }))
        }), [dr]), !dr || !(0, Tr.Ic)(Vr) || null === Xr || gr !== xr.whamm) return null;
      const nr = kW(Xr, Vr.tier, Date.now());
      if (null === nr) return null;
      const Sr = nr.renews ? "store:renewsOn" : "store:endsOn",
        Er = (0, Rr.d)(or.code, Sr, nr.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Br = (0, NW.getBillingStore)(),
        Nr = null !== Br && (0, UW.i)(Br) ? function(rr, Wr) {
          const or = Object.values(rr.subscriptions).find((rr => rr.store === Wr && !(0, UW.m)(rr.status)));
          return void 0 === or ? null : LW(Wr, or.managementUrl)
        }(Xr, Br) : null;
      return {
        text: Wr(Sr, {
          date: Er
        }),
        manageUrl: Nr
      }
    }
    var uW = or(4741),
      TW = or(4796);

    function YW(rr) {
      let {
        subscribable: Wr,
        days: or,
        price: xr,
        buying: Vr,
        onBuyDays: Zr
      } = rr;
      const {
        t: dr
      } = (0, Rr.v)(), [gr, nr] = (0, mr.useState)(NW.subscriptionsSold), Er = Wr && gr;
      return (0, Sr.jsxs)(Sr.Fragment, {
        children: [Wr && (0, Sr.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, Sr.jsx)(TW.b, {
            onOfferedChange: nr,
            source: "accountSettings"
          })
        }), Er && (0, Sr.jsx)(uW.d, {
          days: or,
          price: xr,
          disabled: Vr,
          onClick: Zr
        }), !Er && (0, Sr.jsxs)(Xr.n, {
          className: "AccountSettingsSuperRankProlong",
          loading: Vr,
          onClick: Zr,
          children: [(0, Sr.jsx)(sr.k, {}), dr("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: or,
            price: xr
          })]
        })]
      })
    }
    var sW = or(37228),
      yW = or(1776),
      iW = or(5093),
      PW = or(3888);

    function jW(rr) {
      let {
        showing: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), {
        data: mr,
        failed: xr
      } = (0, qW.h)(iW.f, Wr);
      return 0 === (null === mr || void 0 === mr ? void 0 : mr.length) || null === mr && !xr ? null : (0, Sr.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Sr.jsx)("div", {
          className: "AccountSettingsLabel",
          children: or("paymentHistory:title")
        }), null === mr && xr && (0, Sr.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: or("paymentHistory:loadFailed")
        }), null !== mr && (0, Sr.jsx)("ul", {
          className: "PaymentHistoryList",
          children: mr.map((rr => (0, Sr.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Sr.jsx)(PW.e, {
              entry: rr
            }), (0, Sr.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Sr.jsx)("div", {
                children: (0, PW.k)(or, rr)
              }), (0, Sr.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(rr.at).toLocaleDateString(), "number" === typeof rr.orderId && ` \xb7 ${or("paymentHistory:order",{orderId:rr.orderId})}`]
              })]
            })]
          }, (0, iW.e)(rr))))
        })]
      })
    }
    var ro = or(4801),
      Wo = or(1374),
      oo = or(1343),
      mo = or(1574),
      xo = or(412),
      Vo = or(4102);
    const Zo = {
      appStore: {
        name: KW.appStore,
        ...xo.Pb.appStore
      },
      googlePlay: {
        name: KW.googlePlay,
        ...xo.Pb.googlePlay
      },
      discord: {
        name: KW.discord,
        ...xo.Pb.discord
      }
    };

    function Ro(rr) {
      let {
        warning: Wr,
        subscriptions: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return null !== or && 0 === or.length ? (0, Sr.jsx)(Sr.Fragment, {
        children: mr(Wr)
      }) : (0, Sr.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [mr(Wr), null === or && (0, Sr.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: mr("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== or && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: mr("auth:deleteAccountStoreSubscriptions")
          }), (0, Sr.jsx)(Vo.c, {
            className: "DeleteAccountSubtitleLinks",
            links: or.map((rr => {
              let {
                store: Wr,
                managementUrl: or
              } = rr;
              return {
                ...Zo[Wr],
                url: or
              }
            }))
          })]
        })]
      })
    }

    function go(rr) {
      let {
        deletion: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, Rr.v)(), xr = rr => null === rr ? "" : (0, Rr.d)(mr.code, Wr.message, rr, {
        dateStyle: "medium"
      });
      return (0, Sr.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [or(Wr.message, {
          date: xr(Wr.erasesAt),
          until: xr(Wr.keptUntil),
          reviewDate: xr(Wr.reviewAt)
        }), (0, Sr.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: or("auth:accountDeletionFooter")
        })]
      })
    }
    var Xo = or(6486);

    function no(rr) {
      let {
        showing: Wr
      } = rr;
      const {
        userContext: or,
        isUserContextUpdating: xr
      } = (0, Dr.d)(), {
        t: Vr
      } = (0, Rr.v)(), [Zr, dr] = (0, mr.useState)(!1), [gr, nr] = (0, mr.useState)(null), [Er, Br] = (0, mr.useState)(null), Nr = (0, mr.useRef)(Wr);
      (0, mr.useEffect)((() => (Nr.current = Wr, () => {
        Nr.current = !1
      })), [Wr]);
      const Ur = xr || Zr,
        zr = Zr || xr && (null === Er || void 0 === Er ? void 0 : Er.account) === or.whamm;
      return (0, Sr.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Sr.jsxs)(Xr.T, {
          onClick: async function() {
            if (!Zr) {
              dr(!0);
              try {
                const rr = await async function() {
                  const [rr, Wr] = await Promise.all([QW(), Eo(or)]);
                  if (!Nr.current) return Wo.b.ok();
                  const mr = (0, Mr.d)(or.getPlayerName(), !lr.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await WW.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: mr
                        }
                      },
                      subtitle: (0, Sr.jsx)(Ro, {
                        warning: So(or.hasLogin(), Wr),
                        subscriptions: rr
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Wr ? Vr("auth:deleteAccountTypedConfirm", {
                        playerName: mr
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Wo.b.ok();
                  const xr = await (0, br.postJsonWithMetricsCookiesAndJsonResponse)(`${oo.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: wr.d.get("gameState")
                  }, {
                    retries: 3
                  }, or.getMetricsCookies());
                  if (xr.error) return Wo.b.error(xr.error);
                  const {
                    deletion: Zr
                  } = xr;
                  await WW.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Sr.jsx)(go, {
                      deletion: Zr
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, cr.isDiscordClient)() && (await mo.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return Xo.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Br({
                    account: or.whamm
                  }), (0, Gr.e)(or.whamm, {
                    keepStoredGuest: !0
                  }), Wo.b.ok()
                }(), Wr = rr.isError() ? rr.asError().message : null;
                nr(Wr)
              } catch (rr) {
                console.error("Failed to delete account:", rr), nr(Vr("auth:genericDeleteAccountError"))
              }
              dr(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Ur,
          children: [zr && (0, Sr.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Sr.jsx)(Ar.d, {})
          }), Vr("auth:deleteAccount")]
        }), gr && (0, Sr.jsx)("div", {
          className: "DeleteAccountError",
          children: gr
        })]
      })
    }

    function So(rr, Wr) {
      return (0, cr.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : rr ? "auth:deleteAccountLossWarning" : Wr ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Eo(rr) {
      try {
        const {
          accountCreatedAt: Wr
        } = await (0, DW.k)(ur.e.getPlayerProfile(rr, {
          lowerCaseName: rr.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Wr && Date.now() - Wr >= 7 * Tr.i
      } catch (Wr) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Wr), !0
      }
    }
    var Bo = or(4912),
      No = or(5933),
      Uo = or(5928);

    function zo(rr) {
      let {
        showing: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), {
        data: mr,
        failed: xr
      } = (0, qW.h)(Bo.b, Wr), Vr = null === mr ? null : (0, Bo.d)(mr);
      return (0, Sr.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Sr.jsx)("div", {
          className: "AccountSettingsLabel",
          children: or("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Vr && !xr && (0, Sr.jsx)(Ar.d, {}), null === Vr && xr && (0, Sr.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [or("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Sr.jsx)(Xr.e, {
            className: "SmallTextLight",
            onClick: () => {
              Bo.b.refresh()
            },
            children: or("general:tryAgain")
          })]
        }), 0 === (null === Vr || void 0 === Vr ? void 0 : Vr.length) && (0, Sr.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: or("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Vr && Vr.length > 0 && (0, Sr.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Vr.map((rr => {
            let {
              name: Wr,
              exclusion: mr
            } = rr;
            const xr = Uo.g[mr];
            return (0, Sr.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Sr.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Wr
              }), (0, Sr.jsx)(Xr.g, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, No.e)(xr, Wr, {
                    chatMessage: null
                  })
                },
                children: or(Uo.i[xr].text)
              })]
            }, Wr)
          }))
        })]
      })
    }
    const Do = (0, mr.memo)((function(rr) {
      var Wr, or;
      let {
        showing: xr,
        inGame: Vr
      } = rr;
      const {
        t: gr,
        selectedLanguage: nr
      } = (0, Rr.v)(), {
        hideSocialLocationFrom: Er
      } = (0, wr.s)(["hideSocialLocationFrom"]), Br = (0, NW.usePurchasesAllowed)(), Nr = (0, ro.i)();
      (0, BW.i)();
      const Ur = (0, zr.d)(),
        {
          userContext: pr,
          isUserContextUpdating: Kr
        } = (0, Dr.d)(),
        [Lr, Qr] = (0, mr.useState)(null !== (Wr = pr.getPlayerName()) && void 0 !== Wr ? Wr : ""),
        [Fr, ar] = (0, mr.useState)(null),
        Or = (0, Tr.rc)((0, Rr.l)(nr.code, "general:timeLeft"), pr.superRankInfo),
        kr = null === (or = HW(xr)) || void 0 === or ? void 0 : or.text,
        jr = Date.now(),
        rW = (0, yr.g)(jr),
        WW = (0, sr.y)(jr),
        oW = (0, yr.d)(jr),
        mW = (0, sr.q)(rW.id),
        {
          purchasing: xW,
          error: VW,
          purchase: ZW
        } = (0, er.d)(Ir.d),
        gW = oW && (0, Sr.jsxs)(Xr.n, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, JW.c)({
              productId: WW.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Sr.jsx)(sr.k, {}), gr(mW.giftKey)]
        }),
        UW = (0, sr.o)(pr.getPlayerRanks(), jr),
        zW = (0, sr.s)(pr.superRankInfo, jr),
        DW = function() {
          var rr;
          return XW(RW.E, (null !== (rr = (0, SW.e)()) && void 0 !== rr ? rr : nW.k).settingsLine)
        }(),
        pW = (0, EW.c)(null !== zW && void 0 !== zW ? zW : jr, "superRankEnds:settingsLine"),
        KW = rW.id !== Yr.v.id || (0, Tr.Ic)(pr.superRankInfo),
        LW = KW && !UW && (0, Tr.Ic)(pr.superRankInfo) ? pr.superRankInfo : null,
        lW = Or ? gr("general:timeLeft", {
          time: Or
        }) : !(KW && Br) && kr,
        [QW, FW] = (0, mr.useState)(!1),
        [aW, CW] = (0, mr.useState)(!1),
        AW = (0, mr.useRef)(null),
        fW = (0, mr.useRef)(null);
      (0, hr.b)(fW, Vr);
      const wW = (0, mr.useRef)(null),
        OW = (0, qr.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        kW = pr !== br.NULL_USER_CONTEXT && !pr.isLoggedIn(),
        hW = kW && 0 !== (null === OW || void 0 === OW ? void 0 : OW.length),
        cW = kW && !pr.hasLogin(),
        [bW, GW] = (0, mr.useState)([]),
        [tW, eW] = (0, mr.useState)(!1),
        IW = pr.playerHasRank("youtuber"),
        qW = (0, mr.useCallback)((() => ur.e.getPlayerProfile(pr, {
          lowerCaseName: pr.getPlayerName().toLowerCase()
        }).then((rr => {
          GW(rr.socialLinks)
        })).catch((rr => {
          console.error("Failed to refresh social links", rr)
        }))), [pr]);

      function uW(rr) {
        rr !== Lr && ((0, Mr.q)(rr) ? (rr = (0, Mr.r)(rr), ar(gr("homePage:nameCharacters"))) : ar(null), AW.current && (AW.current.value = rr), Qr(rr))
      }
      return (0, mr.useEffect)((() => (!0 === xr ? (clearInterval(wW.current), wW.current = setInterval(Ur, 1e3)) : clearInterval(wW.current), () => {
        clearInterval(wW.current)
      })), [xr, Ur]), (0, mr.useEffect)((() => {
        var rr;
        Qr(null !== (rr = pr.getPlayerName()) && void 0 !== rr ? rr : "")
      }), [pr]), (0, mr.useEffect)((() => {
        if (!xr || !IW || Kr) return;
        let rr = !1;
        return eW(!0), GW([]), ur.e.getPlayerProfile(pr, {
          lowerCaseName: pr.getPlayerName().toLowerCase()
        }).then((Wr => {
          rr || GW(Wr.socialLinks)
        })).catch((rr => {
          console.error("Failed to load social links", rr)
        })).finally((() => {
          rr || eW(!1)
        })), () => {
          rr = !0
        }
      }), [xr, IW, Kr, pr]), (0, Sr.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Vr && (0, Sr.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: gr("settingsMenu:accountSettingsInGameWarning")
        }), (0, Sr.jsxs)("div", {
          ref: fW,
          className: Zr()("AccountSettingsLockable", {
            AccountSettingsLocked: Vr
          }),
          "data-pad-ignore": Vr || void 0,
          children: [(0, Sr.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, Sr.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [gr("homePage:discordNamePopupTitle"), (0, Sr.jsxs)(vr.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, Jr.f)({
                  name: pr.getPlayerName()
                }),
                onClick: () => {
                  wr.d.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, Sr.jsx)(dr.e, {
                  name: "arrow-up-right-from-square"
                }), " ", gr("profileCard:viewProfile")]
              })]
            }), (0, Sr.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, Sr.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [lr.featureFlags.canChangeName && (0, Sr.jsx)(Cr.e, {
                  className: "EnterName",
                  placeholderText: gr("homePage:enterName"),
                  maxLength: Mr.l,
                  defaultValue: Lr,
                  onValueChange: rr => {
                    uW(rr)
                  },
                  forcedText: QW || !lr.featureFlags.canChangeName ? Lr : null,
                  blurOnEnter: !0,
                  domRef: AW
                }), (0, Sr.jsx)(Xr.e, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    uW((0, Mr.h)())
                  },
                  children: (0, Sr.jsx)(dr.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !lr.featureFlags.canChangeName && (0, Sr.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Mr.d)(Lr, !lr.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, Sr.jsx)(Xr.e, {
                className: "ChooseNameButton",
                disabled: QW || Lr === pr.getPlayerName(),
                onClick: () => {
                  Lr.length < Mr.n ? ar(gr("homePage:changeNameMinLengthError", {
                    length: Mr.n
                  })) : Lr.length > Mr.l ? ar(gr("homePage:changeNameMaxLengthError", {
                    length: Mr.l
                  })) : (FW(!0), ar(null), (0, tr.h)(pr, Lr).then((rr => {
                    FW(!1), "taken" === rr.outcome ? ar(gr("homePage:nameTaken")) : "refused" === rr.outcome ? ar(rr.message) : "failed" === rr.outcome && ar(gr((0, tr.g)(rr.failure)))
                  })))
                },
                children: gr("general:choose")
              })]
            }), Fr && (0, Sr.jsx)("div", {
              className: "ChooseAccNameError",
              children: Fr
            })]
          }), (0, Sr.jsx)(fr.b, {
            label: (() => {
              if ((0, Pr.m)(Er)) {
                const rr = (0, Rr.l)(nr.code, "general:timeLeft"),
                  Wr = (0, Tr.hb)(rr, Date.now(), Er + Pr.k);
                return `${gr("settingsMenu:hideSocialLocation")} (${gr("general:timeLeft",{time:Wr})})`
              }
              return gr("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const rr = !(0, Pr.m)(Er);
              (0, yW.reportAnalyticsClick)({
                id: "social.hide_location",
                value: rr ? "on" : "off"
              }), CW(!0), ur.e.setHideSocialLocation(pr, rr).then((() => {
                wr.d.set({
                  hideSocialLocationFrom: rr ? Date.now() : null
                })
              })).finally((() => {
                CW(!1)
              }))
            },
            checked: (0, Pr.m)(Er),
            disabled: aW
          }), IW && (0, Sr.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Sr.jsx)("div", {
              className: "AccountSettingsLabel",
              children: gr("settingsMenu:socialLinks")
            }), tW && (0, Sr.jsx)(Ar.d, {}), !tW && (0, Sr.jsx)(sW.d, {
              socialLinks: bW,
              editable: !0,
              userContext: pr,
              onLinksUpdated: qW
            })]
          }), (0, Sr.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Sr.jsx)("div", {
              className: "AccountSettingsLabel",
              children: gr(hW ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Sr.jsx)(Hr.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), lr.featureFlags.useLogin && (null !== pr.loggedInInfo || pr.isLoggedIn()) && (0, Sr.jsxs)(Sr.Fragment, {
              children: [(0, Sr.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Sr.jsxs)(Xr.T, {
                onClick: () => {
                  (0, Gr.e)(pr.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: pr.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, Sr.jsx)(dr.e, {
                  name: "right-from-bracket"
                }), gr("auth:signOut")]
              })]
            })]
          }), null !== LW && (0, Sr.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Sr.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Sr.jsx)(sr.i, {
                tierId: LW.tier
              })
            }), (0, Sr.jsx)(vW, {
              showing: xr
            })]
          }), !UW && Br && (0, Sr.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Sr.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Sr.jsx)(sr.i, {
                tierId: rW.id
              })
            }), null !== zW && (0, Sr.jsx)(ir.c, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: zW,
              timeLeft: DW ? pW : void 0
            }), (0, Sr.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, Sr.jsxs)(Xr.n, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, MW.n)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Sr.jsx)(sr.k, {}), gr(null !== zW ? "store:upgradeToHyperRank" : mW.getKey)]
              }), null !== zW && (0, Sr.jsx)(dW, {
                className: "AccountSettingsSuperRankProlong"
              }), gW]
            }), (0, Sr.jsx)(ro.e, {
              ...Nr
            })]
          }), UW && (0, Sr.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Sr.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, Sr.jsx)(sr.i, {
                tierId: rW.id
              }), lW && (0, Sr.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", lW, ")"]
              })]
            }), KW && (0, Sr.jsx)(vW, {
              showing: xr
            }), Br && oW && (0, Sr.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, Tr.Ic)(pr.superRankInfo) && (0, Sr.jsx)(YW, {
                subscribable: rW.id === Yr.f.id,
                days: WW.product.days,
                price: WW.price,
                buying: xW,
                onBuyDays: () => {
                  ZW(WW.id, "accountSettings")
                }
              }), gW]
            }), VW && (0, Sr.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: gr(VW)
            }), (0, Sr.jsx)(ro.e, {
              ...Nr
            })]
          }), (0, Sr.jsx)(jW, {
            showing: xr
          }), lr.featureFlags.useSocialFeatures && (0, Sr.jsx)(zo, {
            showing: xr
          }), (0, Sr.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, Sr.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, Sr.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: gr(po(cW, hW))
              }), (0, cr.isDiscordClient)() && (0, Sr.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: gr("auth:discordActivityKickWarning")
              }), (0, Sr.jsx)(no, {
                showing: xr
              })]
            }), (0, Sr.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: gr(cW ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function po(rr, Wr) {
      return rr ? Wr ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var Ko = or(37237),
      Lo = or(5452),
      Qo = or(1718),
      Fo = or(2376),
      ao = or(11430),
      Co = or(37255);

    function Ao() {
      const {
        t: rr
      } = (0, Rr.v)();
      return (0, Fo.j)("localPlayerAlive") ? (0, Sr.jsx)(ao.b, {
        icon: "camera-alt",
        title: rr("screenshotMode:title"),
        sub: rr("screenshotMode:entrySub"),
        onClick: Co.h
      }) : null
    }
    var fo = or(37280);
    const wo = (0, mr.memo)((function(rr) {
        let {
          inGame: Wr
        } = rr;
        const {
          t: or,
          selectedLanguage: mr
        } = (0, Rr.v)(), {
          clientEscMenuOptions: xr,
          showDebugOverlay: Vr,
          isTouchScreen: Zr
        } = (0, wr.s)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), dr = (0, Kr.n)("hideCoordinates");
        let gr = "settingsMenu:showCoordinates",
          Xr = "settingsMenu:showChunkCoordinates";

        function nr(rr) {
          const Wr = new Intl.DisplayNames([rr], {
            type: "language"
          }).of(rr);
          return Wr.charAt(0).toUpperCase() + Wr.slice(1)
        }
        return dr && (gr = "settingsMenu:showCoordinatesHidden", Xr = "settingsMenu:showChunkCoordinatesHidden"), (0, Sr.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Wr && lr.featureFlags.canUseInviteLinks && (0, Sr.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Sr.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: or("settingsMenu:inviteLink")
            }), (0, Sr.jsx)(Ko.c, {})]
          }), (0, Sr.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Sr.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: or("settingsMenu:language")
            }), (0, Sr.jsx)(Lo.e, {
              options: Object.entries(Rr.g).map((rr => {
                let [Wr, or] = rr;
                return {
                  label: (0, Sr.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, Sr.jsx)("img", {
                      src: or.flagImg,
                      alt: "flag"
                    }), (0, Sr.jsxs)("span", {
                      children: [nr(Wr), " ", (0, Sr.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Wr, ")"]
                      })]
                    })]
                  }),
                  value: Wr
                }
              })),
              value: mr.code,
              onChange: rr => {
                fW.h.get().setCurrentLanguage(rr.value)
              }
            })]
          }), Wr && Zr && (0, fo.d)() && (0, Sr.jsx)(Ao, {}), !(0, lr.isMobileApp)() && (0, Qo.k)() && lr.featureFlags.useForceRotateForceFullscreenOverlay && (0, Sr.jsx)(fr.b, {
            label: or("settingsMenu:disableFullscreenMode"),
            checked: xr.disableFullscreen,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                disableFullscreen: rr
              })
            }
          }), (0, Sr.jsx)(fr.b, {
            label: or(gr),
            checked: xr.showCoordinates,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showCoordinates: rr
              })
            },
            disabled: dr
          }), (0, Sr.jsx)(fr.b, {
            label: or(Xr),
            checked: xr.showChunkCoordinates,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showChunkCoordinates: rr
              })
            },
            disabled: dr
          }), (0, Sr.jsx)(fr.b, {
            label: or("settingsMenu:showFps"),
            checked: xr.showFPS,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showFPS: rr
              })
            }
          }), (0, Sr.jsx)(fr.b, {
            label: or("settingsMenu:disableBunnyHopping"),
            checked: xr.disableBunnyHopping,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                disableBunnyHopping: rr
              })
            }
          }), (0, mo.t)() && (0, Sr.jsx)(fr.b, {
            label: or("settingsMenu:showChat"),
            checked: xr.showChat,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showChat: rr
              })
            }
          }), (0, Sr.jsx)(fr.b, {
            label: or("settingsMenu:showDebugOverlay"),
            checked: Vr,
            onClick: rr => {
              wr.d.set({
                showDebugOverlay: rr
              })
            }
          }), lr.featureFlags.useSocialFeatures && (0, Sr.jsx)(fr.b, {
            label: or("settingsMenu:showFriendOnlineToasts"),
            checked: xr.showFriendOnlineToasts,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showFriendOnlineToasts: rr
              })
            }
          }), (0, Sr.jsx)(fr.b, {
            label: or("settingsMenu:showNewItemIndicator"),
            checked: xr.showNewItemIndicator,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showNewItemIndicator: rr
              })
            }
          }), (0, Sr.jsx)(fr.b, {
            label: or("settingsMenu:showTeamSymbols"),
            checked: xr.showTeamSymbols,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showTeamSymbols: rr
              })
            },
            circleInfoText: or("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Oo = (0, mr.memo)((function() {
        const {
          t: rr
        } = (0, Rr.v)(), {
          soundVolume: Wr,
          musicVolume: or,
          clientEscMenuOptions: mr
        } = (0, wr.s)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, Sr.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, Sr.jsx)(fr.i, {
            name: rr("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: or,
            onChange: rr => {
              wr.d.set({
                musicVolume: Math.round(100 * rr) / 100
              })
            },
            format: rr => rr.toFixed(2)
          }), (0, Sr.jsx)(fr.i, {
            name: rr("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Wr,
            onChange: rr => {
              wr.d.set({
                soundVolume: Math.round(100 * rr) / 100
              })
            },
            format: rr => rr.toFixed(2)
          }), (0, Sr.jsx)(fr.b, {
            label: rr("settingsMenu:showSoundDirections"),
            checked: mr.showSoundDirections,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showSoundDirections: rr
              })
            },
            circleInfoText: rr("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var ko = or(1048),
      ho = or(1725),
      co = or(2821),
      bo = or(2804),
      Go = or(2635);
    const to = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function eo() {
      const {
        t: rr
      } = (0, Rr.v)(), Wr = (0, Go.d)(), {
        mobilePushNotificationsCanAsk: or
      } = (0, wr.s)(["mobilePushNotificationsCanAsk"]), [xr, Vr] = (0, mr.useState)(null), [Zr, dr] = (0, mr.useState)(!1), [gr, nr] = (0, mr.useState)(null), [Er, Br] = (0, mr.useState)(!1), Nr = (0, mr.useCallback)((() => {
        (0, co.d)().then((rr => {
          Wr.current && (Vr(rr), dr(!1))
        })).catch((rr => {
          console.error("Failed to load push notification targets:", rr), Wr.current && dr(!0)
        }))
      }), [Wr]), Ur = (0, mr.useCallback)((() => {
        (0, bo.g)().then((rr => {
          Wr.current && nr((() => rr))
        }))
      }), [Wr]);
      (0, mr.useEffect)((() => {
        Nr()
      }), [Nr]), (0, mr.useEffect)((() => {
        Ur()
      }), [Ur, or]), (0, ho.e)(co.j, Nr);
      const zr = null === xr ? [] : Object.keys(to).filter((rr => xr[rr] > 0));
      return (0, Sr.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Sr.jsx)("div", {
          className: "SliderText",
          children: rr("notificationSettings:pushNotifications")
        }), null === xr && Zr && (0, Sr.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: rr("notificationSettings:pushTargetsLoadFailed")
        }), null !== xr && 0 === zr.length && (0, Sr.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: rr("notificationSettings:pushTargetsNone")
        }), zr.length > 0 && (0, Sr.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: zr.map((Wr => {
            var or;
            return (0, Sr.jsx)("li", {
              children: rr(to[Wr], {
                count: null !== (or = null === xr || void 0 === xr ? void 0 : xr[Wr]) && void 0 !== or ? or : 0
              })
            }, Wr)
          }))
        }), null !== gr && (0, Sr.jsx)(Xr.e, {
          className: "PushNotificationSettingsButton",
          loading: Er,
          onClick: () => {
            Br(!0), gr().catch((rr => {
              console.error("Failed to turn on push notifications:", rr)
            })).finally((() => {
              Wr.current && (Br(!1), Ur())
            }))
          },
          children: rr("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Io = or(4187),
      vo = or(2792),
      Mo = or(1933),
      Jo = or(37);
    async function qo() {
      return "dailyDropReminderAsked_" + (await br.userContextManager.getCurrentUserContext()).whamm
    }

    function Ho(rr) {
      return async function(rr) {
        if (rr.remindersOn || (0, wr.h)(wr.d.get("gameState"))) return null;
        const Wr = await qo();
        if (null !== Jo.g.getItem(Wr)) return null;
        const [or, mr] = await Promise.all([(0, bo.g)().catch((rr => (console.error("Couldn't tell whether this device can take push notifications:", rr), null))), uo()]);
        if (null === or && !mr) return null;
        if (null !== or && ((0, vo.d)() || (0, bo.j)())) return null;
        return {
          askedKey: Wr,
          requester: or
        }
      }(rr).catch((rr => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", rr), null)))
    }

    function uo() {
      return (0, co.d)().then((rr => rr.app + rr.browser + rr.msnPlay > 0), (rr => (console.error("Couldn't tell where push notifications reach this account:", rr), !0)))
    }
    async function To(rr) {
      const Wr = (0, Io.w)({
          remindersOn: !0
        }),
        or = null === rr ? Promise.resolve() : rr(),
        [mr, xr] = await Promise.allSettled([Wr, or]);
      "rejected" === mr.status && console.error("Failed to turn on Lucky Skin Block reminders:", mr.reason), "rejected" === xr.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", xr.reason), "rejected" !== mr.status && "rejected" !== xr.status || Mo.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Yo = {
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
      so = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function yo(rr) {
      let {
        setting: Wr,
        value: or
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = (0, Go.d)(), [dr, gr] = (0, mr.useState)(null), [Xr, nr] = (0, mr.useState)(!1), [Er, Br] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        "remindersOn" === Wr && (0, bo.g)().then((rr => {
          Vr.current && Br((() => rr))
        }), (rr => {
          console.error("Couldn't tell whether this device can take push notifications:", rr)
        }))
      }), [Wr, Vr]), (0, Sr.jsx)(fr.b, {
        className: Zr()({
          DailyDropSettingFailed: Xr
        }),
        label: xr(so[Wr].label),
        checked: null !== dr && void 0 !== dr ? dr : or,
        note: Xr ? xr("dailyDrop:settingFailed") : void 0,
        onClick: rr => {
          null === dr && (gr(rr), nr(!1), rr && null !== Er && Er().catch((rr => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", rr)
          })), (0, Io.s)("daily_drop.setting", `${so[Wr].reportAs}_${rr?"on":"off"}`), "remindersOn" === Wr && qo().then((rr => {
            Jo.g.setItem(rr, !0)
          }), (rr => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", rr)
          })), (0, Io.w)("hidden" === Wr ? {
            hidden: rr
          } : {
            remindersOn: rr
          }).catch((rr => {
            console.error(`Failed to save the Lucky Skin Block's ${Wr} setting:`, rr), Vr.current && nr(!0)
          })).finally((() => {
            Vr.current && gr(null)
          })))
        }
      })
    }
    const io = (0, mr.memo)((function() {
      const {
        t: rr
      } = (0, Rr.v)(), {
        clientEscMenuOptions: Wr
      } = (0, wr.s)(["clientEscMenuOptions"]), {
        userContext: or
      } = (0, Dr.d)(), mr = or.dailyDrop;
      return (0, Sr.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [lr.featureFlags.useSocialFeatures && (0, Sr.jsx)(fr.f, {
          label: rr("notificationSettings:friendRequests"),
          options: ko.e.map((Wr => ({
            value: Wr,
            label: rr(Yo[Wr].label)
          }))),
          value: Wr.friendRequestNotifications,
          onChange: rr => {
            wr.d.setClientEscMenuOptions({
              friendRequestNotifications: rr
            })
          },
          circleInfoText: (0, Sr.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: ko.e.map((Wr => (0, Sr.jsxs)("div", {
              children: [(0, Sr.jsx)("b", {
                children: rr(Yo[Wr].label)
              }), ": ", rr(Yo[Wr].info)]
            }, Wr)))
          })
        }), null !== mr && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)(yo, {
            setting: "remindersOn",
            value: mr.remindersOn
          }), (0, Sr.jsx)(yo, {
            setting: "hidden",
            value: mr.hidden
          })]
        }), (0, Sr.jsx)(eo, {})]
      })
    }));
    var Po = or(37284),
      jo = or(860),
      rm = or(958),
      Wm = or(1008),
      om = or(5223),
      mm = or(5215),
      xm = or(699),
      Vm = or(25),
      Zm = or(1087),
      dm = or(1106),
      Rm = or(1090);

    function gm() {
      const {
        t: rr
      } = (0, Rr.v)(), {
        clientEscMenuOptions: Wr
      } = (0, wr.s)(["clientEscMenuOptions"]), or = (0, Rm.i)(Zm.q), xr = (0, mr.useRef)({
        landscape: !1,
        portrait: !1
      });
      xr.current.landscape ||= (0, dm.c)(), xr.current.portrait ||= (0, dm.d)();
      const Vr = function(rr, Wr, or) {
        return rr ? Wr ? ["portrait", "landscape"] : ["portrait"] : or ? ["landscape", "portrait"] : ["landscape"]
      }(or, xr.current.landscape, xr.current.portrait);
      return (0, Sr.jsx)(Sr.Fragment, {
        children: Vr.map((or => {
          const mr = function(rr) {
              return "portrait" === rr ? "cameraFOVPortrait" : "cameraFOV"
            }(or),
            xr = "portrait" === or || Vr.length > 1,
            Zr = rr("portrait" === or ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Sr.jsx)(fr.i, {
            name: xr ? `${rr("settingsMenu:fieldOfView")} (${Zr})` : rr("settingsMenu:fieldOfView"),
            min: Zm.k,
            max: Zm.h,
            step: 1,
            initValue: Wr[mr],
            onChange: rr => {
              wr.d.setClientEscMenuOptions("cameraFOVPortrait" === mr ? {
                cameraFOVPortrait: rr
              } : {
                cameraFOV: rr
              })
            }
          }, or)
        }))
      })
    }
    var Xm = or(37282);
    var nm = or(2280),
      Sm = or(6241),
      Em = or(6144);
    const Bm = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Nm(rr) {
      return Bm.has(rr) ? Qr.gameBridge.lookup("qL", null) : null
    }

    function Um(rr) {
      if (!(0, xm.E)(wr.d.get("clientEscMenuOptions")[rr])) return wr.d.get("clientEscMenuOptions")[rr];
      const Wr = Nm(rr);
      return null !== Wr ? Wr[Bm.get(rr)] : Jo.g.getItem(rr)
    }

    function zm(rr, Wr, or) {
      return null !== or && rr >= Wr && or > rr
    }

    function Dm(rr) {
      let Wr, or = null;
      const mr = {
        own(mr) {
          const xr = function(rr, Wr) {
            if ((0, xm.E)(Jo.g.getItem(rr))) return null;
            const or = "vertical" === Bm.get(rr) ? 1 : 0;
            return (0, nm.h)((0, Sm.f)()[or], Wr[or], (0, Po.c)(Wr)[or])
          }(rr, mr);
          return void 0 !== Wr && xr === Wr || (or = xr), or
        },
        toSave(rr, or, xr) {
          const Vr = mr.own(xr);
          return Wr = zm(rr, or, Vr) ? Vr : rr, Wr
        }
      };
      return mr
    }

    function pm(rr, Wr, or) {
      return mr => {
        const xr = Wr.own(or);
        return zm(mr, rr, xr) ? `\u2066${`${xr}\xa0\u2192\xa0${mr}`}\u2069` : String(mr)
      }
    }

    function Km(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wr;
      if ("useTouchControls" === rr) return void(0, Em.e)(Wr);
      rr in wr.d.get("clientEscMenuOptions") && wr.d.setClientEscMenuOptions({
        [rr]: Wr
      });
      const mr = Nm(rr);
      null !== mr && Qr.gameBridge.send("setChunkAddDistance", {
        ...mr,
        [Bm.get(rr)]: Wr
      }), Jo.g.setItem(rr, or)
    }
    var Lm = or(6249),
      lm = or(37293);

    function Qm() {
      var rr;
      const {
        t: Wr
      } = (0, Rr.v)(), {
        clientEscMenuOptions: or
      } = (0, wr.s)(["clientEscMenuOptions"]), [xr, Vr] = (0, mr.useState)(!1), [Zr, dr] = (0, mr.useState)(!1), gr = () => {
        Vr((0, lm.t)()), dr((0, Lm.d)("pixelScale"))
      };
      (0, mr.useEffect)((() => (gr(), (0, lm.C)(gr))), []), (0, ho.e)("appManagerUpdated|clientEscMenuOptions", gr);
      const Xr = or.pixelSmoothing && (Zr || xr) ? (0, Sr.jsx)(Fm, {
        on: !Zr
      }) : null;
      return (0, Sr.jsx)(fr.i, {
        name: Wr("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (rr = or.pixelScale) && void 0 !== rr ? rr : 1,
        onChange: rr => {
          const Wr = rr !== wr.d.get("clientEscMenuOptions").pixelScale || (0, lm.r)();
          Wr && (0, Lm.g)("pixelScale"), wr.d.setClientEscMenuOptions({
            pixelScale: rr
          }), Wr && (0, lm.d)()
        },
        circleInfoText: Wr("settingsMenu:pixelScaleInfo"),
        note: xr ? Wr("settingsMenu:pixelScaleLowered") : void 0,
        format: rr => `${rr}x`,
        labelAction: Xr
      })
    }

    function Fm(rr) {
      let {
        on: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)();
      return (0, Sr.jsx)(Xr.cb, {
        ariaLabel: or("settingsMenu:pixelScaleAutoLabel"),
        active: Wr,
        pressed: Wr,
        onClick: () => {
          Wr ? (0, Lm.g)("pixelScale") : ((0, Lm.b)("pixelScale"), wr.d.setClientEscMenuOptions({
            pixelScale: (0, lr.getDeviceDefaultPixelScale)()
          })), (0, lm.d)()
        },
        children: or("settingsMenu:pixelScaleAuto")
      })
    }
    var am = or(37305),
      Cm = or(37307),
      Am = or(37311);

    function fm(rr) {
      var Wr, xr, Vr;
      let {
        minChunkAddDist: dr,
        getValue: gr,
        onChange: Xr,
        setApplySettingsCallback: nr
      } = rr;
      const {
        t: Er
      } = (0, Rr.v)(), {
        clientEscMenuOptions: Br
      } = (0, wr.s)(["clientEscMenuOptions", "showDistantNametags"]), Nr = (0, mr.useRef)(Br.antiAliasing), Ur = (0, mr.useRef)(Br.useWebGpu), [zr, Dr] = (0, mr.useState)(null), [pr, Lr] = (0, mr.useState)(!1), [Qr, Fr] = (0, mr.useState)((() => (0, mm.g)(lr.featureFlags.settings.canUseShaderPacks))), [ar] = (0, mr.useState)((() => wr.d.isWebGpuDefaultOff())), [Cr] = (0, mr.useState)(rm.k), [Ar] = (0, mr.useState)(Wm.i), [kr] = (0, mr.useState)((() => !0 === Jo.g.getItem(xo.fc)));
      (0, mr.useEffect)((() => {
        let rr = !1;
        return (0, lr.hasUsableWebGpuAdapter)().then((async Wr => {
          const or = !Wr && await (0, Am.f)();
          rr || (Dr(Wr || or), Lr(or))
        })), (0, mm.j)(lr.featureFlags.settings.canUseShaderPacks) && (0, om.f)().then((async Wr => {
          const mr = null !== Wr && await async function(rr) {
            const [{
              isShaderPackActive: Wr
            }, {
              loadPageShaderPackCompiler: mr
            }] = await Promise.all([or.e(176).then((() => or(8866))), Promise.all([or.e(104), or.e(171)]).then((() => or(8823)))]);
            return Wr(rr, await mr())
          }(Wr);
          rr || Fr(mr)
        })), () => {
          rr = !0
        }
      }), []);
      const hr = (!(Qr && !kr) || !pr) && zr,
        cr = function(rr, Wr, or, mr, xr, Vr) {
          return Vr ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, Xm.d)(or, mr) && !0 === Wr ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Wr ? "settingsMenu:newWebGpu" : xr ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: rr && !1 !== Wr,
            disabled: !0 !== Wr
          }
        }(Br.useWebGpu, hr, Qr, ar, Cr, Ar),
        br = (0, Kr.n)("lightingOverride"),
        Gr = !(0, xm.E)(br);
      let tr = "settingsMenu:enableLighting";
      Gr && (tr = br ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const er = rr => {
          var Wr, or;
          const mr = null !== (Wr = rr.antiAliasing) && void 0 !== Wr ? Wr : Br.antiAliasing,
            xr = null !== (or = rr.useWebGpu) && void 0 !== or ? or : Br.useWebGpu,
            Vr = mr !== Nr.current || xr !== Ur.current;
          nr(Vr ? () => fr.l : null)
        },
        Ir = (0, Kr.n)("fogChunkDistanceOverride"),
        vr = (0, Kr.n)("fogBlockDistanceOverride"),
        Mr = !(0, xm.E)(Ir) || !(0, xm.E)(vr),
        Jr = Mr ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [qr, Hr] = (0, Po.c)(dr),
        [ur, Tr] = (0, Cm.b)(dr),
        Yr = Er("settingsMenu:chunkLoadDistanceDeviceLimit"),
        sr = Math.min(null !== (Wr = gr("chunkHorizAddDist")) && void 0 !== Wr ? Wr : dr[0], ur),
        [yr] = (0, mr.useState)((() => Dm("chunkHorizAddDist"))),
        [ir] = (0, mr.useState)((() => Dm("chunkVertAddDist"))),
        Pr = !Mr && function(rr, Wr) {
          return !0 === rr.showFog && rr.fogChunkDistance > Wr
        }(Br, sr);
      return (0, Sr.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Sr.jsx)(fr.i, {
          name: Er("settingsMenu:horizontalChunkLoadDistance"),
          min: dr[0],
          max: qr,
          selectableMax: ur,
          cappedNote: Yr,
          cappedNoteOnPush: !0,
          formatLabel: pm(ur, yr, dr),
          step: 1,
          initValue: sr,
          onChange: rr => {
            !0 === gr("showFog") && rr < gr("fogChunkDistance") && Xr("fogChunkDistance", rr), Xr("chunkHorizAddDist", rr, yr.toSave(rr, ur, dr)), Vm.l.Un("updatedChunkLoadDist")
          },
          circleInfoText: Er("settingsMenu:chunkLoadDistanceInfo")
        }), (0, Sr.jsx)(fr.i, {
          name: Er("settingsMenu:verticalChunkLoadDistance"),
          min: dr[1],
          max: Hr,
          selectableMax: Tr,
          cappedNote: Yr,
          cappedNoteOnPush: !0,
          formatLabel: pm(Tr, ir, dr),
          step: 1,
          initValue: Math.min(null !== (xr = gr("chunkVertAddDist")) && void 0 !== xr ? xr : dr[1], Tr),
          onChange: rr => {
            Xr("chunkVertAddDist", rr, ir.toSave(rr, Tr, dr)), Vm.l.Un("updatedChunkLoadDist")
          },
          circleInfoText: Er("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, Sr.jsx)(fr.b, {
          label: Er("settingsMenu:chunkFadeIn"),
          checked: Br.chunkFadeIn,
          onClick: rr => {
            wr.d.setClientEscMenuOptions({
              chunkFadeIn: rr
            })
          },
          circleInfoText: Er("settingsMenu:chunkFadeInInfo")
        }), Or.devTools.supports("chunkBorders") && (0, Sr.jsx)(fr.b, {
          label: Er("settingsMenu:showChunkBorders"),
          checked: Br.showChunkBorders,
          onClick: rr => {
            wr.d.setClientEscMenuOptions({
              showChunkBorders: rr
            })
          },
          circleInfoText: Er("settingsMenu:showChunkBordersInfo")
        }), (0, Sr.jsx)(fr.b, {
          label: Er(tr),
          checked: Br.enableLighting,
          onClick: rr => {
            wr.d.setClientEscMenuOptions({
              enableLighting: rr
            })
          },
          disabled: Gr
        }), (0, Sr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Sr.jsx)(fr.b, {
            label: Er(Jr),
            checked: Br.showFog,
            onClick: rr => {
              wr.d.setClientEscMenuOptions({
                showFog: rr
              })
            },
            disabled: Mr,
            className: Zr()({
              SettingBoxWarning: Pr
            })
          }), (0, Sr.jsx)(fr.i, {
            name: Er("settingsMenu:fogChunkDistance"),
            min: dr[0],
            max: jo.c.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Vr = Br.fogChunkDistance) && void 0 !== Vr ? Vr : dr[0],
            onChange: rr => {
              wr.d.setClientEscMenuOptions({
                fogChunkDistance: rr
              }), Vm.l.Un("fogChunkDistanceChanged", rr)
            },
            circleInfoText: Er("settingsMenu:fogChunkDistanceInfo"),
            disabled: Mr || !1 === gr("showFog"),
            className: Zr()({
              SettingBoxWarning: Pr
            })
          }), Pr && (0, Sr.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Er("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, Sr.jsx)(gm, {}), (0, Sr.jsx)(fr.b, {
          label: Er("settingsMenu:disableViewBobbing"),
          checked: Br.disableBobbing,
          onClick: rr => {
            wr.d.setClientEscMenuOptions({
              disableBobbing: rr
            })
          },
          circleInfoText: Er("settingsMenu:disableViewBobbingInfo")
        }), (0, Sr.jsx)(fr.b, {
          label: Er("settingsMenu:antiAliasing"),
          checked: Br.antiAliasing,
          onClick: rr => {
            er({
              antiAliasing: rr
            }), (0, Lm.g)("antiAliasing"), wr.d.setClientEscMenuOptions({
              antiAliasing: rr
            })
          },
          circleInfoText: Er("settingsMenu:antiAliasingInfo")
        }), (0, Sr.jsx)(Qm, {}), (0, Sr.jsx)(fr.b, {
          label: Er("settingsMenu:pixelSmoothing"),
          checked: Br.pixelSmoothing,
          onClick: rr => {
            wr.d.setClientEscMenuOptions({
              pixelSmoothing: rr
            })
          },
          circleInfoText: Er("settingsMenu:pixelSmoothingInfo")
        }), (0, Sr.jsx)(fr.b, {
          label: Er("settingsMenu:distantNametags"),
          checked: (0, am.e)(),
          onClick: rr => {
            wr.d.set({
              showDistantNametags: rr
            })
          },
          circleInfoText: Er("settingsMenu:distantNametagsInfo")
        }), (0, Sr.jsx)(fr.b, {
          label: Er(cr.translationKey),
          checked: cr.checked,
          onClick: rr => {
            er({
              useWebGpu: rr
            }), wr.d.setClientEscMenuOptions({
              useWebGpu: rr
            })
          },
          circleInfoText: Er("settingsMenu:newWebGpuInfo"),
          disabled: cr.disabled
        })]
      })
    }
    var wm = or(11404),
      Om = or(37320),
      km = or(11413),
      hm = or(11499),
      cm = or(37326);
    const bm = {
        color: 16777215,
        name: "white"
      },
      Gm = {
        color: 0,
        name: "black"
      },
      tm = [bm, {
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
      }, Gm],
      em = [Gm, bm];

    function Im(rr) {
      return `${rr} px`
    }

    function Mm(rr) {
      return `${rr}%`
    }

    function Jm(rr) {
      let {
        settings: Wr,
        onChange: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)(), xr = (rr, mr) => {
        or((0, cm.v)(Wr, rr, mr))
      }, Vr = function(rr, or) {
        let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Im;
        const {
          min: Vr,
          max: Zr,
          step: dr
        } = cm.d[rr];
        return (0, Sr.jsx)(fr.i, {
          name: or,
          min: Vr,
          max: Zr,
          step: dr,
          initValue: Wr[rr],
          format: mr,
          onChange: Wr => {
            xr(rr, Wr)
          }
        }, rr)
      }, Zr = (rr, or, Vr) => (0, Sr.jsx)(hm.e, {
        label: rr,
        value: (0, cm.j)(Wr[or]),
        swatches: Vr.map((rr => {
          let {
            color: Wr,
            name: or
          } = rr;
          return {
            colour: (0, cm.j)(Wr),
            label: mr(`crosshairSettings:color_${or}`)
          }
        })),
        customLabel: mr("crosshairSettings:customColor"),
        onChange: rr => {
          const Wr = (0, cm.o)(rr);
          null !== Wr && xr(or, Wr)
        }
      }), dr = ["lines", "dot", "circle"].filter((rr => Wr[rr])), gr = (rr, or, mr) => (0, Sr.jsx)(fr.b, {
        label: or,
        checked: Wr[rr],
        disabled: 1 === dr.length && dr[0] === rr,
        circleInfoText: mr,
        onClick: Wr => {
          xr(rr, Wr)
        }
      }, rr), Xr = "shapes" === Wr.style;
      return (0, Sr.jsxs)(Sr.Fragment, {
        children: [(0, Sr.jsx)(fr.f, {
          label: mr("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: mr("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: mr("crosshairSettings:styleShapes")
          }],
          value: Wr.style,
          onChange: rr => {
            xr("style", rr)
          }
        }), Zr(mr("crosshairSettings:color"), "color", tm), Vr("opacity", mr("crosshairSettings:opacity"), Mm), !Xr && Vr("size", mr("crosshairSettings:size"), Mm), Xr && (0, Sr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [gr("lines", mr("crosshairSettings:lines")), Wr.lines && Vr("lineLength", mr("crosshairSettings:lineLength")), Wr.lines && Vr("lineThickness", mr("crosshairSettings:lineThickness")), Wr.lines && Vr("gap", mr("crosshairSettings:gap")), Wr.lines && gr("tStyle", mr("crosshairSettings:tStyle"))]
        }), Xr && (0, Sr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [gr("dot", mr("crosshairSettings:dot")), Wr.dot && Vr("dotSize", mr("crosshairSettings:dotSize"))]
        }), Xr && (0, Sr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [gr("circle", mr("crosshairSettings:circle")), Wr.circle && Vr("circleRadius", mr("crosshairSettings:circleRadius")), Wr.circle && Vr("circleThickness", mr("crosshairSettings:circleThickness"))]
        }), (0, Sr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Vr("outline", mr("crosshairSettings:outline"), (rr => rr > 0 ? Im(rr) : mr("crosshairSettings:off"))), Wr.outline > 0 && Zr(mr("crosshairSettings:outlineColor"), "outlineColor", em)]
        }), gr("growOnClick", mr("crosshairSettings:growOnClick")), Xr && gr("forGuns", mr("crosshairSettings:forGuns"), mr("crosshairSettings:forGunsInfo"))]
      })
    }
    var qm = or(1407),
      Hm = or(6588),
      um = or(6710),
      Tm = or(6753),
      Ym = or(6760);
    const sm = ["sky", "grass", "stone", "sand", "snow", "night"],
      ym = "4rem";

    function im(rr) {
      return {
        backgroundImage: `url(${rr})`,
        backgroundSize: `${ym} ${ym}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Pm(rr) {
      return {
        ...(() => {
          switch (rr) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return im(Hm);
            case "stone":
              return im(um);
            case "sand":
              return im(Tm);
            case "snow":
              return im(Ym);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function jm(rr) {
      return Object.freeze({
        ...cm.h,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...rr
      })
    }
    const rx = [{
        id: "default",
        settings: cm.h
      }, {
        id: "cross",
        settings: jm({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: jm({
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
        settings: jm({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: jm({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: jm({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: jm({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: jm({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Wx = ["growOnClick", "forGuns"];
    var ox = or(37328);

    function mx(rr) {
      let {
        label: Wr,
        selected: or,
        onClick: mr,
        className: xr,
        style: Vr,
        children: dr
      } = rr;
      return (0, Sr.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": or,
        title: Wr,
        "aria-label": Wr,
        "data-pad-focusable": !0,
        className: Zr()("CrosshairBackdropSwatch", xr, {
          Selected: or
        }),
        style: Vr,
        onClick: mr,
        children: dr
      })
    }

    function xx(rr) {
      let {
        backdrop: Wr,
        onChange: or,
        game: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)();
      return (0, Sr.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": xr("crosshairSettings:background"),
        children: [mr && (0, Sr.jsx)(mx, {
          label: xr("crosshairSettings:bg_game"),
          selected: mr.selected,
          onClick: mr.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Sr.jsx)(dr.e, {
            name: "cube"
          })
        }), sm.map((rr => (0, Sr.jsx)(mx, {
          label: xr(`crosshairSettings:bg_${rr}`),
          selected: !(null !== mr && void 0 !== mr && mr.selected) && rr === Wr,
          style: Pm(rr),
          onClick: () => {
            or(rr)
          }
        }, rr)))]
      })
    }

    function Vx(rr) {
      let {
        settings: Wr,
        touch: or,
        backdrop: mr,
        onChange: xr
      } = rr;
      const {
        t: Vr
      } = (0, Rr.v)(), dr = function(rr) {
        var Wr;
        return null !== (Wr = rx.find((Wr => (0, cm.s)(Wr.settings, rr, Wx)))) && void 0 !== Wr ? Wr : null
      }(Wr);
      return (0, Sr.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Vr("crosshairSettings:presets"),
        children: rx.map((rr => {
          const Rr = (null === dr || void 0 === dr ? void 0 : dr.id) === rr.id;
          return (0, Sr.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Rr,
            "data-pad-focusable": !0,
            className: Zr()("CrosshairPreset", {
              Selected: Rr
            }),
            onClick: () => {
              xr(function(rr, Wr) {
                return {
                  ...Wr.settings,
                  growOnClick: rr.growOnClick,
                  forGuns: rr.forGuns
                }
              }(Wr, rr))
            },
            children: [(0, Sr.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Pm(mr),
              children: (0, Sr.jsx)(ox.c, {
                settings: rr.settings,
                touch: or,
                inPreview: !0
              })
            }), (0, Sr.jsx)("div", {
              className: "CrosshairPresetName",
              children: Vr(`crosshairSettings:preset_${rr.id}`)
            })]
          }, rr.id)
        }))
      })
    }
    var Zx = or(2009);

    function dx(rr, Wr) {
      const [or, xr] = (0, mr.useState)(!1), Vr = () => {
        xr(!1)
      }, [Zr, dr] = (0, mr.useState)(!1), Rr = (0, mr.useRef)({
        growOnClick: rr.growOnClick,
        forGuns: rr.forGuns
      });
      (0, mr.useEffect)((() => {
        const Wr = Rr.current;
        Rr.current = {
          growOnClick: rr.growOnClick,
          forGuns: rr.forGuns
        }, (rr.growOnClick && !Wr.growOnClick || rr.forGuns && !Wr.forGuns) && dr(!0)
      }), [rr.growOnClick, rr.forGuns]), (0, mr.useEffect)((() => {
        if (!Zr) return;
        const rr = setTimeout((() => {
          dr(!1)
        }), 600);
        return () => {
          clearTimeout(rr)
        }
      }), [Zr]);
      const gr = or || Zr;
      return {
        view: {
          pressed: gr,
          spread: gr && rr.forGuns && !rr.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: rr => {
            !rr.target.closest(Wr) && (0, Zx.b)(rr.currentTarget, rr.pointerId) && xr(!0)
          },
          onPointerUp: Vr,
          onPointerCancel: Vr,
          onLostPointerCapture: Vr
        }
      }
    }

    function Rx(rr) {
      let {
        settings: Wr,
        touch: or,
        backdrop: mr,
        className: xr,
        children: Vr,
        label: dr
      } = rr;
      const Rr = dx(Wr, ".CrosshairStageControls");
      return (0, Sr.jsxs)("div", {
        className: Zr()("CrosshairStage", xr),
        style: Pm(mr),
        ...Rr.handlers,
        children: [(0, Sr.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": dr,
          children: (0, Sr.jsx)(ox.c, {
            settings: Wr,
            touch: or,
            inPreview: !0,
            ...Rr.view
          })
        }), Vr]
      })
    }
    const gx = "crosshairFullScreen";

    function Xx(rr) {
      let {
        settings: Wr,
        touch: or,
        backdrop: Vr,
        onBackdrop: gr,
        inGame: nr,
        onChange: Er,
        onClose: Br
      } = rr;
      const {
        t: Nr
      } = (0, Rr.v)(), Ur = (0, mr.useRef)(null);
      (0, qm.s)("popup", Ur, Br),
      function(rr) {
        const Wr = (0, mr.useRef)(rr);
        Wr.current = rr, (0, mr.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [gx]: !0
          }, "");
          let rr = !1;
          const or = () => {
            rr = !0, Wr.current()
          };
          return window.addEventListener("popstate", or), () => {
            var Wr;
            window.removeEventListener("popstate", or), !rr && null !== (Wr = window.history.state) && void 0 !== Wr && Wr[gx] && window.history.back()
          }
        }), [])
      }(Br);
      const zr = (0, mr.useRef)(Br);
      zr.current = Br, (0, mr.useEffect)((() => {
        function rr(rr) {
          "Escape" === rr.key && (rr.stopPropagation(), zr.current())
        }
        return window.addEventListener("keydown", rr, !0), () => {
          window.removeEventListener("keydown", rr, !0)
        }
      }), []);
      const Dr = dx(Wr, ".CrosshairFullScreenPanel"),
        [pr, Kr] = (0, mr.useState)(!0),
        Lr = pr && nr;
      (0, mr.useEffect)((() => {
        if (Lr) return wr.d.set({
          crosshairGameView: !0
        }), () => {
          wr.d.set({
            crosshairGameView: !1
          })
        }
      }), [Lr]);
      const [lr, Qr] = (0, mr.useState)(!0);
      return (0, xr.createPortal)((0, Sr.jsxs)("div", {
        ref: Ur,
        className: "CrosshairFullScreen",
        style: Lr ? void 0 : Pm(Vr),
        ...Dr.handlers,
        children: [(0, Sr.jsx)(ox.c, {
          settings: Wr,
          touch: or,
          inEditor: !0,
          ...Dr.view
        }), (0, Sr.jsxs)("div", {
          className: Zr()("CrosshairFullScreenPanel", {
            Collapsed: !lr
          }),
          children: [(0, Sr.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Sr.jsx)(xx, {
              backdrop: Vr,
              onChange: rr => {
                Kr(!1), gr(rr)
              },
              game: nr ? {
                selected: Lr,
                onSelect: () => {
                  Kr(!0)
                }
              } : void 0
            }), (0, Sr.jsx)(Xr.cb, {
              className: "CrosshairPanelToggle",
              ariaLabel: Nr(lr ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Qr(!lr)
              },
              children: (0, Sr.jsx)(dr.e, {
                name: lr ? "caret-up" : "pen"
              })
            }), (0, Sr.jsx)(Xr.e, {
              className: "CrosshairFullScreenDone",
              onClick: Br,
              padDefaultFocus: !0,
              children: Nr("crosshairSettings:done")
            })]
          }), lr && (0, Sr.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Sr.jsx)(Vx, {
              settings: Wr,
              touch: or,
              backdrop: Vr,
              onChange: Er
            }), (0, Sr.jsx)(Jm, {
              settings: Wr,
              onChange: Er
            })]
          })]
        })]
      }), document.body)
    }
    var nx = or(4936),
      Sx = or(37342);

    function Ex(rr) {
      let {
        settings: Wr,
        onChange: or
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = (0, Sx.j)(Wr), [gr, nr] = (0, nx.j)(), [Er, Br] = (0, mr.useState)(!1), Nr = (0, mr.useRef)(null), [Ur, zr] = (0, nx.j)(), [Dr, pr] = (0, mr.useState)(!1);
      return (0, Sr.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Sr.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Sr.jsxs)(Xr.cb, {
            className: Zr()("CrosshairCopy", {
              ActiveSecondaryButton: gr
            }),
            onClick: () => {
              (0, nx.f)(Vr, {
                useShareSheet: !1,
                onOutcome: rr => {
                  Br("failed" === rr), "copied" === rr && nr()
                }
              })
            },
            children: [(0, Sr.jsx)(dr.e, {
              name: gr ? "check" : "copy"
            }), " ", xr(gr ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Sr.jsx)(Cr.e, {
            className: "CrosshairPaste",
            domRef: Nr,
            ariaLabel: xr("crosshairSettings:paste"),
            placeholderText: xr("crosshairSettings:paste"),
            onValueChange: rr => {
              const Wr = (0, Sx.g)(rr);
              pr(!Wr && rr.trim().length >= Sx.e), Wr && (or(Wr), Nr.current.value = "", zr())
            }
          })]
        }), Er && (0, Sr.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Vr,
          "aria-label": xr("crosshairSettings:copy"),
          onFocus: rr => {
            rr.currentTarget.select()
          }
        }), (0, Sr.jsxs)("div", {
          "aria-live": "polite",
          children: [Dr && (0, Sr.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: xr("crosshairSettings:pasteInvalid")
          }), Ur && !Dr && (0, Sr.jsx)("div", {
            className: "CrosshairShareNote",
            children: xr("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Bx = or(37346);
    let Nx = "sky";

    function Ux(rr) {
      let {
        showing: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), {
        isTouchScreen: xr,
        gameState: Vr,
        clientEscMenuOptions: Zr
      } = (0, wr.s)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), gr = (0, Bx.m)(), [nr, Er] = (0, mr.useState)(Nx), Br = rr => {
        Nx = rr, Er(rr)
      }, [Nr, Ur] = (0, mr.useState)(!1);
      return (0, mr.useEffect)((() => {
        Wr || Ur(!1)
      }), [Wr]), (0, Sr.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Sr.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Sr.jsx)(Rx, {
            className: "CrosshairPreviewStage",
            settings: gr,
            touch: xr,
            backdrop: nr,
            label: or("crosshairSettings:preview"),
            children: (0, Sr.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Sr.jsx)(xx, {
                backdrop: nr,
                onChange: Br
              }), (0, Sr.jsxs)(Xr.cb, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Ur(!0)
                },
                children: [(0, Sr.jsx)(dr.e, {
                  name: "expand"
                }), " ", or("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Sr.jsx)("div", {
          className: "SettingBox",
          children: (0, Sr.jsx)(Vx, {
            settings: gr,
            touch: xr,
            backdrop: nr,
            onChange: Bx.f
          })
        }), (0, Sr.jsx)(Ex, {
          settings: gr,
          onChange: Bx.f
        }), xr && (0, Sr.jsx)(km.e, {
          note: (0, Om.d)(xr, Zr.touchActionButtons) ? or("crosshairSettings:touchNote") : void 0
        }), (0, Sr.jsx)(Jm, {
          settings: gr,
          onChange: Bx.f
        }), Nr && (0, Sr.jsx)(Xx, {
          settings: gr,
          touch: xr,
          backdrop: nr,
          onBackdrop: Br,
          inGame: "inGame" === Vr,
          onChange: Bx.f,
          onClose: () => {
            Ur(!1)
          }
        })]
      })
    }
    var zx = or(11410),
      Dx = or(1681),
      px = or(7198),
      Kx = or(37352),
      Lx = or(5953),
      lx = or(2289),
      Qx = or(37360),
      Fx = or(11536),
      ax = or(1050);
    const Cx = (0, mr.memo)((function() {
      const {
        clientEscMenuOptions: rr
      } = (0, wr.s)(["clientEscMenuOptions"]), {
        recording: Wr,
        clipping: or,
        hasClipBuffer: xr
      } = (0, Fo.j)("replayRecorder"), Vr = (0, Fo.h)("connectedGame", (rr => rr.replay)), dr = (0, Lx.m)(), Rr = !1 === (0, Kr.n)("canRecordReplays"), gr = !(0, Qx.f)();
      (0, mr.useEffect)((() => {
        Qr.gameBridge.send("setRecorderPrefs", {
          clipping: rr.enableClipping,
          clipSeconds: rr.clipDurationSeconds
        })
      }), [rr.enableClipping, rr.clipDurationSeconds]);
      const nr = dr || Vr,
        Er = !nr && !Rr && !gr,
        Br = Wr || Er,
        Nr = Er,
        Ur = Nr && or && !Wr;

      function zr() {
        Br && Qr.gameBridge.send("toggleRecording", null)
      }
      return (0, Sr.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Sr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Sr.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Wr ? (0, Sr.jsxs)(Sr.Fragment, {
              children: [(0, Sr.jsxs)(Xr.T, {
                className: "ReplayViewerCategoryButton",
                onClick: zr,
                disabled: !Br,
                children: [(0, Sr.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Sr.jsx)(lx.e, {
                  noaAction: "recordGame"
                })]
              }), (0, Sr.jsx)(Kx.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Sr.jsxs)(Xr.e, {
              className: "ReplayViewerCategoryButton",
              onClick: zr,
              disabled: !Br,
              children: [(0, Sr.jsx)("span", {
                children: "Start Recording"
              }), (0, Sr.jsx)(lx.e, {
                noaAction: "recordGame"
              })]
            })
          }), gr && (0, Sr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Fx.c.appCantSave.text
          }), Rr && !gr && (0, Sr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), nr && !Wr && !gr && (0, Sr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Sr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Sr.jsx)(fr.b, {
            label: "Enable clipping",
            checked: rr.enableClipping,
            disabled: !Nr,
            onClick: function(rr) {
              Nr && wr.d.setClientEscMenuOptions({
                enableClipping: rr
              })
            },
            className: Zr()({
              SettingBoxDisabled: !Nr
            })
          }), (0, Sr.jsx)(fr.i, {
            name: "Clip duration (seconds)",
            min: ax.m,
            max: ax.k,
            step: ax.e,
            initValue: rr.clipDurationSeconds,
            onChange: function(rr) {
              wr.d.setClientEscMenuOptions({
                clipDurationSeconds: rr
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Nr || !rr.enableClipping
          })]
        }), (0, Sr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Sr.jsxs)(Xr.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Ur && Qr.gameBridge.send("saveClip", null)
            },
            disabled: !Ur,
            children: [(0, Sr.jsx)("span", {
              children: "Record clip"
            }), (0, Sr.jsx)(lx.e, {
              noaAction: "recordClip"
            })]
          }), rr.enableClipping && !xr && Nr && !Wr && (0, Sr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Wr && (0, Sr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Sr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Sr.jsxs)(Xr.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Lx.k)(!0), wr.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: dr,
            children: [(0, Sr.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Sr.jsx)(lx.e, {
              noaAction: "replayViewerOpen"
            })]
          }), dr && (0, Sr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Sr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Sr.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Sr.jsx)("iframe", {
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
    var Ax = or(4667);

    function fx() {
      return Promise.all([or.e(104), or.e(171), or.e(169), or.e(165)]).then((() => or(42459))).then((rr => ({
        default: rr.ShaderPackCategory
      })), (rr => (console.error("Failed to load the shader pack settings", rr), {
        default: wx
      })))
    }

    function wx() {
      const {
        t: rr
      } = (0, Rr.v)();
      return (0, Sr.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: rr("shaderPack:tabLoadFailed")
      })
    }
    var Ox = or(1667),
      kx = or(852);
    const hx = /party\s*voice/i;
    let cx = !1;

    function bx(rr) {
      return Object.keys(rr).some((rr => rr.startsWith("__reactFiber$")))
    }
    const Gx = ".MenuSideBarBody, .MenuSideBarSection";

    function tx(rr) {
      var Wr;
      return (null !== (Wr = rr.textContent) && void 0 !== Wr ? Wr : "").replace(/\s+/g, " ").trim()
    }

    function ex(rr) {
      for (const Wr of function(rr) {
          const Wr = new Set;
          for (const or of rr.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Wr.add(or);
          for (const or of [rr, ...rr.querySelectorAll(Gx)])
            for (const rr of or.children) Wr.add(rr);
          return [...Wr]
        }(rr))
        if (!bx(Wr) || !Wr.matches(Gx) && hx.test(tx(Wr))) return Wr;
      return null
    }

    function Ix(rr) {
      return rr.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const vx = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Mx(rr) {
      const Wr = document.createTreeWalker(rr, NodeFilter.SHOW_TEXT, {
        acceptNode: rr => {
          var Wr, or;
          return vx.has(null !== (Wr = null === (or = rr.parentElement) || void 0 === or ? void 0 : or.tagName.toUpperCase()) && void 0 !== Wr ? Wr : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Vr = Wr.nextNode(); null !== Vr; Vr = Wr.nextNode()) {
        var or;
        const rr = (null !== (or = Vr.textContent) && void 0 !== or ? or : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== rr) {
          var mr, xr;
          return (null !== (mr = null === (xr = rr.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === xr ? void 0 : xr[0]) && void 0 !== mr ? mr : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Jx(rr, Wr) {
      const or = Ix(Wr).slice(0, 40) || "blank";
      return `${(Ix(rr.toLowerCase())||"none").slice(0,Math.max(23,kx.U-1-or.length))}:${or}`.slice(0, kx.U)
    }

    function qx(rr, Wr) {
      const or = 10 ** Wr;
      return Math.round(rr * or) / or
    }

    function Hx(rr, Wr) {
      return `${qx(rr,1)}x${qx(Wr,1)}`
    }

    function ux(rr, Wr, or, mr) {
      return `${Hx(rr,Wr)}+${qx(or,1)}+${qx(mr,1)}`
    }

    function Tx() {
      var rr, Wr;
      const or = [`inner ${Hx(window.innerWidth,window.innerHeight)}`, `screen ${Hx(window.screen.width,window.screen.height)}`],
        mr = window.visualViewport;
      mr && or.push(`visual ${ux(mr.width,mr.height,mr.offsetLeft,mr.offsetTop)}@${qx(mr.scale,2)}`), or.push(`dpr ${qx(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Qo.v)() ? "yes" : "no"));
      const xr = null === (rr = window.screen.orientation) || void 0 === rr ? void 0 : rr.type;
      xr && or.push(`orientation ${xr}`);
      const Vr = null !== (Wr = document.getElementById("wasm-game-canvas")) && void 0 !== Wr ? Wr : document.getElementById("noa-canvas");
      if (Vr) {
        const rr = Vr.getBoundingClientRect(),
          Wr = "hidden" === getComputedStyle(Vr).visibility ? " hidden" : "";
        or.push(`canvas ${ux(rr.width,rr.height,rr.left,rr.top)}${Wr}`)
      } else or.push("canvas none");
      return or.join(" ")
    }
    let Yx = null;
    const sx = ["bug", "feedback"],
      yx = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      ix = ["idea", "balance", "like", "dislike", "other"],
      Px = {
        bug: yx,
        feedback: ix
      },
      jx = ["minor", "moderate", "urgent"];
    const rV = ["image/png", "image/jpeg", "image/webp"],
      WV = [...rV, "video/mp4", "video/webm"];
    const oV = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      mV = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var xV = or(37367),
      VV = or(1354);
    const ZV = 1024 * Number.parseInt("32KB", 10),
      dV = ["recentErrors", "deviceLines"];

    function RV(rr) {
      var Wr;
      return (new TextEncoder).encode(null !== (Wr = JSON.stringify(rr)) && void 0 !== Wr ? Wr : "").length
    }

    function gV(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var rr, Wr;
          const or = null !== (rr = null === (Wr = br.userContextManager.peekCurrentUserContext()) || void 0 === Wr ? void 0 : Wr.getMetricsCookies()) && void 0 !== rr ? rr : null;
          return ZV - (null === or ? 4096 : RV(or) + 512)
        }(),
        or = rr;
      for (const mr of dV) {
        if (RV(or) <= Wr) break;
        const rr = {
          ...or.context
        };
        delete rr[mr], or = {
          ...or,
          context: rr
        }
      }
      return or
    }
    var XV = or(705),
      nV = or(400),
      SV = or(1778),
      EV = or(2031),
      BV = or(5411),
      NV = or(2181),
      UV = or(1587),
      zV = or(1144);
    async function DV(rr, Wr) {
      let or;
      const mr = new Promise((rr => {
        or = setTimeout((() => {
          rr(!1)
        }), Wr)
      }));
      try {
        return await Promise.race([rr.then((() => !0)), mr])
      } finally {
        clearTimeout(or)
      }
    }
    var pV = or(1135),
      KV = or(1595),
      LV = or(2158);
    async function lV(rr) {
      const Wr = oV,
        mr = (0, zV.g)(),
        xr = {
          build: "" === mr ? String(XV.b) : `${XV.b}+${mr}`,
          client: NV.o.client,
          site: cr.siteUsed,
          userAgent: navigator.userAgent.slice(0, Wr.userAgentLength),
          language: fW.h.get().getCurrentLanguageCode()
        },
        Vr = (0, pV.peekVisitSessionId)();
      null !== Vr && (xr.visitSessionId = Vr);
      const Zr = (0, SV.b)().route.slice(0, Wr.routeLength);
      "" !== Zr && (xr.route = Zr), xr.viewport = function() {
        var rr;
        return null !== (rr = Yx) && void 0 !== rr ? rr : Tx()
      }().slice(0, Wr.stringLength);
      const dr = (0, BV.i)();
      null !== dr && (xr.replayRecordingId = dr);
      const Rr = EV.appBridge.appHello;
      if (Rr) {
        xr.app = {
          platform: Rr.platform
        };
        const rr = [Rr.appVersion, "" === Rr.build ? "" : `(${Rr.build})`].filter(Boolean).join(" ");
        "" !== rr && (xr.app.version = rr.slice(0, Wr.stringLength))
      }
      const gr = (0, KV.j)();
      null !== gr.renderBackend && (xr.renderBackend = gr.renderBackend.slice(0, Wr.stringLength));
      const Xr = (0, UV.c)();
      if (null !== Xr.gameNameWithVariation) {
        xr.game = Xr.gameNameWithVariation, null !== Xr.lobbyName && (xr.lobby = (0, nV.w)(Xr.lobbyName) ? String(Xr.lobbyName) : "private");
        const rr = function(rr) {
          if (null !== rr) try {
            return new URL(rr).host || void 0
          } catch {
            return
          }
        }(Xr.websocketUrl);
        void 0 !== rr && (xr.serverId = rr.slice(0, Wr.stringLength)), null !== gr.fps && (xr.fps = Math.round(10 * gr.fps) / 10), null !== gr.pingMs && (xr.pingMs = Math.round(gr.pingMs))
      } else void 0 !== rr && "" !== rr && (xr.game = rr.slice(0, Wr.stringLength));
      const nr = function() {
        const rr = oV.recentErrorFieldLength;
        return (0, LV.m)().slice(-oV.recentErrors).map((Wr => {
          let {
            atMs: or,
            kind: mr,
            code: xr,
            message: Vr,
            fingerprint: Zr
          } = Wr;
          const dr = {
            atMs: Math.round(or),
            kind: mr.slice(0, rr),
            code: xr.slice(0, rr),
            message: Vr
          };
          return null !== Zr && (dr.fingerprint = Zr), dr
        }))
      }();
      nr.length > 0 && (xr.recentErrors = nr);
      const Sr = await async function() {
        let rr;
        return await DV((async () => {
          const Wr = await or.e(39).then((() => or(37090)));
          await DV(Wr.clientHintsRead, 300), rr = Wr.debugDeviceLines().slice(0, oV.deviceLines).map((rr => rr.slice(0, oV.deviceLineLength)))
        })().catch((rr => {
          console.warn("The player report's device lines didn't load", rr)
        })), 1500), rr
      }();
      return void 0 !== Sr && (xr.deviceLines = Sr), xr
    }
    let QV = null,
      FV = !1,
      aV = null,
      CV = 0;
    const AV = new Set;

    function fV() {
      return !0 === QV && !FV
    }

    function wV() {
      for (const Wr of [...AV]) try {
        Wr()
      } catch (rr) {
        console.warn("A player report listener threw", rr)
      }
    }

    function OV() {
      return null !== aV || null !== QV || performance.now() < CV || (aV = (0, gW.i)(RW.y).catch((rr => (console.warn("The player reports flag couldn't be read", rr), null))).then((rr => {
        if (aV = null, null === rr) return void(CV = performance.now() + 6e4);
        const Wr = fV();
        QV = rr, fV() !== Wr && wV()
      }))), fV()
    }

    function kV(rr) {
      const {
        maxAttachments: Wr,
        contentTypes: or
      } = function(rr) {
        return rr ? {
          maxAttachments: 2,
          contentTypes: rV
        } : {
          maxAttachments: 5,
          contentTypes: WV
        }
      }(rr);
      return {
        maxFiles: Wr,
        contentTypes: or,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function hV() {
      return kV(function() {
        var rr;
        const Wr = null === (rr = br.userContextManager.peekCurrentUserContext()) || void 0 === rr ? void 0 : rr.signedInAccountId();
        return void 0 === Wr || null === Wr
      }())
    }

    function cV(rr, Wr) {
      let {
        kind: or,
        category: mr,
        severity: xr,
        text: Vr,
        files: Zr
      } = rr;
      if (!(or in Px)) return "invalid";
      if (!Px[or].includes(mr)) return "badCategory";
      if (! function(rr, Wr) {
          return void 0 === Wr || null === Wr ? "bug" !== rr : jx.includes(Wr)
        }(or, xr)) return "badSeverity";
      if (Vr.length < Wr.minTextLength) return "textTooShort";
      if (Vr.length > Wr.maxTextLength) return "textTooLong";
      if (Zr.length > Wr.maxFiles) return "tooManyAttachments";
      for (const dr of Zr) {
        if (!Wr.contentTypes.includes(dr.type)) return "attachmentTypeNotAllowed";
        if (dr.size < 1) return "invalid";
        if (dr.size > Wr.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function bV(rr, Wr) {
      const or = new Set,
        mr = new Set;
      return await Promise.all(rr.map((async rr => {
        const xr = Wr[rr.index];
        void 0 === xr || mr.has(rr.index) || (mr.add(rr.index), await async function(rr, Wr) {
          try {
            const or = await fetch(rr.uploadUrl, {
                method: "PUT",
                headers: rr.headers,
                body: Wr,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, VV.u)(xV.q + (0, xV.s)(Wr.size))
              }),
              mr = or.ok || 412 === or.status;
            return mr || console.warn(`A player report attachment's upload was answered ${or.status}`), mr
          } catch (or) {
            return console.warn("A player report attachment didn't upload", or instanceof Error ? or.name : ""), !1
          }
        }(rr, xr) && or.add(rr.index))
      }))), Wr.flatMap(((rr, Wr) => or.has(Wr) ? [] : [Wr]))
    }

    function GV(rr) {
      if (!(rr instanceof jr.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === rr.httpCode) {
        const Wr = rr.responseBody,
          or = function(rr) {
            return "string" === typeof rr && mV.includes(rr)
          }(null === Wr || void 0 === Wr ? void 0 : Wr.reason) ? Wr.reason : "invalid";
        return "disabled" === or ? (function() {
          const rr = fV();
          FV = !0, rr && wV()
        }(), {
          ok: !1,
          reason: or
        }) : "rateLimited" === or ? {
          ok: !1,
          reason: or
        } : {
          ok: !1,
          reason: "refused",
          refusal: or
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

    function tV(rr) {
      return (0, br.postJsonWithMetricsCookiesAndJsonResponse)(`${oo.clientSideServerUrls.indexUrl}/index/player-report/submit`, rr, {
        retries: 0
      })
    }
    async function eV(rr) {
      try {
        if (!1 === QV || FV) return {
          ok: !1,
          reason: "disabled"
        };
        const or = {
            ...rr,
            text: rr.text.trim(),
            files: [...rr.files]
          },
          mr = cV(or, hV());
        if (null !== mr) return {
          ok: !1,
          reason: "refused",
          refusal: mr
        };
        const xr = or.files.map((rr => ({
            contentType: rr.type,
            byteLength: rr.size
          }))),
          Vr = await lV(or.game).catch((rr => (console.warn("A player report's context couldn't be read", rr), {}))),
          Zr = {
            kind: or.kind,
            category: or.category,
            text: or.text,
            attachments: xr,
            context: Vr
          };
        let dr;
        void 0 !== or.severity && (Zr.severity = or.severity);
        try {
          dr = await async function(rr) {
            const Wr = gV(rr);
            try {
              return await tV(Wr)
            } catch (or) {
              const mr = gV(rr, 0);
              if (!(or instanceof jr.e) || 413 !== or.httpCode || JSON.stringify(mr) === JSON.stringify(Wr)) throw or;
              return await tV(mr)
            }
          }(Zr)
        } catch (Wr) {
          return GV(Wr)
        }
        const Rr = !0 === dr.attachmentsRefused,
          gr = Rr ? [] : await bV(Array.isArray(dr.uploads) ? dr.uploads : [], or.files);
        return {
          ok: !0,
          reportId: String(dr.reportId),
          attachmentsFailed: gr.length,
          attachmentsRefused: Rr
        }
      } catch (or) {
        return console.warn("A player report couldn't be sent", or instanceof Error ? or.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var IV = or(4618);
    const vV = {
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
    let MV = vV,
      JV = null,
      qV = 0;

    function HV() {
      var rr;
      const Wr = br.userContextManager.peekCurrentUserContextOwner();
      return null === Wr ? null : null !== (rr = Wr.signedInAccountId()) && void 0 !== rr ? rr : "guest"
    }

    function uV(rr, Wr) {
      return rr.kind === Wr.kind && rr.categories.bug === Wr.categories.bug && rr.categories.feedback === Wr.categories.feedback && rr.severities.bug === Wr.severities.bug && rr.severities.feedback === Wr.severities.feedback && rr.text === Wr.text && rr.game === Wr.game
    }

    function TV() {
      const rr = HV();
      return null !== rr && null !== JV && rr !== JV && sV(), {
        opened: MV,
        owner: null !== rr && void 0 !== rr ? rr : JV,
        confirmedSends: qV
      }
    }

    function YV(rr, Wr) {
      MV = function(rr) {
        let {
          categories: Wr,
          text: or,
          game: mr
        } = rr;
        return null === Wr.bug && null === Wr.feedback && "" === or && "" === mr
      }(rr) ? vV : rr, JV = null !== Wr && void 0 !== Wr ? Wr : HV()
    }

    function sV() {
      MV = vV, JV = null
    }
    const yV = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      iV = {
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
      PV = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      jV = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      rZ = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      WZ = 1048576;

    function oZ(rr) {
      return rr.contentTypes.some((rr => rr.startsWith("video/")))
    }

    function mZ(rr) {
      return {
        min: String(rr.minTextLength),
        max: String(rr.maxFiles),
        size: String(Math.floor(rr.maxFileBytes / WZ))
      }
    }
    const xZ = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function VZ(rr, Wr) {
      return "attachmentTypeNotAllowed" !== rr || oZ(Wr) ? xZ[rr] : "feedback:fileTypeImages"
    }
    var ZZ = or(5465);
    const dZ = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function RZ(rr) {
      var Wr;
      const or = null === (Wr = /\.([a-z0-9]+)$/i.exec(rr.name)) || void 0 === Wr ? void 0 : Wr[1].toLowerCase(),
        mr = "" === rr.type && void 0 !== or ? dZ[or] : void 0;
      return void 0 === mr ? rr : new File([rr], rr.name, {
        type: mr,
        lastModified: rr.lastModified
      })
    }

    function gZ(rr, Wr) {
      return rr.contentTypes.some((rr => rr === Wr))
    }

    function XZ(rr) {
      let {
        files: Wr,
        onChange: or,
        limits: xr,
        disabled: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Rr.v)(), gr = (0, mr.useRef)(null), [nr, Er] = (0, mr.useState)(null), Br = mZ(xr);
      return (0, Sr.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Sr.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Sr.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [oZ(xr) && Zr("feedback:attachHintClips", Br), !oZ(xr) && Zr("feedback:attachHintImages", Br)]
          }), (0, Sr.jsx)("input", {
            ref: gr,
            type: "file",
            accept: xr.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: rr => {
              var mr;
              const Vr = Array.from(null !== (mr = rr.target.files) && void 0 !== mr ? mr : []);
              rr.target.value = "";
              const Zr = function(rr, Wr, or) {
                const mr = [...rr];
                let xr = null;
                for (const Vr of Wr.map(RZ)) {
                  let rr = null;
                  gZ(or, Vr.type) ? 0 === Vr.size ? rr = "invalid" : Vr.size > or.maxFileBytes ? rr = "attachmentTooLarge" : mr.length >= or.maxFiles && (rr = "tooManyAttachments") : rr = "attachmentTypeNotAllowed", null === rr ? mr.push(Vr) : xr ??= rr
                }
                return {
                  files: mr,
                  refusal: xr
                }
              }(Wr, Vr, xr);
              Er(Zr.refusal), or(Zr.files)
            }
          }), (0, Sr.jsx)(Xr.e, {
            className: "PlayerFeedbackAttachButton",
            disabled: Vr || Wr.length >= xr.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, ZZ.g)(gr.current)
            },
            children: Zr("feedback:attach")
          })]
        }), Wr.length > 0 && (0, Sr.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Wr.map(((rr, mr) => {
            return (0, Sr.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, Sr.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: rr.name
              }), (0, Sr.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (xr = rr.size, xr >= WZ ? `${(xr/WZ).toFixed(1)} MB` : `${Math.max(1,Math.round(xr/1024))} KB`)
              }), (0, Sr.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Zr("feedback:removeFile", {
                  name: rr.name
                }),
                onClick: () => {
                  Er(null), or(Wr.filter(((rr, Wr) => Wr !== mr)))
                },
                children: (0, Sr.jsx)(dr.e, {
                  name: "xmark"
                })
              })]
            }, `${mr}:${rr.name}`);
            var xr
          }))
        }), null !== nr && (0, Sr.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Zr(VZ(nr, xr), Br)
        })]
      })
    }

    function nZ(rr, Wr) {
      return rr.attachmentsRefused && Wr > 0 ? "feedback:sentWithoutAttachments" : rr.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function SZ(rr) {
      let {
        shown: Wr,
        onSent: or
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), {
        gameState: Vr
      } = (0, wr.s)(["gameState"]), Zr = hV(), [dr] = (0, mr.useState)(TV), {
        opened: gr
      } = dr, [nr, Er] = (0, mr.useState)(gr.kind), [Br, Nr] = (0, mr.useState)(gr.categories), [Ur, zr] = (0, mr.useState)(gr.severities), [Dr, pr] = (0, mr.useState)(gr.text), [Kr, Lr] = (0, mr.useState)(gr.game), [Qr, Fr] = (0, mr.useState)([]), [ar, Ar] = (0, mr.useState)(!1), [fr, Or] = (0, mr.useState)(null), [kr, hr] = (0, mr.useState)(0), cr = (0, mr.useRef)(!0), br = (0, mr.useRef)(Wr);
      br.current = Wr;
      const Gr = (0, mr.useRef)(!1),
        tr = (0, mr.useRef)(gr);
      tr.current = {
        kind: nr,
        categories: Br,
        severities: Ur,
        text: Dr,
        game: Kr
      }, (0, mr.useEffect)((() => () => {
        cr.current = !1, Gr.current || function(rr, Wr) {
          Wr.confirmedSends !== qV && uV(rr, Wr.opened) || YV(rr, Wr.owner)
        }(tr.current, dr)
      }), [dr]);
      const er = "bug" === nr,
        Ir = Br[nr],
        vr = Ur[nr],
        Mr = Dr.trim(),
        Jr = Mr.length >= Zr.minTextLength,
        qr = null !== Ir && Jr && !ar,
        Hr = "inGame" !== Vr,
        ur = !(0, lr.isMobileApp)(),
        Tr = mZ(Zr),
        Yr = async () => {
          if (null === Ir || !qr) return;
          Ar(!0), Or(null);
          const rr = Kr.trim(),
            Wr = {
              kind: nr,
              category: Ir,
              ...null === vr ? {} : {
                severity: vr
              },
              text: Mr,
              files: Qr,
              ...Hr && "" !== rr ? {
                game: rr
              } : {}
            },
            mr = tr.current;
          let xr;
          Gr.current = !0, YV(mr, dr.owner);
          try {
            xr = await eV(Wr)
          } catch (Rr) {
            console.warn("The feedback form's report threw", Rr), xr = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === xr.ok) return qV++, uV(MV, mr) && sV(), Mo.i.showMessage({
            translationKey: nZ(xr, Qr.length)
          }), void or();
          if (!cr.current || !br.current) {
            const rr = "disabled" === xr.reason ? "feedback:disabled" : function(rr) {
              const Wr = HV();
              return uV(MV, rr) && (null === Wr || null === JV || Wr === JV)
            }(mr) ? "feedback:failedKept" : "feedback:failed";
            Mo.i.showMessage({
              translationKey: rr
            })
          }
          if (!cr.current) return;
          const Vr = function(rr, Wr) {
            switch (rr.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return VZ(rr.refusal, Wr);
              default:
                return "feedback:failed"
            }
          }(xr, Zr);
          Gr.current = !1, Ar(!1), Or(Vr)
        }, sr = er ? yx.map((rr => ({
          value: rr,
          label: xr(iV[rr])
        }))) : ix.map((rr => ({
          value: rr,
          label: xr(PV[rr])
        })));
      return (0, Sr.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Sr.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: ar,
          children: (0, Sr.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Sr.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Sr.jsx)(IV.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: xr("feedback:title"),
                options: sx.map((rr => ({
                  value: rr,
                  label: xr(yV[rr])
                }))),
                value: nr,
                onChange: Er
              })
            }), (0, Sr.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Sr.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xr("feedback:type")
              }), (0, Sr.jsx)(Lo.e, {
                options: sr,
                value: null !== Ir && void 0 !== Ir ? Ir : "",
                placeholder: xr("feedback:chooseType"),
                disabled: ar,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: rr => {
                  if (er && "social" === rr.value) return hr(kr + 1), void
                  function(rr) {
                    "inGame" === rr ? (wr.d.set({
                      openEverythingMenuName: xo.o.LOBBY_LEADERBOARD
                    }), Mo.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : lr.featureFlags.useSocialFeatures ? (wr.d.set({
                      openEverythingMenuName: xo.o.SOCIAL
                    }), Mo.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Mo.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Vr);
                  Nr(er ? {
                    ...Br,
                    bug: rr.value
                  } : {
                    ...Br,
                    feedback: rr.value
                  })
                }
              }, `${nr}-${kr}`)]
            }), (0, Sr.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Sr.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xr("feedback:howBad")
              }), (0, Sr.jsx)(IV.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: xr("feedback:howBad"),
                options: jx.map((rr => ({
                  value: rr,
                  label: xr(jV[rr])
                }))),
                value: vr,
                onChange: rr => {
                  zr({
                    ...Ur,
                    [nr]: rr
                  })
                }
              })]
            }), Hr && (0, Sr.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Sr.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xr("general:game")
              }), (0, Sr.jsx)(Cr.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: gr.game,
                placeholderText: xr("feedback:gamePlaceholder"),
                ariaLabel: xr("feedback:gamePlaceholder"),
                onValueChange: Lr
              })]
            }), (0, Sr.jsx)(Cr.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Zr.maxTextLength,
              defaultValue: gr.text,
              placeholderText: xr(rZ[nr]),
              ariaLabel: xr(rZ[nr]),
              onValueChange: pr
            }), (0, Sr.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Sr.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Jr && xr("feedback:tooShort", Tr), Jr && null === Ir && xr("feedback:chooseTypeToSend")]
              }), (0, Sr.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Dr.length} / ${Zr.maxTextLength}`
              })]
            }), ur && (0, Sr.jsx)(XZ, {
              files: Qr,
              onChange: Fr,
              limits: Zr,
              disabled: ar
            }), er && (0, Sr.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: xr("feedback:playerReportNote")
            })]
          })
        }), null !== fr && (0, Sr.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: xr(fr, Tr)
        }), (0, Sr.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Sr.jsx)(Xr.e, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Yr()
            },
            disabled: !qr,
            loading: ar,
            children: xr("feedback:send")
          })
        })]
      })
    }

    function EZ(rr) {
      let {
        showing: Wr
      } = rr;
      const [or, xr] = (0, mr.useState)(0);
      return (0, mr.useEffect)((() => {
        Wr && function() {
          try {
            Yx = Tx()
          } catch (rr) {
            Yx = null, console.warn("The player report's viewport wasn't read", rr)
          }
        }()
      }), [Wr]), (0, Sr.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Sr.jsx)(SZ, {
          shown: Wr,
          onSent: () => {
            xr((rr => rr + 1))
          }
        }, or)
      })
    }

    function BZ() {
      const [rr, Wr] = (0, mr.useState)(OV);
      return (0, mr.useEffect)((() => {
        const rr = () => {
          Wr(OV())
        };
        return rr(), or = rr, AV.add(or), () => {
          AV.delete(or)
        };
        var or
      }), []), rr
    }
    const NZ = (0, mr.lazy)((() => or.e(315).then((() => or(42446))).then((rr => ({
        default: rr.BloxdInformation
      }))))),
      UZ = (0, mr.lazy)(fx);

    function zZ(rr) {
      return rr ? "general" : "account"
    }
    const DZ = new Map,
      pZ = (0, mr.memo)((function(rr) {
        let {
          show: Wr,
          setBeforeResumeCallback: or
        } = rr;
        (0, Lr.e)();
        const {
          gameState: xr,
          openSettingsCategory: Vr
        } = (0, wr.s)(["gameState", "openSettingsCategory"]), {
          userContext: Zr
        } = (0, Dr.d)(), {
          t: gr
        } = (0, Rr.v)(), nr = (0, zr.d)(), Er = BZ(), Br = (0, Kr.n)("minChunkAddDist"), Nr = "inGame" === xr, [Cr, Ar] = (0, mr.useState)(zZ(Nr)), [fr, Or] = (0, mr.useState)(null), [hr, br] = (0, mr.useState)([]), Gr = (0, mr.useRef)(function() {
          const rr = new Date,
            Wr = 6 * (rr.getMonth() + rr.getDate()) % xo.x.length;
          return [...xo.x, ...xo.x].slice(Wr, Wr + 6)
        }()), tr = (0, mr.useRef)(null), er = (0, mr.useRef)(null), Ir = (0, ho.i)(Dx.k, (0, Dx.e)()), vr = Object.keys(Ax.b).filter((rr => {
          switch (rr) {
            case "replayViewer":
              return Nr;
            case "developerTools":
              return (0, pr.i)(Zr);
            case "texturePack":
              return lr.featureFlags.settings.canChangeTexturePack;
            case "vS":
              return lr.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return lr.featureFlags.useSocialFeatures || null !== Zr.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== cr.siteUsed;
            case "controller":
              return lr.featureFlags.useControllerSupport && (Ir || "controller" === Cr);
            case "feedback":
              return Er;
            default:
              return !0
          }
        }));
        (0, ho.e)("toggleFullCoordinateOverlay", (() => {
          const rr = Um("showCoordinates") && Um("showChunkCoordinates") && Um("showFPS");
          Km("showCoordinates", !rr), Km("showChunkCoordinates", !rr), Km("showFPS", !rr), nr()
        })), (0, ho.e)("updatedChunkLoadDist", (() => {
          nr()
        })), (0, mr.useEffect)((() => {
          if (Or(null), null === wr.d.get("openSettingsCategory")) {
            const rr = (0, Ox.k)() ? DZ.get(Nr) : void 0;
            Ar(rr && vr.includes(rr) ? rr : zZ(Nr))
          }
        }), [Wr]), (0, mr.useEffect)((() => {
          if (Wr && er.current) return function(rr) {
            if (cx) return () => {};
            let Wr = null,
              or = null;
            const mr = () => {
                var rr;
                null !== or && (clearTimeout(or), or = null), null === (rr = Wr) || void 0 === rr || rr.disconnect(), Wr = null
              },
              xr = () => {
                const Wr = ex(rr);
                null !== Wr && (cx = !0, mr(), (0, yW.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Jx(window.location.hostname, Mx(Wr))
                }))
              };
            return or = setTimeout((() => {
              or = null, xr(), cx || (Wr = new MutationObserver(xr), Wr.observe(rr, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), mr
          }(er.current)
        }), [Wr]), (0, mr.useEffect)((() => {
          null !== Vr && (Ar(Vr), DZ.set(Nr, Vr), wr.d.set({
            openSettingsCategory: null
          }))
        }), [Vr, Nr]), (0, mr.useLayoutEffect)((() => {
          tr.current && (tr.current.scrollTop = 0)
        }), [Cr, Wr]), (0, mr.useEffect)((() => {
          "updateLog" === Cr && (0, ar.b)().then(br)
        }), [Cr]), (0, mr.useEffect)((() => {
          if ((0, xm.E)(Br)) return;
          const [rr, Wr] = (0, Sm.f)(), [or, mr] = (0, Po.c)(Br), xr = (0, nm.h)(Br[0], rr, or), Vr = (0, nm.h)(Br[1], Wr, mr);
          Qr.gameBridge.send("setChunkAddDistance", {
            horizontal: xr,
            vertical: Vr
          })
        }), [Br]);
        const Mr = (0, mr.useCallback)((async () => {
          fr && (await fr(), Or(null))
        }), [fr]);

        function Jr() {
          wr.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, mr.useEffect)((() => {
          or((() => Mr))
        }), [Mr, or]), (0, Sr.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Wr ? {} : {
            display: "none"
          },
          children: [(0, Sr.jsx)(Ur, {
            columnRef: er,
            shown: Wr,
            items: vr.map((rr => {
              const Wr = Ax.b[rr].icon;
              return {
                id: rr,
                faIcon: "string" === typeof Wr ? Wr : void 0,
                iconElement: "string" === typeof Wr ? void 0 : (0, Sr.jsx)(Wr, {}),
                title: gr(Ax.b[rr].displayName),
                redDot: !1
              }
            })),
            selectedItemId: Cr,
            onClick: rr => {
              !async function(rr) {
                await Mr(), Ar(rr), DZ.set(Nr, rr)
              }(rr)
            }
          }), (0, Sr.jsxs)("div", {
            ref: tr,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Cr && (0, Sr.jsx)(Do, {
              showing: Wr,
              inGame: Nr
            }), "general" === Cr && (0, Sr.jsx)(wo, {
              inGame: Nr
            }), "audio" === Cr && (0, Sr.jsx)(Oo, {}), "notifications" === Cr && (0, Sr.jsx)(io, {}), "graphics" === Cr && (0, Sr.jsx)(fm, {
              minChunkAddDist: null !== Br && void 0 !== Br ? Br : [2, 2],
              getValue: Um,
              onChange: Km,
              setApplySettingsCallback: Or
            }), "controls" === Cr && (0, Sr.jsx)(wm.e, {}), "crosshair" === Cr && (0, Sr.jsx)(Ux, {
              showing: Wr
            }), "controller" === Cr && lr.featureFlags.useControllerSupport && (0, Sr.jsx)(zx.d, {}), lr.featureFlags.settings.canChangeTexturePack && "texturePack" === Cr && (0, Sr.jsx)(px.b, {}), lr.featureFlags.settings.canUseShaderPacks && "vS" === Cr && (0, Sr.jsx)(mr.Suspense, {
              fallback: null,
              children: (0, Sr.jsx)(UZ, {
                setApplySettingsCallback: Or
              })
            }), "updateLog" === Cr && (0, Sr.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Sr.jsx)("div", {
                className: "UpdateLogsContainer",
                children: hr.map(((rr, Wr) => (0, Sr.jsx)(Fr.e, {
                  updateLog: rr,
                  index: Wr,
                  close: Jr
                }, Wr)))
              })
            }), "information" === Cr && (0, Sr.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Sr.jsx)(mr.Suspense, {
                fallback: null,
                children: (0, Sr.jsx)(NZ, {})
              })
            }), "alternativeDomains" === Cr && (0, Sr.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, Sr.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: gr("settingsMenu:unblockedDomainsDescription")
              }), (0, Sr.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Gr.current.map((rr => (0, Sr.jsxs)(Xr.e, {
                  onClick: () => {
                    window.open(`https://${rr}`)
                  },
                  children: [(0, Sr.jsx)(dr.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", rr]
                }, rr)))
              })]
            }), "replayViewer" === Cr && (0, Sr.jsx)(Cx, {}), "developerTools" === Cr && (0, Sr.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Sr.jsx)(kr, {
                setApplySettingsCallback: Or
              })
            }), "feedback" === Cr && (0, Sr.jsx)(EZ, {
              showing: Wr
            }), null !== fr && (0, Sr.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, Sr.jsx)(Xr.e, {
                className: "SettingsMenuRightFooterButton",
                onClick: Mr,
                children: gr("general:apply")
              })
            })]
          })]
        })
      }));
    var KZ = or(4481),
      LZ = or(2944),
      lZ = or(4859);
    const QZ = (0, mr.lazy)((() => (0, KZ.b)((rr => rr.loadCharacterCustomisationUI()), (rr => rr.CharacterCustomisationUI)))),
      FZ = "openCustomisationTab";

    function aZ(rr) {
      var Wr, or, xr;
      let {
        show: Vr
      } = rr;
      const {
        userContext: Zr
      } = (0, Dr.d)(), dr = (0, NW.usePurchasesAllowed)(), Rr = (0, mr.useRef)(null);
      var gr, Xr;
      Zr !== br.NULL_USER_CONTEXT && (null === (Wr = Rr.current) || void 0 === Wr ? void 0 : Wr.whamm) !== Zr.whamm && (Rr.current = {
        whamm: Zr.whamm,
        mountKey: (null !== (gr = null === (Xr = Rr.current) || void 0 === Xr ? void 0 : Xr.mountKey) && void 0 !== gr ? gr : -1) + 1
      });
      const [nr, Er] = (0, mr.useState)("characters"), [Br, Nr] = (0, mr.useState)({
        tab: "characters",
        seq: 0
      }), zr = rr => {
        Nr((Wr => ({
          tab: rr,
          seq: Wr.seq + 1
        })))
      };
      (0, ho.e)(FZ, zr);
      const pr = null !== (0, lZ.k)(),
        Kr = Zr.getOwnedCosmeticPacks(),
        Lr = xo.Hb.filter((rr => "pet" === rr || "aura" === rr || "hands" === rr || "walk" === rr ? pr || (0, LZ.p)(rr).some((Wr => Wr !== `${rr}_none` && (0, LZ.F)(rr, Wr, Kr))) : "cape" !== rr && "nameColour" !== rr || ((0, Yr.c)(Zr.getPlayerRanks()) || dr || "cape" === rr && (0, LZ.p)(rr).some((Wr => !(0, LZ.t)(rr, Wr) && (0, LZ.F)(rr, Wr, Kr)))))).join(),
        lr = (0, mr.useMemo)((() => Lr.split(",")), [Lr]);
      if (!Vr) return null;
      const Qr = lr.map((rr => ({
        id: rr,
        faIcon: xo.B[rr],
        title: xo.C[rr],
        redDot: !1
      })));
      return (0, Sr.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, Sr.jsx)(Ur, {
          items: Qr,
          selectedItemId: nr,
          onClick: rr => {
            zr(rr)
          }
        }), (0, Sr.jsx)("div", {
          className: "MenuBody",
          children: (0, Sr.jsx)(mr.Suspense, {
            fallback: (0, Sr.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, Sr.jsx)(Ar.d, {})
            }),
            children: (0, Sr.jsx)(QZ, {
              sections: lr,
              jump: Br,
              onSectionShown: Er
            }, null !== (or = null === (xr = Rr.current) || void 0 === xr ? void 0 : xr.mountKey) && void 0 !== or ? or : 0)
          })
        })]
      })
    }
    var CZ = or(1760),
      AZ = or(1767),
      fZ = or(37380),
      wZ = or(6268),
      OZ = or(5737),
      kZ = or(5824),
      hZ = or(11297),
      cZ = or(37387),
      bZ = or(37404),
      GZ = or(2439),
      tZ = or(7106);

    function eZ(rr) {
      let {
        item: Wr,
        size: or
      } = rr;
      const {
        image: mr,
        schematicId: xr,
        imageColour: Vr
      } = Wr;
      if (xr) return (0, Sr.jsx)("div", {
        className: "ShopSchematic",
        style: or && {
          width: `${or.width}rem`,
          height: `${or.height}rem`
        },
        children: (0, Sr.jsx)(tZ.e, {
          game: {
            schematicId: xr
          }
        })
      });
      var Zr, Rr, gr;
      if ((0, GZ.d)(mr)) return or ? (0, Sr.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${or.width}rem`,
          height: "0",
          minHeight: `${or.height}rem`
        },
        children: (0, Sr.jsx)(GZ.b, {
          itemName: mr,
          amount: null !== (Zr = Wr.amount) && void 0 !== Zr ? Zr : 0,
          amountFontSize: or.height / 4 + "rem",
          enchantmentTier: null === (Rr = Wr.enchant) || void 0 === Rr ? void 0 : Rr.tier
        })
      }) : (0, Sr.jsx)(GZ.b, {
        itemName: mr,
        amount: 0,
        enchantmentTier: null === (gr = Wr.enchant) || void 0 === gr ? void 0 : gr.tier
      });
      const Xr = mr.slice(-4);
      return ".jpg" === Xr || ".png" === Xr ? (0, Sr.jsx)(IZ, {
        image: mr,
        width: null === or || void 0 === or ? void 0 : or.width
      }) : (0, Sr.jsx)(dr.e, {
        name: mr,
        className: "SelectedItemImage",
        style: {
          color: Vr
        }
      })
    }

    function IZ(rr) {
      let {
        image: Wr,
        width: or
      } = rr;
      const {
        gameNameWithVariation: mr
      } = (0, Fo.j)("connectedGame"), xr = Wr.endsWith(".jpg");
      return (0, Sr.jsx)("img", {
        className: Zr()({
          ShopPixelImage: !xr
        }),
        style: void 0 === or ? void 0 : {
          width: `${xr?1.6*or:or}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Tr.Zb)(mr)}/${Wr}`,
        alt: Wr,
        draggable: !1
      })
    }
    var vZ = or(2286),
      MZ = or(37407),
      JZ = or(1392),
      qZ = or(2e3),
      HZ = or(11380),
      uZ = or(3962),
      TZ = or(3967),
      YZ = or(37412);
    const sZ = [{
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

    function yZ(rr) {
      for (const {
          threshold: Wr,
          suffix: or
        }
        of sZ)
        if (rr >= Wr) {
          const mr = rr / Wr;
          return mr >= 100 ? `${Math.floor(mr)}${or}` : mr >= 10 ? `${mr.toFixed(1).replace(/\.0$/,"")}${or}` : `${mr.toFixed(2).replace(/\.?0+$/,"")}${or}`
        } return String(rr)
    }
    const iZ = {
        normal: "0.8em",
        big: "1em"
      },
      PZ = (0, mr.memo)((function(rr) {
        let {
          item: Wr,
          amount: or = 0,
          size: mr = "normal",
          tier: xr = null
        } = rr;
        return (0, Sr.jsx)("div", {
          className: Zr()("SmpSlot", `SmpSlot-${mr}`),
          children: Wr && (0, Sr.jsx)(GZ.b, {
            itemName: Wr,
            amount: or > 1 ? or : 0,
            amountFontSize: iZ[mr],
            enchantmentTier: xr
          })
        })
      }));

    function jZ(rr) {
      let {
        amount: Wr,
        exact: or = !1,
        className: mr
      } = rr;
      return (0, Sr.jsxs)("span", {
        className: Zr()("SmpGold", mr),
        children: [(0, Sr.jsx)("span", {
          className: "SmpCoin",
          children: (0, Sr.jsx)(GZ.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), or ? Wr.toLocaleString("en-US") : yZ(Wr)]
      })
    }

    function rd(rr) {
      let {
        count: Wr = 5,
        grid: or = !1
      } = rr;
      return (0, Sr.jsx)("div", {
        className: or ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Wr
        }, ((rr, Wr) => (0, Sr.jsxs)("div", {
          className: Zr()(or ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Sr.jsx)("div", {
            className: Zr()("SmpSlot", or ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Sr.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Sr.jsx)("b", {}), (0, Sr.jsx)("small", {})]
          }), (0, Sr.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Wr)))
      })
    }

    function Wd(rr) {
      let {
        title: Wr,
        children: or
      } = rr;
      return (0, Sr.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, Sr.jsx)("b", {
          children: Wr
        }), or && (0, Sr.jsx)("small", {
          children: or
        })]
      })
    }

    function od(rr) {
      let {
        entry: Wr
      } = rr;
      return (0, Sr.jsx)(Wd, {
        title: (0, Sr.jsx)(vZ.d, {
          text: Wr.item.customTitle
        }),
        children: (0, Sr.jsx)(vZ.d, {
          text: Wr.item.description
        })
      })
    }

    function md(rr) {
      return (0, Sr.jsx)(IV.e, {
        ...rr,
        className: Zr()("SmpChoice", rr.className),
        reselectable: !0
      })
    }

    function xd() {
      return (0, Sr.jsx)("span", {
        className: "SmpLoader",
        children: (0, Sr.jsx)(Ar.d, {})
      })
    }

    function Vd(rr) {
      let {
        value: Wr,
        onChange: or,
        min: xr = 1,
        max: Vr,
        step: Zr = 1,
        label: dr
      } = rr;
      const Rr = (0, mr.useRef)(null),
        gr = (0, mr.useRef)(Wr);
      gr.current = Wr;
      const [Xr, nr] = (0, mr.useState)(null), Er = rr => Math.max(xr, Math.min(Vr, Math.floor(rr))), Br = rr => {
        const Wr = gr.current,
          mr = "function" === typeof Zr ? Zr(Wr, rr) : Zr,
          xr = Er(Wr + mr * rr);
        gr.current = xr, or(xr)
      };
      (0, mr.useEffect)((() => {
        if (null === Xr) return;
        let rr;
        const Wr = () => {
            nr(null)
          },
          or = setTimeout((() => {
            rr = setInterval((() => {
              Br(Xr);
              const rr = gr.current;
              (Xr > 0 ? rr >= Vr : rr <= xr) && Wr()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Wr), window.addEventListener("pointercancel", Wr), window.addEventListener("blur", Wr), () => {
          clearTimeout(or), clearInterval(rr), window.removeEventListener("pointerup", Wr), window.removeEventListener("pointercancel", Wr), window.removeEventListener("blur", Wr)
        }
      }), [Xr]), (0, mr.useEffect)((() => {
        const rr = Rr.current;
        rr && document.activeElement !== rr && rr.value !== String(Wr) && (rr.value = String(Wr))
      }), [Wr]), (0, mr.useEffect)((() => {
        const rr = Rr.current;
        if (!rr) return;
        const Wr = () => {
          rr.value = String(gr.current)
        };
        return rr.addEventListener("blur", Wr), () => {
          rr.removeEventListener("blur", Wr)
        }
      }), []);
      const Nr = rr => (0, Sr.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${rr>0?"More":"Less"} ${dr}`,
        disabled: rr > 0 ? Wr >= Vr : Wr <= xr,
        onPointerDown: Wr => {
          0 === Wr.button && (Br(rr), nr(rr))
        },
        onKeyDown: Wr => {
          "Enter" !== Wr.key && " " !== Wr.key || Br(rr)
        },
        onContextMenu: rr => {
          rr.preventDefault()
        },
        children: rr > 0 ? "+" : "\u2212"
      });
      return (0, Sr.jsxs)("div", {
        className: "SmpStepper",
        children: [Nr(-1), (0, Sr.jsx)(Cr.e, {
          className: "SmpStepperInput",
          domRef: Rr,
          defaultValue: String(Wr),
          ariaLabel: dr,
          type: "text",
          blurOnEnter: !0,
          onValueChange: rr => {
            const Wr = rr.replace(/[^\d]/g, "");
            Rr.current && Wr !== rr && (Rr.current.value = Wr), "" !== Wr && or(Er(Number(Wr)))
          }
        }), Nr(1)]
      })
    }

    function Zd(rr) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, rr))) - 1))
    }
    var dd = or(37416),
      Rd = or(727);
    const gd = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Rd.s, Tr.Oc.length;
    new Map;
    var Xd = or(5636);

    function nd(rr, Wr) {
      var or;
      return Wr && (null === (or = rr[Wr]) || void 0 === or ? void 0 : or.smp) || null
    }

    function Sd(rr, Wr) {
      const or = [];
      for (const xr of (0, YZ.n)(rr)) {
        var mr;
        const Vr = rr[xr];
        (null === (mr = Vr.smp) || void 0 === mr ? void 0 : mr.kind) === Wr && or.push({
          key: xr,
          item: Vr,
          meta: Vr.smp
        })
      }
      return or
    }

    function Ed(rr, Wr) {
      var or;
      return null !== (or = Sd(rr, Wr)[0]) && void 0 !== or ? or : null
    }
    const Bd = "50% 0% 50% 0%",
      Nd = [{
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

    function Ud(rr) {
      const Wr = rr - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: or,
          suffix: mr
        }
        of Nd)
        if (Wr >= or) return `${Math.floor(Wr/or)}${mr}`;
      return "<1s"
    }

    function zd(rr) {
      const Wr = rr.map(hZ.c),
        or = [];
      return Wr.forEach(((rr, mr) => {
        const xr = function(rr) {
            const Wr = rr.match(/\d+/);
            return Wr ? Number(Wr[0]) : 0
          }(rr),
          Vr = mr === Wr.length - 1;
        (Vr || 1 === xr || 10 === xr || 100 === xr) && or.push({
          label: rr,
          quantity: xr,
          isAll: Vr
        })
      })), or
    }
    let Dd = null;

    function pd(rr, Wr) {
      const or = Wr.trim().toLowerCase();
      if (!or) return [];
      const mr = rr => {
          if (rr === or) return 0;
          if (rr.startsWith(or)) return 1;
          const Wr = rr.indexOf(or);
          return -1 === Wr ? -1 : 2 + Wr
        },
        xr = [];
      for (const dr of rr) {
        const rr = [mr(dr.lowerLabel), mr(dr.lowerName)].filter((rr => -1 !== rr));
        rr.length && xr.push({
          item: dr,
          rank: Math.min(...rr)
        })
      }
      if (xr.length > 0) return xr.sort(((rr, Wr) => rr.rank - Wr.rank)).map((rr => rr.item));
      const Vr = [...or],
        Zr = rr => {
          let Wr = 0;
          for (const or of Vr) {
            if (Wr = rr.indexOf(or, Wr), -1 === Wr) return !1;
            Wr++
          }
          return !0
        };
      return rr.filter((rr => Zr(rr.lowerLabel) || Zr(rr.lowerName)))
    }

    function Kd(rr, Wr) {
      var or;
      return null !== (or = null === rr || void 0 === rr ? void 0 : rr[Wr]) && void 0 !== or ? or : Wr
    }

    function Ld(rr, Wr) {
      const or = rr.userInput;
      return void 0 !== Wr && "dropdown" === (null === or || void 0 === or ? void 0 : or.type) && or.dropdownOptions.map(hZ.c).includes(Wr) ? Wr : function(rr) {
        const Wr = rr.userInput;
        if ("dropdown" !== (null === Wr || void 0 === Wr ? void 0 : Wr.type) || 0 === Wr.dropdownOptions.length) return null;
        const or = Wr.dropdownOptions.map(hZ.c);
        return Wr.initialValue && or.includes(Wr.initialValue) ? Wr.initialValue : or[or.length - 1]
      }(rr)
    }

    function ld(rr) {
      return void 0 === rr ? "" : JSON.stringify(rr)
    }
    const Qd = (0, mr.createContext)(null);

    function Fd() {
      return (0, mr.useContext)(Qd)
    }
    var Cd = or(4998);
    const Ad = (0, mr.memo)((function(rr) {
        let {
          name: Wr,
          label: or,
          onPick: mr
        } = rr;
        return (0, Sr.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: or,
          onClick: () => {
            mr(Wr)
          },
          children: [(0, Sr.jsx)(PZ, {
            item: Wr,
            size: "big"
          }), (0, Sr.jsx)("span", {
            children: or
          })]
        })
      })),
      fd = (0, mr.memo)((function(rr) {
        let {
          items: Wr,
          query: or,
          onPick: xr
        } = rr;
        const {
          t: Vr
        } = (0, Rr.v)(), [Zr, dr] = (0, mr.useState)(new Set), gr = (0, mr.useMemo)((() => function(rr) {
          const Wr = new Map;
          for (const or of rr) {
            let rr = Wr.get(or.category);
            rr || (rr = [], Wr.set(or.category, rr)), rr.push(or)
          }
          return [...gd, "other"].filter((rr => Wr.has(rr))).map((rr => ({
            category: rr,
            items: Wr.get(rr)
          })))
        }(Wr)), [Wr]), Xr = (0, mr.useMemo)((() => pd(Wr, or).slice(0, 60)), [Wr, or]);
        return or.trim() ? 0 === Xr.length ? (0, Sr.jsx)(Wd, {
          title: Vr("smpShop:noItemsFound", {
            query: or.trim()
          }),
          children: Vr("smpShop:tryShorterName")
        }) : (0, Sr.jsx)(Cd.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: Bd,
          observerUpdateDeps: [or],
          children: Xr.map((rr => (0, Sr.jsx)(Ad, {
            name: rr.name,
            label: rr.label,
            onPick: xr
          }, rr.name)))
        }) : (0, Sr.jsx)(Sr.Fragment, {
          children: gr.map((rr => {
            let {
              category: Wr,
              items: or
            } = rr;
            const mr = Zr.has(Wr) || or.length <= 48,
              Rr = mr ? or : or.slice(0, 48);
            return (0, Sr.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Sr.jsxs)("h4", {
                children: [Vr("other" === Wr ? "smpShop:otherItems" : `creativeInventory:${Wr}`), !mr && (0, Sr.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    dr(new Set([...Zr, Wr]))
                  },
                  children: Vr("smpShop:showAll", {
                    count: or.length
                  })
                })]
              }), (0, Sr.jsx)(Cd.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: Bd,
                observerUpdateDeps: [mr],
                children: Rr.map((rr => (0, Sr.jsx)(Ad, {
                  name: rr.name,
                  label: rr.label,
                  onPick: xr
                }, rr.name)))
              })]
            }, Wr)
          }))
        })
      }));

    function wd(rr, Wr) {
      const {
        searched: or,
        shown: xr,
        searchFor: Vr,
        loading: Zr
      } = function(rr, Wr) {
        var or;
        const xr = Fd(),
          [Vr, Zr] = (0, mr.useState)(void 0),
          dr = (0, mr.useRef)(void 0),
          Rr = (0, mr.useRef)(0),
          gr = (0, mr.useRef)(void 0),
          Xr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.meta.item) && void 0 !== or ? or : null,
          nr = !!rr && xr.isPending(rr.key);
        (0, mr.useEffect)((() => {
          if (!rr || nr || !Wr || void 0 === Vr || Vr === Xr) return;
          const or = Vr === dr.current && xr.gaveUpAt(rr.key) > Rr.current && gr.current !== Vr;
          (Vr !== dr.current || or) && xr.act(rr.key, null !== Vr && void 0 !== Vr ? Vr : "*", or) && (or && (gr.current = Vr), dr.current = Vr, Rr.current = Date.now())
        }), [rr, nr, Wr, Vr, Xr, xr]);
        const Sr = (0, mr.useCallback)((rr => {
            dr.current = void 0, gr.current = void 0, Zr(rr)
          }), []),
          Er = void 0 !== Vr && Vr !== Xr && (nr || dr.current !== Vr);
        return {
          searched: Xr,
          shown: Er ? Vr : Xr,
          searchFor: Sr,
          loading: Er || nr || null !== Xr && !Wr
        }
      }(rr, Wr), dr = (0, mr.useMemo)((() => function() {
        var rr;
        let Wr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const xr = `${(0,Xd.h)()}\x1f${Wr.join("\x1e")}\x1f${or.join("\x1e")}\x1f${JSON.stringify(mr)}`;
        if ((null === (rr = Dd) || void 0 === rr ? void 0 : rr.key) === xr) return Dd.items;
        const Vr = new Set(or),
          Zr = new Set,
          dr = [],
          Rr = (rr, Wr) => {
            var or;
            if (!rr || Zr.has(rr) || Vr.has(rr)) return;
            Zr.add(rr);
            const xr = null !== (or = mr[rr]) && void 0 !== or ? or : rr;
            dr.push({
              name: rr,
              label: xr,
              lowerLabel: xr.toLowerCase(),
              lowerName: rr.toLowerCase(),
              category: Wr
            })
          };
        for (const Xr of (0, dd.creativeItemIds)()) {
          var gr;
          (0, dd.itemIsDisabled)(Xr, !0, !0, !1) || (0, dd.showOnlyInCreativeSearch)(Xr) || Rr((0, Xd.g)(Xr), null !== (gr = (0, dd.creativeCategoryOf)(Xr)) && void 0 !== gr ? gr : "other")
        }
        for (const Xr of Wr) Rr(Xr, "other");
        return Dd = {
          key: xr,
          items: dr
        }, dr
      }(null === rr || void 0 === rr ? void 0 : rr.meta.extra, null === rr || void 0 === rr ? void 0 : rr.meta.excluded, null === rr || void 0 === rr ? void 0 : rr.meta.names)), [null === rr || void 0 === rr ? void 0 : rr.meta.extra, null === rr || void 0 === rr ? void 0 : rr.meta.excluded, null === rr || void 0 === rr ? void 0 : rr.meta.names]), [Rr, gr] = (0, mr.useState)(""), [Xr, nr] = (0, mr.useState)(0), [Sr, Er] = (0, mr.useState)("recent"), Br = (0, mr.useCallback)((rr => {
        gr(""), nr((rr => rr + 1)), Vr(rr)
      }), [Vr]), Nr = "browse" === Sr || "" !== Rr.trim();
      return {
        searched: or,
        shown: xr,
        searchFor: Vr,
        loading: Zr,
        catalogue: dr,
        names: null === rr || void 0 === rr ? void 0 : rr.meta.names,
        query: Rr,
        setQuery: gr,
        searchBoxKey: Xr,
        pickItem: Br,
        setView: Er,
        browsing: Nr
      }
    }

    function Od(rr) {
      let {
        browser: Wr,
        children: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)(), xr = Fd();
      return (0, Sr.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Sr.jsx)("div", {
          className: "SmpSearch",
          children: (0, Sr.jsx)(Cr.e, {
            className: "SmpSearchInput",
            placeholderText: mr("smpShop:searchPlaceholder"),
            defaultValue: Wr.query,
            onValueChange: rr => {
              Wr.setQuery(rr), Wr.searched && rr.trim() && Wr.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const rr = pd(Wr.catalogue, Wr.query)[0];
              rr ? Wr.pickItem(rr.name) : Wr.query.trim() && xr.notify(mr("smpShop:noItemsFound", {
                query: Wr.query.trim()
              }))
            }
          }, Wr.searchBoxKey)
        }), or]
      })
    }

    function kd(rr) {
      let {
        browser: Wr,
        recentLabel: or,
        children: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)();
      return (0, Sr.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Sr.jsx)(md, {
          options: [{
            value: "recent",
            label: or
          }, {
            value: "browse",
            label: xr("smpShop:browseItems")
          }],
          value: Wr.browsing ? "browse" : "recent",
          onChange: Wr.setView,
          ariaLabel: xr("smpShop:show")
        }), !Wr.browsing && mr]
      })
    }

    function hd(rr) {
      let {
        item: Wr,
        names: or,
        summary: mr,
        onBack: xr,
        children: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Rr.v)();
      return (0, Sr.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Sr.jsx)(Xr.b, {
          className: "SmpBackButton",
          onClick: xr,
          children: Zr("general:back")
        }), (0, Sr.jsx)(PZ, {
          item: Wr,
          size: "big"
        }), (0, Sr.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Sr.jsx)("b", {
            children: Kd(or, Wr)
          }), mr && (0, Sr.jsx)("small", {
            children: mr
          })]
        }), Vr]
      })
    }

    function cd(rr) {
      let {
        browser: Wr,
        className: or,
        action: mr,
        above: xr,
        list: Vr,
        summary: dr,
        recentLabel: Rr,
        listControls: gr,
        onBack: Xr
      } = rr;
      return (0, Sr.jsxs)("div", {
        className: Zr()("SmpScreen", or),
        children: [(0, Sr.jsx)(Od, {
          browser: Wr,
          children: mr
        }), Wr.shown && (0, Sr.jsx)(hd, {
          item: Wr.shown,
          names: Wr.names,
          summary: !Wr.loading && dr,
          onBack: () => {
            null === Xr || void 0 === Xr || Xr(), Wr.searchFor(null)
          },
          children: gr
        }), xr, Wr.shown ? Vr : (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)(kd, {
            browser: Wr,
            recentLabel: Rr,
            children: gr
          }), Wr.browsing ? (0, Sr.jsx)(fd, {
            items: Wr.catalogue,
            query: Wr.query,
            onPick: Wr.pickItem
          }) : Vr]
        })]
      })
    }

    function bd(rr, Wr) {
      const or = rr.map((rr => {
        let {
          meta: Wr
        } = rr;
        return Wr.pricePerItem
      }));
      return "min" === Wr ? Math.min(...or) : Math.max(...or)
    }
    var Gd = or(8793);
    const td = (0, mr.memo)((function(rr) {
      var Wr;
      const {
        t: or
      } = (0, Rr.v)(), mr = null === rr.seller, xr = rr.quantity * rr.pricePerItem;
      return (0, Sr.jsxs)("div", {
        className: rr.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Sr.jsx)(PZ, {
          item: rr.item,
          amount: rr.quantity,
          size: rr.grid ? "big" : "normal",
          tier: rr.tier
        }), (0, Sr.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Sr.jsx)("b", {
            children: (0, Sr.jsx)(vZ.d, {
              text: null !== (Wr = rr.title) && void 0 !== Wr ? Wr : `${rr.quantity}x ${rr.item}`
            })
          }), (0, Sr.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Sr.jsx)("span", {
              children: mr ? or("smpShop:you") : (0, Sr.jsx)(vZ.d, {
                text: [{
                  entityName: rr.seller
                }]
              })
            }), (0, Sr.jsx)("span", {
              children: or("smpShop:timeLeft", {
                time: Ud(rr.expiresAt)
              })
            })]
          })]
        }), (0, Sr.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Sr.jsx)(jZ, {
            amount: rr.pricePerItem
          }), (0, Sr.jsx)("small", {
            children: or("smpShop:each")
          })]
        }), (0, Sr.jsx)(Xr.e, {
          className: "SmpBuyButton",
          disabled: mr || !rr.canAfford && !rr.busy,
          loading: rr.busy,
          onClick: () => {
            rr.onBuy(rr.itemKey)
          },
          children: mr ? or("smpShop:yours") : (0, Sr.jsx)(jZ, {
            amount: xr
          })
        })]
      })
    }));

    function ed(rr) {
      let {
        view: Wr,
        onChange: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return (0, Sr.jsx)(IV.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: mr("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Sr.jsx)(dr.e, {
            name: "list"
          }),
          ariaLabel: mr("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Sr.jsx)(dr.e, {
            name: "grid-2"
          }),
          ariaLabel: mr("smpShop:gridView")
        }],
        value: Wr,
        onChange: or
      })
    }

    function Id(rr) {
      let {
        entries: Wr,
        view: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)(), xr = Fd(), Vr = "grid" === or;
      return (0, Sr.jsxs)(Sr.Fragment, {
        children: [!Vr && (0, Sr.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Sr.jsx)("span", {}), (0, Sr.jsx)("span", {
            children: mr("smpShop:columnItem")
          }), (0, Sr.jsx)("span", {
            children: mr("smpShop:columnPriceEach")
          }), (0, Sr.jsx)("span", {
            children: mr("smpShop:columnTotal")
          })]
        }), (0, Sr.jsx)(Cd.c, {
          lazyLoadedClassName: Vr ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Bd,
          observerUpdateDeps: [Wr.length],
          children: Wr.map((rr => {
            var Wr, or;
            let {
              key: mr,
              item: Zr,
              meta: dr
            } = rr;
            const Rr = dr.quantity * dr.pricePerItem;
            return (0, Sr.jsx)(td, {
              itemKey: mr,
              item: dr.item,
              title: Zr.customTitle,
              quantity: dr.quantity,
              pricePerItem: dr.pricePerItem,
              seller: dr.seller,
              expiresAt: dr.expiresAt,
              tier: null !== (Wr = null === (or = Zr.enchant) || void 0 === or ? void 0 : or.tier) && void 0 !== Wr ? Wr : null,
              busy: xr.isPending(mr) || null !== dr.seller && !1 === Zr.canBuy,
              canAfford: xr.canAfford(Zr, Rr),
              grid: Vr,
              onBuy: xr.act
            }, mr)
          }))
        }, or)]
      })
    }
    const vd = [1, 10, 100],
      Md = [1, 10, 100, 999];

    function Jd(rr) {
      var Wr, or, xr, Vr, gr, nr, Er, Br, Nr, Ur;
      const {
        t: zr
      } = (0, Rr.v)(), Dr = Fd(), {
        creator: pr,
        mode: Kr
      } = rr, [Lr, lr] = (0, mr.useState)(null !== (Wr = null === pr || void 0 === pr ? void 0 : pr.meta.item) && void 0 !== Wr ? Wr : null), [Qr, Fr] = (0, mr.useState)(1), [ar, Ar] = (0, mr.useState)(0), [fr, wr] = (0, mr.useState)(""), [Or, kr] = (0, mr.useState)(0), hr = (0, mr.useRef)(Lr), cr = (0, mr.useRef)(!1), [br, Gr] = (0, mr.useState)(!1), tr = null !== (or = null === pr || void 0 === pr ? void 0 : pr.meta.item) && void 0 !== or ? or : null, er = null !== (xr = null === pr || void 0 === pr ? void 0 : pr.meta.owned) && void 0 !== xr ? xr : 0;
      (0, mr.useEffect)((() => {
        rr.searching || null === tr || tr === hr.current || (hr.current = tr, cr.current = !1, lr(tr), Ar(0), Fr("list" === Kr ? Math.max(1, er) : 1))
      }), [tr, rr.searching]);
      const Ir = !!pr && !!Lr && pr.meta.item === Lr,
        vr = Ir ? pr.meta.owned : null !== (Vr = null === (gr = rr.inventory) || void 0 === gr || null === (nr = gr.find((rr => rr.item === Lr))) || void 0 === nr ? void 0 : nr.quantity) && void 0 !== Vr ? Vr : 0,
        Mr = "list" === Kr ? Math.max(1, vr) : 45954,
        Jr = null !== (Er = rr.prices[0]) && void 0 !== Er ? Er : null,
        qr = rr.prices.length ? Math.round(rr.prices.reduce(((rr, Wr) => rr + Wr), 0) / rr.prices.length) : null,
        Hr = null === (Br = rr.inventory) || void 0 === Br || null === (Nr = Br.find((rr => rr.item === Lr))) || void 0 === Nr ? void 0 : Nr.sellPrice;
      (0, mr.useEffect)((() => {
        var rr;
        Ir && (Fr((rr => "list" === Kr ? Math.min(Math.max(1, rr), Math.max(1, vr)) : rr)), cr.current || Ar(null !== (rr = null !== Jr && void 0 !== Jr ? Jr : qr) && void 0 !== rr ? rr : Math.max(1, null !== Hr && void 0 !== Hr ? Hr : 1)))
      }), [Ir, vr, Lr, Jr, qr]);
      const ur = rr => {
          cr.current = !0, Ar(rr)
        },
        Tr = Wr => {
          var or, mr, xr;
          hr.current = Wr, cr.current = !1, Gr(!1), wr(""), kr((rr => rr + 1)), lr(Wr), Ar(0), Fr("list" === Kr && null !== (or = null === (mr = rr.inventory) || void 0 === mr || null === (xr = mr.find((rr => rr.item === Wr))) || void 0 === xr ? void 0 : xr.quantity) && void 0 !== or ? or : 1), (null === pr || void 0 === pr ? void 0 : pr.meta.item) !== Wr && rr.onPickItem(Wr)
        },
        Yr = Qr * ar,
        sr = "list" === Kr && null !== pr && void 0 !== pr && pr.meta.fee ? function(rr, Wr) {
          const or = Math.max(0, Wr - rr.taxFreeAllowance);
          return Math.ceil(Math.round(or * rr.rate * 1e6) / 1e6)
        }(pr.meta.fee, Yr) : 0,
        yr = !!pr && Dr.isPending(pr.key),
        ir = Ir && !rr.searching && Qr >= 1 && ar >= 1 && ("order" === Kr || vr >= Qr) && !yr,
        Pr = !!Lr && !Ir && !rr.searching && Qr >= 1 && ar >= 1,
        jr = () => {
          ir ? Dr.act(pr.key, `${Qr}|${ar}`) : Pr && (rr.onPickItem(Lr), Gr(!0))
        };
      (0, mr.useEffect)((() => {
        br && Ir && !rr.searching && (Gr(!1), jr())
      }), [br, Ir, rr.searching]);
      const rW = !!Lr && !Ir && (rr.searching || br),
        WW = Lr ? Kd(rr.names, Lr) : "",
        oW = (0, mr.useMemo)((() => pd(rr.catalogue, fr).slice(0, 8)), [rr.catalogue, fr]),
        mW = ("list" === Kr ? vd.filter((rr => rr < vr)) : Md).map((rr => ({
          value: rr,
          label: String(rr)
        })));
      "list" === Kr && vr > 0 && mW.push({
        value: vr,
        label: zr("smpShop:all", {
          count: vr
        })
      });
      const xW = [];
      return null !== Jr && (Jr > 1 && xW.push({
        value: Jr - 1,
        label: zr("smpShop:undercut", {
          price: yZ(Jr - 1)
        })
      }), xW.push({
        value: Jr,
        label: zr("smpShop:lowest", {
          price: yZ(Jr)
        })
      })), null !== qr && qr !== Jr && xW.push({
        value: qr,
        label: zr("smpShop:average", {
          price: yZ(qr)
        })
      }), (0, Sr.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, Sr.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Sr.jsx)("b", {
            children: zr("list" === Kr ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Sr.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": zr("smpShop:close"),
            onClick: rr.onClose,
            children: (0, Sr.jsx)(dr.e, {
              name: "xmark"
            })
          })]
        }), "list" === Kr && (0, Sr.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Ur = rr.inventory) && void 0 !== Ur && Ur.length ? rr.inventory.map((rr => {
            let {
              item: Wr,
              quantity: or
            } = rr;
            return (0, Sr.jsx)("button", {
              type: "button",
              title: Wr,
              className: Zr()("SmpPickerSlot", {
                SmpPickerSlotOn: Wr === Lr
              }),
              onClick: () => {
                Tr(Wr)
              },
              children: (0, Sr.jsx)(PZ, {
                item: Wr,
                amount: or
              })
            }, Wr)
          })) : (0, Sr.jsx)("span", {
            className: "SmpMuted",
            children: zr("smpShop:nothingToList")
          })
        }), ("list" === Kr || !Lr) && (0, Sr.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Sr.jsx)(Cr.e, {
            className: "SmpSearchInput",
            placeholderText: zr("list" === Kr ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: fr,
            onValueChange: wr,
            blurOnEnter: !0,
            onEnter: () => {
              oW[0] && Tr(oW[0].name)
            }
          }, Or), oW.length > 0 && (0, Sr.jsx)("div", {
            className: "SmpPicker",
            children: oW.map((rr => {
              let {
                name: Wr
              } = rr;
              return (0, Sr.jsx)("button", {
                type: "button",
                title: Wr,
                className: Zr()("SmpPickerSlot", {
                  SmpPickerSlotOn: Wr === Lr
                }),
                onClick: () => {
                  Tr(Wr)
                },
                children: (0, Sr.jsx)(PZ, {
                  item: Wr
                })
              }, Wr)
            }))
          })]
        }), Lr && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsxs)("div", {
            className: "SmpPickedName",
            children: [WW, rW && (0, Sr.jsx)(xd, {})]
          }), (0, Sr.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Sr.jsxs)("div", {
              className: "SmpField",
              children: [(0, Sr.jsxs)("span", {
                children: [zr("smpShop:quantity"), "list" === Kr && Ir && (0, Sr.jsx)("small", {
                  children: zr("smpShop:youHave", {
                    count: vr
                  })
                })]
              }), (0, Sr.jsx)(Vd, {
                value: Qr,
                onChange: Fr,
                max: Mr,
                label: zr("smpShop:quantity")
              }), (0, Sr.jsx)(md, {
                options: mW,
                value: Qr,
                onChange: Fr,
                ariaLabel: zr("smpShop:quantity")
              })]
            }), (0, Sr.jsxs)("div", {
              className: "SmpField",
              children: [(0, Sr.jsx)("span", {
                children: zr("smpShop:pricePerItem")
              }), (0, Sr.jsx)(Vd, {
                value: Math.max(1, ar),
                onChange: ur,
                max: 9999999,
                step: Zd,
                label: zr("smpShop:pricePerItem")
              }), (0, Sr.jsx)(md, {
                options: xW,
                value: ar,
                onChange: ur,
                ariaLabel: zr("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Kr && (0, Sr.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Sr.jsxs)("span", {
              children: [zr("smpShop:youGet"), " ", (0, Sr.jsx)(jZ, {
                amount: Math.max(0, Yr - sr),
                exact: !0
              })]
            }), (0, Sr.jsx)("small", {
              children: sr > 0 ? zr("smpShop:listingFee", {
                fee: sr.toLocaleString("en-US")
              }) : zr("smpShop:listingRules")
            })]
          }), (0, Sr.jsx)(Xr.v, {
            className: "SmpSubmit",
            disabled: !ir && !Pr && !yr,
            loading: yr || rW || Ir && rr.searching,
            onClick: jr,
            children: "list" === Kr ? zr("smpShop:listButton", {
              count: Qr,
              item: WW
            }) : (0, Sr.jsxs)(Sr.Fragment, {
              children: [zr("smpShop:orderButton", {
                count: Qr,
                item: WW
              }), " ", ar >= 1 && (0, Sr.jsx)(jZ, {
                amount: Yr
              })]
            })
          })]
        })]
      })
    }

    function qd() {
      var rr;
      const {
        t: Wr
      } = (0, Rr.v)(), or = Fd(), xr = null === (rr = or.shopInfo[or.categoryKey]) || void 0 === rr ? void 0 : rr.items, Vr = Ed(xr, "search"), Zr = Ed(xr, "creator"), dr = Sd(xr, "enchantedCreator"), gr = Sd(xr, "listing"), nr = Ed(xr, "empty"), Er = wd(Vr, gr.length > 0 || null !== nr), {
        searched: Br,
        shown: Nr,
        loading: Ur
      } = Er, [zr, Dr] = (0, mr.useState)(!1), [pr, Kr] = function() {
        const [rr, Wr] = (0, Gd.d)("smpMarketView", "list");
        return ["grid" === rr ? "grid" : "list", Wr]
      }(), Lr = "grid" === pr, lr = (0, mr.useMemo)((() => gr.filter((rr => {
        let {
          meta: Wr
        } = rr;
        return null !== Wr.seller && Wr.item === Br
      })).map((rr => {
        let {
          meta: Wr
        } = rr;
        return Wr.pricePerItem
      })).sort(((rr, Wr) => rr - Wr))), [gr, Br]), Qr = (0, mr.useMemo)((() => {
        const rr = new Set(Er.catalogue.map((rr => {
          let {
            name: Wr
          } = rr;
          return Wr
        })));
        return function(rr) {
          for (const Wr in rr)
            if ("sell" === rr[Wr].smp) return Sd(rr[Wr].items, "sell").filter((rr => {
              let {
                item: Wr
              } = rr;
              return !Wr.enchant
            })).map((rr => {
              let {
                meta: Wr
              } = rr;
              return {
                item: Wr.item,
                quantity: Wr.quantity,
                sellPrice: Wr.pricePerItem
              }
            }));
          return []
        }(or.shopInfo).filter((Wr => {
          let {
            item: or
          } = Wr;
          return rr.has(or)
        }))
      }), [or.shopInfo, Er.catalogue]);
      return (0, Sr.jsx)(cd, {
        browser: Er,
        className: "SmpMarketTab",
        recentLabel: Wr("smpShop:recentlyListed"),
        action: (0, Sr.jsx)(Xr.v, {
          className: "SmpSellButton",
          onClick: () => {
            Dr((rr => !rr))
          },
          children: Wr("smpShop:sell")
        }),
        above: zr && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)(Jd, {
            mode: "list",
            creator: Zr,
            inventory: Qr,
            catalogue: Er.catalogue,
            names: Er.names,
            searching: Ur,
            prices: lr,
            onPickItem: Er.searchFor,
            onClose: () => {
              Dr(!1)
            }
          }), dr.length > 0 && (0, Sr.jsx)(Hd, {
            entries: dr
          })]
        }),
        listControls: (0, Sr.jsx)(ed, {
          view: pr,
          onChange: Kr
        }),
        summary: Nr && (gr.length > 0 ? Wr(1 === gr.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: gr.length,
          price: yZ(bd(gr, "min"))
        }) : Wr("smpShop:noOneSelling", {
          item: Kd(Er.names, Nr)
        })),
        list: Ur ? (0, Sr.jsx)(rd, {
          grid: Lr
        }) : gr.length > 0 ? (0, Sr.jsx)(Id, {
          entries: gr,
          view: pr
        }) : nr ? (0, Sr.jsx)(od, {
          entry: nr
        }) : (0, Sr.jsx)(rd, {
          count: 3,
          grid: Lr
        })
      })
    }

    function Hd(rr) {
      let {
        entries: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), xr = Fd(), [Vr, Zr] = (0, mr.useState)({});
      return (0, Sr.jsx)("div", {
        className: "SmpList",
        children: Wr.map((rr => {
          var Wr, mr, dr;
          let {
            key: Rr,
            item: gr,
            meta: nr
          } = rr;
          const Er = null !== (Wr = Vr[Rr]) && void 0 !== Wr ? Wr : 1;
          return (0, Sr.jsxs)("div", {
            className: "SmpRow",
            children: [(0, Sr.jsx)(PZ, {
              item: nr.item,
              amount: nr.quantity,
              tier: null !== (mr = null === (dr = gr.enchant) || void 0 === dr ? void 0 : dr.tier) && void 0 !== mr ? mr : null
            }), (0, Sr.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Sr.jsx)("b", {
                children: (0, Sr.jsx)(vZ.d, {
                  text: gr.customTitle
                })
              }), (0, Sr.jsx)("small", {
                children: or("smpShop:enchantedListing")
              })]
            }), (0, Sr.jsx)(Vd, {
              value: Er,
              onChange: rr => {
                Zr({
                  ...Vr,
                  [Rr]: rr
                })
              },
              max: 9999999,
              step: Zd,
              label: or("smpShop:pricePerItem")
            }), (0, Sr.jsxs)(Xr.v, {
              loading: xr.isPending(Rr),
              onClick: () => {
                xr.act(Rr, String(Er))
              },
              children: [or("smpShop:list"), " ", (0, Sr.jsx)(jZ, {
                amount: Er
              })]
            })]
          }, Rr)
        }))
      })
    }
    const ud = (0, mr.memo)((function(rr) {
      let {
        itemKey: Wr,
        item: or,
        quantity: mr,
        pricePerItem: xr,
        tier: Vr,
        selected: dr,
        onSelect: Rr
      } = rr;
      return (0, Sr.jsxs)("button", {
        type: "button",
        className: Zr()("SmpInventorySlot", {
          SmpInventorySlotOn: dr
        }),
        title: or,
        onClick: () => {
          Rr(Wr)
        },
        children: [(0, Sr.jsx)(PZ, {
          item: or,
          amount: mr,
          tier: Vr
        }), (0, Sr.jsx)(jZ, {
          amount: xr
        })]
      })
    }));

    function Td() {
      var rr;
      const {
        t: Wr
      } = (0, Rr.v)(), or = Fd(), xr = null === (rr = or.shopInfo[or.categoryKey]) || void 0 === rr ? void 0 : rr.items, Vr = Sd(xr, "sell"), dr = Ed(xr, "empty"), [gr, Xr] = (0, mr.useState)(null), [nr, Er] = (0, mr.useState)({}), Br = Vr.find((rr => {
        let {
          key: Wr
        } = rr;
        return Wr === gr
      }));
      return 0 === Vr.length ? (0, Sr.jsx)("div", {
        className: "SmpScreen",
        children: (0, Sr.jsx)(Wd, {
          title: dr ? (0, Sr.jsx)(vZ.d, {
            text: dr.item.customTitle
          }) : Wr("smpShop:nothingToSell"),
          children: dr && (0, Sr.jsx)(vZ.d, {
            text: dr.item.description
          })
        })
      }) : (0, Sr.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Sr.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Vr.map((rr => {
            var Wr, or;
            let {
              key: mr,
              item: xr,
              meta: Vr
            } = rr;
            return (0, Sr.jsx)(ud, {
              itemKey: mr,
              item: Vr.item,
              quantity: Vr.quantity,
              pricePerItem: Vr.pricePerItem,
              tier: null !== (Wr = null === (or = xr.enchant) || void 0 === or ? void 0 : or.tier) && void 0 !== Wr ? Wr : null,
              selected: mr === gr,
              onSelect: Xr
            }, mr)
          }))
        }), (0, Sr.jsx)("div", {
          className: Zr()("SmpSellBar", {
            SmpSellBarIdle: !Br
          }),
          children: Br ? (0, Sr.jsx)(Yd, {
            entry: Br,
            choice: Ld(Br.item, nr[Br.key]),
            onChoose: rr => {
              Er({
                ...nr,
                [Br.key]: rr
              })
            }
          }) : (0, Sr.jsx)("span", {
            className: "SmpMuted",
            children: Wr("smpShop:tapToSell")
          })
        })]
      })
    }

    function Yd(rr) {
      var Wr, or, mr, xr;
      let {
        entry: Vr,
        choice: Zr,
        onChoose: dr
      } = rr;
      const {
        t: gr
      } = (0, Rr.v)(), nr = Fd(), {
        key: Er,
        item: Br,
        meta: Nr
      } = Vr, Ur = zd("dropdown" === (null === (Wr = Br.userInput) || void 0 === Wr ? void 0 : Wr.type) ? Br.userInput.dropdownOptions : []), zr = null === Zr ? 0 : -(0, hZ.b)(Br, Zr);
      return (0, Sr.jsxs)(Sr.Fragment, {
        children: [(0, Sr.jsx)(PZ, {
          item: Nr.item,
          amount: Nr.quantity,
          tier: null !== (or = null === (mr = Br.enchant) || void 0 === mr ? void 0 : mr.tier) && void 0 !== or ? or : null
        }), (0, Sr.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Sr.jsx)("b", {
            children: (0, Sr.jsx)(vZ.d, {
              text: null !== (xr = Br.customTitle) && void 0 !== xr ? xr : Nr.item
            })
          }), (0, Sr.jsx)("small", {
            children: gr("smpShop:sellEach", {
              count: Nr.quantity
            })
          })]
        }), (0, Sr.jsx)(md, {
          options: Ur.map((rr => {
            let {
              label: Wr,
              quantity: or,
              isAll: mr
            } = rr;
            return {
              value: Wr,
              label: mr ? gr("smpShop:all", {
                count: or
              }) : String(or)
            }
          })),
          value: Zr,
          onChange: dr,
          ariaLabel: gr("smpShop:quantity")
        }), (0, Sr.jsxs)(Xr.v, {
          loading: nr.isPending(Er),
          disabled: null === Zr,
          onClick: () => {
            nr.act(Er, Zr)
          },
          children: [gr("smpShop:sellButton"), " ", (0, Sr.jsx)(jZ, {
            amount: zr
          })]
        })]
      })
    }
    var sd = or(3709),
      yd = or(2463),
      Pd = or(2402),
      jd = or(3702);

    function rR(rr) {
      let {
        count: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), mr = (0, Dr.d)().userContext.getPlayerRanks().includes(Yr.f.rank), xr = (0, Pd.d)(), Vr = mr ? sd.m : sd.e;
      return (0, Sr.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [or(Wr > Vr ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Wr,
          limit: Vr
        }), !mr && xr && (0, Sr.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, jd.s)("smpListings", "hyperLimit")
          },
          children: [(0, Sr.jsx)(yd.b, {}), " ", or("smpShop:hyperRankUpTo", {
            count: sd.m
          })]
        })]
      })
    }

    function WR() {
      var rr;
      const {
        t: Wr
      } = (0, Rr.v)(), or = Fd(), mr = null === (rr = or.shopInfo[or.categoryKey]) || void 0 === rr ? void 0 : rr.items, xr = Sd(mr, "collect"), Vr = Sd(mr, "myListing"), Zr = (rr, Wr) => or.isPending(rr) || !1 === Wr.canBuy;
      return (0, Sr.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Sr.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Wr("smpShop:readyToCollect")
        }), xr.length > 0 ? (0, Sr.jsx)("div", {
          className: "SmpList",
          children: xr.map((rr => {
            var mr, xr;
            let {
              key: Vr,
              item: dr,
              meta: Rr
            } = rr;
            return (0, Sr.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Sr.jsx)(PZ, {
                item: "sold" === Rr.type ? "Gold Coin" : Rr.item,
                amount: "sold" === Rr.type ? 0 : Rr.quantity,
                tier: null !== (mr = null === (xr = dr.enchant) || void 0 === xr ? void 0 : xr.tier) && void 0 !== mr ? mr : null
              }), (0, Sr.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Sr.jsx)("b", {
                  children: (0, Sr.jsx)(vZ.d, {
                    text: dr.customTitle
                  })
                }), (0, Sr.jsx)("small", {
                  children: (0, Sr.jsx)(vZ.d, {
                    text: dr.description
                  })
                })]
              }), (0, Sr.jsx)(Xr.n, {
                loading: Zr(Vr, dr),
                onClick: () => {
                  or.act(Vr)
                },
                children: Wr("smpShop:collect")
              })]
            }, Vr)
          }))
        }) : (0, Sr.jsx)(Wd, {
          title: Wr("smpShop:nothingToCollect"),
          children: Wr("smpShop:nothingToCollectHint")
        }), (0, Sr.jsx)(rR, {
          count: Vr.length
        }), Vr.length > 0 ? (0, Sr.jsx)("div", {
          className: "SmpList",
          children: Vr.map((rr => {
            var mr, xr;
            let {
              key: Vr,
              item: dr,
              meta: Rr
            } = rr;
            return (0, Sr.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Sr.jsx)(PZ, {
                item: Rr.item,
                amount: Rr.quantity,
                tier: null !== (mr = null === (xr = dr.enchant) || void 0 === xr ? void 0 : xr.tier) && void 0 !== mr ? mr : null
              }), (0, Sr.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Sr.jsx)("b", {
                  children: (0, Sr.jsx)(vZ.d, {
                    text: dr.customTitle
                  })
                }), (0, Sr.jsx)("small", {
                  children: Wr("smpShop:timeLeft", {
                    time: Ud(Rr.expiresAt)
                  })
                })]
              }), (0, Sr.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Sr.jsx)(jZ, {
                  amount: Rr.pricePerItem
                }), (0, Sr.jsx)("small", {
                  children: Wr("smpShop:each")
                })]
              }), (0, Sr.jsx)(Xr.T, {
                loading: Zr(Vr, dr),
                onClick: () => {
                  or.act(Vr)
                },
                children: Wr("smpShop:cancel")
              })]
            }, Vr)
          }))
        }) : (0, Sr.jsx)(Wd, {
          title: Wr("smpShop:noActiveListings"),
          children: Wr("smpShop:noActiveListingsHint")
        })]
      })
    }

    function oR(rr) {
      let {
        done: Wr,
        of: or
      } = rr;
      return (0, Sr.jsx)("span", {
        className: "SmpProgress",
        children: (0, Sr.jsx)("i", {
          style: {
            width: `${Math.min(100,Wr/Math.max(1,or)*100)}%`
          }
        })
      })
    }

    function mR(rr) {
      var Wr, or, mr;
      let {
        entry: xr,
        choice: Vr,
        onChoose: Zr
      } = rr;
      const {
        t: dr
      } = (0, Rr.v)(), gr = Fd(), {
        key: nr,
        item: Er,
        meta: Br
      } = xr, Nr = "dropdown" === (null === (Wr = Er.userInput) || void 0 === Wr ? void 0 : Wr.type) ? Er.userInput.dropdownOptions : [], Ur = !0 === Br.processing, zr = null !== Br.creator && (Br.owned > 0 || Ur), Dr = zr && Br.owned > 0 ? zd(Nr) : [], pr = null === Vr ? 0 : null !== (or = null === (mr = Dr.find((rr => rr.label === Vr))) || void 0 === mr ? void 0 : mr.quantity) && void 0 !== or ? or : 0;
      return (0, Sr.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, Sr.jsx)(PZ, {
          item: Br.item
        }), (0, Sr.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Sr.jsx)("b", {
            children: (0, Sr.jsx)(vZ.d, {
              text: Er.customTitle
            })
          }), (0, Sr.jsxs)("small", {
            children: [(0, Sr.jsx)(jZ, {
              amount: Br.pricePerItem
            }), " ", dr("smpShop:each"), " \xb7", " ", null === Br.creator ? dr("smpShop:you") : (0, Sr.jsx)(vZ.d, {
              text: [{
                entityName: Br.creator
              }]
            })]
          }), (0, Sr.jsx)(oR, {
            done: Br.delivered,
            of: Br.wanted
          })]
        }), zr ? (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)(md, {
            options: Dr.map((rr => {
              let {
                label: Wr,
                quantity: or,
                isAll: mr
              } = rr;
              return {
                value: Wr,
                label: mr ? dr("smpShop:max", {
                  count: or
                }) : String(or)
              }
            })),
            value: Vr,
            onChange: Zr,
            ariaLabel: dr("smpShop:quantity")
          }), (0, Sr.jsxs)(Xr.v, {
            loading: gr.isPending(nr) || Ur,
            disabled: null === Vr,
            onClick: () => {
              gr.act(nr, Vr)
            },
            children: [dr("smpShop:deliver"), " ", (0, Sr.jsx)(jZ, {
              amount: pr * Br.pricePerItem
            })]
          })]
        }) : (0, Sr.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Br.creator ? dr("smpShop:yourOrder") : dr("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function xR() {
      var rr;
      const {
        t: Wr
      } = (0, Rr.v)(), or = Fd(), xr = null === (rr = or.shopInfo[or.categoryKey]) || void 0 === rr ? void 0 : rr.items, Vr = Ed(xr, "search"), Zr = Ed(xr, "creator"), dr = Sd(xr, "order"), gr = Ed(xr, "empty"), nr = wd(Vr, dr.length > 0 || null !== gr), [Er, Br] = (0, mr.useState)(!1), [Nr, Ur] = (0, mr.useState)({});
      return (0, Sr.jsx)(cd, {
        browser: nr,
        recentLabel: Wr("smpShop:recentOrders"),
        action: (0, Sr.jsx)(Xr.v, {
          onClick: () => {
            Br((rr => !rr))
          },
          children: Wr("smpShop:createOrder")
        }),
        above: Er && (0, Sr.jsx)(Jd, {
          mode: "order",
          creator: Zr,
          catalogue: nr.catalogue,
          names: nr.names,
          searching: nr.loading,
          prices: [],
          onPickItem: nr.searchFor,
          onClose: () => {
            Br(!1)
          }
        }),
        onBack: () => {
          Br(!1)
        },
        summary: dr.length > 0 && Wr(1 === dr.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: dr.length,
          price: yZ(bd(dr, "max"))
        }),
        list: nr.loading ? (0, Sr.jsx)(rd, {}) : dr.length > 0 ? (0, Sr.jsx)(Cd.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Bd,
          observerUpdateDeps: [dr.length],
          children: dr.map((rr => (0, Sr.jsx)(mR, {
            entry: rr,
            choice: Ld(rr.item, Nr[rr.key]),
            onChoose: Wr => {
              Ur({
                ...Nr,
                [rr.key]: Wr
              })
            }
          }, rr.key)))
        }) : gr ? (0, Sr.jsx)(od, {
          entry: gr
        }) : (0, Sr.jsx)(rd, {
          count: 3
        })
      })
    }

    function VR() {
      var rr;
      const {
        t: Wr
      } = (0, Rr.v)(), or = Fd(), mr = Sd(null === (rr = or.shopInfo[or.categoryKey]) || void 0 === rr ? void 0 : rr.items, "myOrder");
      return 0 === mr.length ? (0, Sr.jsx)("div", {
        className: "SmpScreen",
        children: (0, Sr.jsx)(Wd, {
          title: Wr("smpShop:noOrders"),
          children: Wr("smpShop:noOrdersHint")
        })
      }) : (0, Sr.jsx)("div", {
        className: "SmpScreen",
        children: (0, Sr.jsx)("div", {
          className: "SmpList",
          children: mr.map((rr => {
            let {
              key: mr,
              item: xr,
              meta: Vr
            } = rr;
            const Zr = or.isPending(mr) || !1 === xr.canBuy;
            return (0, Sr.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Sr.jsx)(PZ, {
                item: Vr.item,
                amount: Vr.collectable
              }), (0, Sr.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Sr.jsx)("b", {
                  children: (0, Sr.jsx)(vZ.d, {
                    text: xr.customTitle
                  })
                }), (0, Sr.jsxs)("small", {
                  children: [(0, Sr.jsx)(jZ, {
                    amount: Vr.pricePerItem
                  }), " ", Wr("smpShop:each"), Vr.collectable > 0 && ` \xb7 ${Wr("smpShop:readyCount",{count:Vr.collectable})}`]
                }), (0, Sr.jsx)(oR, {
                  done: Vr.delivered,
                  of: Vr.wanted
                })]
              }), Vr.collectable > 0 ? (0, Sr.jsx)(Xr.n, {
                loading: Zr,
                onClick: () => {
                  or.act(mr)
                },
                children: Wr("smpShop:collectCount", {
                  count: Vr.collectable
                })
              }) : (0, Sr.jsx)(Xr.T, {
                loading: Zr,
                onClick: () => {
                  or.act(mr)
                },
                children: Wr("smpShop:cancel")
              })]
            }, mr)
          }))
        })
      })
    }
    const ZR = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      dR = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function RR(rr, Wr) {
      let or = !1;
      const mr = {};
      for (const xr in rr) Wr(xr, rr[xr]) ? mr[xr] = rr[xr] : or = !0;
      return or ? mr : rr
    }

    function gR(rr) {
      var Wr, or, xr, Vr;
      const {
        show: gr,
        shopInfo: Xr,
        selectedCategoryKey: nr
      } = rr, {
        t: Er
      } = (0, Rr.v)(), Br = null !== nr && void 0 !== nr ? nr : "", Nr = nd(Xr, Br), Ur = null === (Wr = Xr[Br]) || void 0 === Wr ? void 0 : Wr.items, zr = null !== Nr, [Dr, pr] = (0, mr.useState)({}), [Kr, Lr] = (0, mr.useState)([]), [lr, Qr] = (0, mr.useState)(!1), [Fr, ar] = (0, mr.useState)(null), [, Cr] = (0, mr.useState)(0), Ar = (0, mr.useRef)(0), fr = (0, mr.useRef)({}), wr = (0, mr.useRef)({
        items: Ur,
        pending: Dr,
        shopInfo: Xr,
        active: zr,
        show: gr,
        canAfford: rr.canAfford,
        buy: rr.buy
      });
      wr.current = {
        items: Ur,
        pending: Dr,
        shopInfo: Xr,
        active: zr,
        show: gr,
        canAfford: rr.canAfford,
        buy: rr.buy
      };
      const Or = (0, mr.useCallback)((rr => {
        Ar.current++;
        const Wr = Ar.current;
        Lr((or => [{
          id: Wr,
          text: rr
        }, ...or].slice(0, 8))), ar(Wr)
      }), []);
      (0, mr.useEffect)((() => {
        if (null === Fr) return;
        const rr = setTimeout((() => {
          ar(null)
        }), YZ.e);
        return () => {
          clearTimeout(rr)
        }
      }), [Fr]), (0, mr.useEffect)((() => {
        const Wr = rr.message;
        if (!Wr) return;
        const {
          shopInfo: or,
          active: mr,
          items: xr
        } = wr.current, Vr = null !== Wr.categoryKey ? null !== nd(or, Wr.categoryKey) : mr;
        (Vr || mr) && Or(Wr.text), Vr && pr((rr => RR(rr, (rr => {
          var Wr, or;
          return !ZR.has(null === xr || void 0 === xr || null === (Wr = xr[rr]) || void 0 === Wr || null === (or = Wr.smp) || void 0 === or ? void 0 : or.kind)
        }))))
      }), [rr.message, Or]), (0, mr.useEffect)((() => {
        pr((rr => RR(rr, ((rr, Wr) => ld(null === Ur || void 0 === Ur ? void 0 : Ur[rr]) === Wr.snapshot))))
      }), [Xr, Ur]);
      const kr = Object.keys(Dr).length > 0;
      (0, mr.useEffect)((() => {
        if (!kr) return;
        const rr = setInterval((() => {
          const {
            pending: rr,
            items: Wr,
            show: or
          } = wr.current;
          if (!or) return;
          Cr((rr => rr + 1));
          const mr = Date.now(),
            xr = Object.keys(rr).filter((or => mr - rr[or].at >= 12e3 && ld(null === Wr || void 0 === Wr ? void 0 : Wr[or]) === rr[or].snapshot));
          if (0 === xr.length) return;
          const Vr = xr.some((or => {
            var mr, xr;
            return "search" !== (null === Wr || void 0 === Wr || null === (mr = Wr[or]) || void 0 === mr || null === (xr = mr.smp) || void 0 === xr ? void 0 : xr.kind) || rr[or].resend
          }));
          for (const Zr of xr) fr.current[Zr] = mr;
          pr((rr => RR(rr, (rr => !xr.includes(rr))))), Vr && Or(Er("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(rr)
        }
      }), [kr]), (0, mr.useEffect)((() => {
        pr({})
      }), [Br]), (0, mr.useEffect)((() => {
        gr || Qr(!1)
      }), [gr]);
      const hr = (0, mr.useCallback)((function(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: mr,
            pending: xr,
            canAfford: Vr,
            buy: Zr
          } = wr.current, dr = null === mr || void 0 === mr ? void 0 : mr[rr];
          if (!dr || rr in xr || !1 === dr.canBuy) return !1;
          if (!Vr(dr, (0, hZ.b)(dr, Wr))) return !1;
          Zr(rr, dr, Wr);
          const Rr = {
            snapshot: ld(dr),
            at: Date.now(),
            resend: or
          };
          return wr.current.pending = {
            ...wr.current.pending,
            [rr]: Rr
          }, pr((Wr => ({
            ...Wr,
            [rr]: Rr
          }))), !0
        }), []),
        cr = (0, mr.useMemo)((() => ({
          shopInfo: Xr,
          categoryKey: Br,
          canAfford: rr.canAfford,
          isPending: rr => rr in Dr,
          gaveUpAt: rr => {
            var Wr;
            return null !== (Wr = fr.current[rr]) && void 0 !== Wr ? Wr : 0
          },
          act: hr,
          notify: Or
        })), [Xr, Br, rr.canAfford, Dr, hr, Or]),
        br = Math.min(...Object.values(Dr).map((rr => rr.at))),
        Gr = kr && Date.now() - br > 1500,
        tr = Kr.length > 1,
        er = null !== (or = null === (xr = Xr[Br]) || void 0 === xr ? void 0 : xr.customTitle) && void 0 !== or ? or : Br,
        Ir = null === (Vr = Xr[Br]) || void 0 === Vr ? void 0 : Vr.description;
      let vr = null;
      return "market" === Nr ? vr = (0, Sr.jsx)(qd, {}) : "sell" === Nr ? vr = (0, Sr.jsx)(Td, {}) : "collect" === Nr ? vr = (0, Sr.jsx)(WR, {}) : "orders" === Nr ? vr = (0, Sr.jsx)(xR, {}) : "myOrders" === Nr && (vr = (0, Sr.jsx)(VR, {})), (0, Sr.jsx)(Qd.Provider, {
        value: cr,
        children: (0, Sr.jsx)("div", {
          className: "SmpShopHost",
          hidden: !zr,
          children: (0, Sr.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Sr.jsx)("header", {
              className: "SmpHeader",
              children: (0, Sr.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Sr.jsxs)("h2", {
                  children: [Nr && (0, Sr.jsx)(dr.e, {
                    name: dR[Nr]
                  }), Er(er)]
                }), Ir && (0, Sr.jsx)("p", {
                  children: (0, Sr.jsx)(vZ.d, {
                    text: Ir
                  })
                })]
              })
            }), (0, Sr.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: gr && vr
            }), (0, Sr.jsxs)("button", {
              type: "button",
              className: Zr()("SmpStatus", {
                SmpStatusWaiting: kr,
                SmpStatusFresh: !kr && null !== Fr,
                SmpStatusHasHistory: tr
              }),
              "aria-live": "polite",
              "aria-expanded": tr ? lr : void 0,
              onClick: () => {
                tr && Qr((rr => !rr))
              },
              children: [kr ? (0, Sr.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Sr.jsx)(xd, {}), Er(Gr ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Kr[0] ? (0, Sr.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Sr.jsx)(vZ.d, {
                  text: Kr[0].text
                })
              }, Kr[0].id) : (0, Sr.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Er("smpShop:ready")
              }), tr && (0, Sr.jsx)("small", {
                children: Er("smpShop:recentMessages", {
                  count: Kr.length
                })
              })]
            }), lr && tr && (0, Sr.jsx)("div", {
              className: "SmpStatusHistory",
              children: Kr.map((rr => (0, Sr.jsx)("div", {
                children: (0, Sr.jsx)(vZ.d, {
                  text: rr.text
                })
              }, rr.id)))
            })]
          })
        })
      })
    }
    var XR = or(2347),
      nR = or(37418);
    const SR = "\x1floadout";

    function ER(rr) {
      const Wr = [];
      for (const or in rr) {
        const mr = rr[or].loadout;
        mr && Wr.push({
          categoryKey: or,
          config: mr
        })
      }
      return Wr.sort(((rr, Wr) => BR(rr.config) - BR(Wr.config)))
    }

    function BR(rr) {
      return "gun" === rr.slot ? 0 : rr.tier
    }

    function NR(rr) {
      const Wr = [];
      for (const or of (0, YZ.n)(rr)) rr[or].loadout ? Wr.includes(SR) || Wr.push(SR) : Wr.push(or);
      return Wr
    }

    function UR(rr, Wr) {
      const or = [];
      for (const mr in rr) {
        const xr = rr[mr].loadout;
        (null === xr || void 0 === xr ? void 0 : xr.kind) === Wr && or.push({
          key: mr,
          item: rr[mr],
          meta: xr
        })
      }
      return or.sort(((rr, Wr) => {
        const or = DR(rr.meta) - DR(Wr.meta);
        return 0 !== or ? or : rr.meta.free !== Wr.meta.free ? rr.meta.free ? -1 : 1 : rr.key.localeCompare(Wr.key)
      }))
    }
    const zR = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function DR(rr) {
      return "gun" === rr.kind ? zR.indexOf(rr.gunClass) : 0
    }
    const pR = ["damage", "fireRate", "accuracy"];

    function KR(rr, Wr) {
      var or, mr, xr;
      const Vr = nR.c[rr];
      if (!Vr) return null;
      const Zr = {
        ...Vr,
        ...Wr
      };
      return {
        damage: Zr.damage * (null !== (or = Zr.shotPelletCount) && void 0 !== or ? or : 1),
        fireRate: LR(Zr.fireRate, null !== (mr = Zr.burstCount) && void 0 !== mr ? mr : 1, null !== (xr = Zr.burstDelay) && void 0 !== xr ? xr : 0),
        accuracy: -(Zr.altInaccuracyStanding + Zr.altInaccuracyFromShot),
        clipSize: Zr.clipSize
      }
    }

    function LR(rr, Wr, or) {
      return 6e4 * Wr / (6e4 / rr + (Wr - 1) * or)
    }

    function lR(rr, Wr, or, mr) {
      if ("accuracy" !== rr) return or <= 0 ? 1 : Wr / or;
      const xr = Math.sqrt(-mr) - Math.sqrt(-or);
      return xr <= 0 ? 1 : 1 - (Math.sqrt(-Wr) - Math.sqrt(-or)) / xr * .94
    }

    function QR(rr) {
      let {
        iconName: Wr
      } = rr;
      return Qr.gameBridge.lookup("isItemName", Wr) ? (0, Sr.jsx)(GZ.b, {
        itemName: Wr,
        amount: 1
      }) : (0, Sr.jsx)(dr.e, {
        name: Wr,
        className: "2x"
      })
    }

    function FR(rr) {
      let {
        currency: Wr,
        className: or,
        iconRef: mr
      } = rr;
      return (0, Sr.jsx)("span", {
        ref: mr,
        className: or,
        style: {
          color: Wr.iconColour
        },
        children: (0, Sr.jsx)(QR, {
          iconName: Wr.icon
        })
      })
    }
    const aR = {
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

    function CR(rr) {
      let {
        entry: Wr,
        stats: or,
        bars: mr,
        compared: xr,
        buy: Vr,
        canAfford: gr,
        currency: Xr
      } = rr;
      const {
        t: nr
      } = (0, Rr.v)(), {
        meta: Er
      } = Wr;
      return (0, Sr.jsxs)("div", {
        className: Zr()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Er.equipped,
          LoadoutCardLocked: !Er.unlocked
        }),
        children: [!Er.unlocked && (0, Sr.jsx)(dr.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Sr.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Sr.jsx)(GZ.b, {
            itemName: Er.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Sr.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Sr.jsx)("b", {
            children: Wr.key
          }), (0, Sr.jsxs)("small", {
            children: [nr(aR[Er.gunClass]), or && (0, Sr.jsxs)(Sr.Fragment, {
              children: [" \xb7 ", nr("loadoutShop:rounds", {
                count: or.clipSize
              })]
            })]
          })]
        }), or && mr && (0, Sr.jsx)("div", {
          className: "LoadoutStats",
          children: pR.map((rr => {
            const Wr = xr ? function(rr, Wr) {
              const or = Math.max(Math.abs(rr), Math.abs(Wr), 1);
              return Math.abs(rr - Wr) / or < .05 ? null : rr > Wr ? "better" : "worse"
            }(or[rr], xr[rr]) : null;
            return (0, Sr.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Sr.jsx)("span", {
                children: nr(`loadoutShop:${rr}`)
              }), (0, Sr.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Sr.jsx)("i", {
                  className: Zr()({
                    LoadoutBarBetter: "better" === Wr,
                    LoadoutBarWorse: "worse" === Wr
                  }),
                  style: {
                    width: 100 * mr[rr] + "%"
                  }
                })
              })]
            }, rr)
          }))
        }), (0, Sr.jsx)(fR, {
          entry: Wr,
          buy: Vr,
          canAfford: gr,
          currency: Xr
        })]
      })
    }

    function AR(rr) {
      let {
        entry: Wr,
        buy: or,
        canAfford: mr,
        currency: xr
      } = rr;
      const {
        meta: Vr
      } = Wr;
      return (0, Sr.jsxs)("div", {
        className: Zr()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Vr.equipped,
          LoadoutCardLocked: !Vr.unlocked
        }),
        children: [!Vr.unlocked && (0, Sr.jsx)(dr.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Sr.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Sr.jsx)(dr.e, {
            name: Vr.icon
          })
        }), (0, Sr.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Sr.jsx)("b", {
            children: Wr.key
          }), (0, Sr.jsx)("small", {
            children: Vr.description
          })]
        }), (0, Sr.jsx)(fR, {
          entry: Wr,
          buy: or,
          canAfford: mr,
          currency: xr
        })]
      })
    }

    function fR(rr) {
      let {
        entry: Wr,
        buy: or,
        canAfford: mr,
        currency: xr
      } = rr;
      const {
        t: Vr
      } = (0, Rr.v)(), {
        meta: gr,
        item: nr
      } = Wr, Er = () => {
        or(Wr.key, nr)
      };
      return (0, Sr.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [gr.equipped && (0, Sr.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Sr.jsx)(dr.e, {
            name: "check"
          }), Vr("loadoutShop:equipped")]
        }), gr.unlocked && !gr.equipped && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)("span", {
            className: "LoadoutCardState",
            children: gr.free ? Vr("loadoutShop:free") : Vr("loadoutShop:owned")
          }), (0, Sr.jsx)(Xr.e, {
            className: "LoadoutCardButton",
            disabled: !mr,
            onClick: Er,
            children: Vr("loadoutShop:equip")
          })]
        }), !gr.unlocked && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsxs)("span", {
            className: Zr()("LoadoutPrice", {
              LoadoutPriceShort: !mr
            }),
            children: [xr && (0, Sr.jsx)(FR, {
              currency: xr,
              className: "LoadoutPriceIcon"
            }), nr.cost]
          }), (0, Sr.jsx)(Xr.n, {
            className: "LoadoutCardButton",
            disabled: !mr,
            onClick: Er,
            children: Vr("loadoutShop:unlock")
          })]
        })]
      })
    }

    function wR(rr) {
      let {
        shopInfo: Wr,
        selectedCategoryKey: or,
        selectCategory: xr,
        buy: Vr,
        canAfford: Zr,
        currencyAmounts: dr
      } = rr;
      const {
        t: gr
      } = (0, Rr.v)(), Xr = ER(Wr), {
        loadout: nr,
        items: Er
      } = Wr[or], Br = rr => Zr(rr, (0, hZ.b)(rr, null)), Nr = {
        buy: (rr, Wr) => {
          Br(Wr) && Vr(rr, Wr)
        },
        affordable: Br,
        currencyAmounts: dr
      };
      return (0, Sr.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Sr.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Sr.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Sr.jsx)("h2", {
              children: gr("loadoutShop:title")
            }), (0, Sr.jsx)("p", {
              children: gr("loadoutShop:subtitle")
            })]
          }), (0, Sr.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Xr.map((rr => {
              var Vr, Zr;
              const {
                config: Rr
              } = rr;
              return (0, Sr.jsxs)(mr.Fragment, {
                children: ["perk" === Rr.slot && (0, Sr.jsx)(kR, {
                  points: Rr.points,
                  reached: (null !== (Vr = null === dr || void 0 === dr || null === (Zr = dr[Rr.pointsCurrency]) || void 0 === Zr ? void 0 : Zr.amount) && void 0 !== Vr ? Vr : 0) >= Rr.points
                }), (0, Sr.jsx)(hR, {
                  slot: rr,
                  items: Wr[rr.categoryKey].items,
                  selected: rr.categoryKey === or,
                  onClick: () => {
                    xr(rr.categoryKey)
                  }
                })]
              }, rr.categoryKey)
            }))
          }), (0, Sr.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === nr || void 0 === nr ? void 0 : nr.slot) && (0, Sr.jsx)(bR, {
              items: Er,
              ...Nr
            }), "perk" === (null === nr || void 0 === nr ? void 0 : nr.slot) && (0, Sr.jsxs)(Sr.Fragment, {
              children: [(0, Sr.jsx)("p", {
                className: "LoadoutPickerNote",
                children: gr("loadoutShop:tierPicker", {
                  tier: nr.tier,
                  points: nr.points
                })
              }), (0, Sr.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: UR(Er, "perk").map((rr => (0, Sr.jsx)(AR, {
                  entry: rr,
                  buy: Nr.buy,
                  canAfford: Br(rr.item),
                  currency: OR(dr, rr.item)
                }, rr.key)))
              })]
            })]
          })]
        })
      })
    }

    function OR(rr, Wr) {
      return Wr.currency ? null === rr || void 0 === rr ? void 0 : rr[Wr.currency] : void 0
    }

    function kR(rr) {
      let {
        points: Wr,
        reached: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return (0, Sr.jsxs)("div", {
        className: Zr()("LoadoutStep", {
          LoadoutStepReached: or
        }),
        title: mr("loadoutShop:pointsTooltip", {
          points: Wr
        }),
        children: [(0, Sr.jsx)(dr.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Sr.jsxs)("span", {
          children: [or && (0, Sr.jsx)(dr.e, {
            name: "check"
          }), mr("loadoutShop:points", {
            points: Wr
          })]
        })]
      })
    }

    function hR(rr) {
      let {
        slot: Wr,
        items: or,
        selected: mr,
        onClick: xr
      } = rr;
      const {
        t: Vr
      } = (0, Rr.v)(), {
        config: gr
      } = Wr, Xr = "gun" === gr.slot ? cR(UR(or, "gun")) : cR(UR(or, "perk")), nr = "gun" === gr.slot ? Vr("loadoutShop:gun") : Vr("loadoutShop:tier", {
        tier: gr.tier
      });
      return (0, Sr.jsxs)("button", {
        type: "button",
        className: Zr()("LoadoutSlot", {
          LoadoutSlotSelected: mr,
          LoadoutSlotEmpty: !Xr
        }),
        "data-pad-tab": !0,
        "data-pad-selected": mr ? "true" : void 0,
        "aria-pressed": mr,
        onClick: xr,
        children: [(0, Sr.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Xr || void 0 === Xr ? void 0 : Xr.meta.kind) && (0, Sr.jsx)(GZ.b, {
            itemName: Xr.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Xr || void 0 === Xr ? void 0 : Xr.meta.kind) && (0, Sr.jsx)(dr.e, {
            name: Xr.meta.icon
          }), !Xr && (0, Sr.jsx)(dr.e, {
            name: "plus"
          })]
        }), (0, Sr.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Sr.jsx)("small", {
            children: nr
          }), (0, Sr.jsx)("b", {
            children: Xr ? Xr.key : Vr("gun" === gr.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function cR(rr) {
      var Wr;
      return null !== (Wr = rr.find((rr => rr.meta.equipped))) && void 0 !== Wr ? Wr : null
    }

    function bR(rr) {
      let {
        items: Wr,
        buy: or,
        affordable: mr,
        currencyAmounts: xr
      } = rr;
      const {
        t: Vr
      } = (0, Rr.v)(), Zr = UR(Wr, "gun"), dr = cR(Zr), gr = {};
      for (const {
          meta: Rr
        }
        of Zr) {
        const rr = XR.c.get(`${Rr.gun}GunStats`),
          Wr = KR(Rr.gun, rr);
        Wr && (gr[Rr.gun] = Wr)
      }
      const Xr = function(rr) {
          const Wr = {},
            or = {};
          for (const xr of pR) {
            Wr[xr] = -1 / 0, or[xr] = 1 / 0;
            for (const mr in rr) Wr[xr] = Math.max(Wr[xr], rr[mr][xr]), or[xr] = Math.min(or[xr], rr[mr][xr])
          }
          const mr = {};
          for (const xr in rr) {
            mr[xr] = {};
            for (const Vr of pR) mr[xr][Vr] = Math.max(.06, lR(Vr, rr[xr][Vr], Wr[Vr], or[Vr]))
          }
          return mr
        }(gr),
        nr = dr ? gr[dr.meta.gun] : void 0,
        [Er, Br] = Vr("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Sr.jsxs)(Sr.Fragment, {
        children: [dr && (0, Sr.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Er, (0, Sr.jsx)("b", {
            className: "LoadoutGold",
            children: dr.key
          }), Br]
        }), (0, Sr.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Zr.map((rr => (0, Sr.jsx)(CR, {
            entry: rr,
            stats: gr[rr.meta.gun],
            bars: Xr[rr.meta.gun],
            compared: rr.meta.equipped ? void 0 : nr,
            buy: or,
            canAfford: mr(rr.item),
            currency: OR(xr, rr.item)
          }, rr.key)))
        })]
      })
    }
    var GR = or(2083);
    const tR = (0, mr.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var eR = or(5732),
      IR = or(37425);

    function vR(rr, Wr, or) {
      const mr = rr.filter((rr => rr !== Wr));
      return mr.splice(or, 0, Wr), mr
    }

    function MR(rr, Wr) {
      return rr.length === Wr.length && rr.every(((rr, or) => rr === Wr[or]))
    }
    var JR = or(37439);

    function qR(rr) {
      let {
        count: Wr,
        max: or,
        canReset: xr,
        onReset: Vr,
        onDone: gr
      } = rr;
      const {
        t: Xr
      } = (0, Rr.v)(), [nr, Er] = (0, mr.useState)(!1);
      return (0, mr.useEffect)((() => {
        if (!nr) return;
        const rr = window.setTimeout((() => {
          Er(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(rr)
        }
      }), [nr]), (0, Sr.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Sr.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Xr("bedwarsShop:editing")
        }), (0, Sr.jsxs)("span", {
          className: Zr()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Wr >= or
          }),
          title: Xr("bedwarsShop:pinnedCount", {
            pinned: Wr,
            max: or
          }),
          children: [(0, Sr.jsx)(dr.e, {
            name: "thumbs-up"
          }), Wr, "/", or]
        }), (0, Sr.jsxs)("button", {
          type: "button",
          className: Zr()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: nr
          }),
          disabled: !xr,
          "aria-label": Xr("bedwarsShop:resetQuickBuy"),
          title: Xr("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            nr ? (Er(!1), Vr()) : Er(!0)
          },
          children: [(0, Sr.jsx)(dr.e, {
            name: "rotate-left"
          }), nr && Xr("bedwarsShop:resetConfirm")]
        }), (0, Sr.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: gr,
          children: [(0, Sr.jsx)(dr.e, {
            name: "check"
          }), Xr("bedwarsShop:done")]
        })]
      })
    }
    var HR = or(37444);

    function uR(rr) {
      let {
        item: Wr,
        state: or,
        currency: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)();
      if ("done" === or || "lost" === or) {
        var Vr;
        const rr = null === (Vr = Wr.bedwars) || void 0 === Vr ? void 0 : Vr.tiers,
          mr = void 0 !== rr && rr.owned >= rr.total;
        return (0, Sr.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Sr.jsx)(dr.e, {
            name: "done" === or ? "check" : "xmark"
          }), mr && xr("bedwarsShop:max"), !mr && Wr.buyButtonText && (0, Sr.jsx)(vZ.d, {
            text: Wr.buyButtonText
          })]
        })
      }
      return (0, Sr.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [mr && (0, Sr.jsx)(FR, {
          currency: mr,
          className: "BedwarsTilePriceIcon"
        }), (0, Sr.jsx)("b", {
          children: (0, hZ.b)(Wr, null)
        }), "short" === or && (0, Sr.jsx)(dr.e, {
          name: "lock"
        })]
      })
    }

    function TR(rr) {
      var Wr;
      let {
        item: or
      } = rr;
      return (0, Sr.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Sr.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [or.image && (0, Sr.jsx)(eZ, {
            item: or
          }), (null !== (Wr = or.amount) && void 0 !== Wr ? Wr : 0) > 1 && (0, Sr.jsx)("b", {
            className: "BedwarsTileAmount",
            children: or.amount
          })]
        })
      })
    }

    function YR(rr) {
      var Wr, or, xr, Vr, gr;
      let {
        itemKey: Xr,
        keyCode: nr,
        touch: Er,
        item: Br,
        state: Nr,
        currency: Ur,
        waiting: zr,
        actions: Dr
      } = rr;
      const {
        t: pr
      } = (0, Rr.v)(), Kr = (0, mr.useRef)(null), Lr = (0, mr.useRef)({
        itemKey: Xr,
        state: Nr,
        actions: Dr
      });
      Lr.current = {
        itemKey: Xr,
        state: Nr,
        actions: Dr
      };
      const lr = (0, mr.useRef)(null),
        Qr = (0, mr.useRef)(0),
        Fr = (0, mr.useRef)(0),
        ar = (0, mr.useRef)(null),
        Cr = (0, mr.useRef)(!1),
        Ar = !0 === (null === (Wr = Br.bedwars) || void 0 === Wr ? void 0 : Wr.stackable),
        fr = null === (or = Br.bedwars) || void 0 === or ? void 0 : or.board,
        wr = () => {
          var rr, Wr;
          window.clearTimeout(Qr.current), window.clearInterval(Fr.current), null === (rr = ar.current) || void 0 === rr || rr.abort(), ar.current = null, lr.current = null, null === (Wr = Kr.current) || void 0 === Wr || Wr.classList.remove("BedwarsTileHolding")
        };
      (0, mr.useEffect)((() => wr), []);
      return (0, Sr.jsxs)("button", {
        ref: Kr,
        type: "button",
        className: Zr()("BedwarsTile", `BedwarsTile-${Nr}`),
        "data-key-code": null !== nr && void 0 !== nr ? nr : void 0,
        "aria-disabled": "done" === Nr || "lost" === Nr || void 0,
        "data-pad-repeat": null !== (xr = (0, HZ.c)(Br)) && void 0 !== xr ? xr : void 0,
        "data-pad-repeat-wait": zr || void 0,
        onPointerDown: rr => {
          if (rr.button > 0 || (0, qZ.q)(rr.nativeEvent)) return;
          wr(), Cr.current = !1, lr.current = {
            x: rr.clientX,
            y: rr.clientY
          };
          const Wr = "mouse" !== rr.pointerType;
          Qr.current = window.setTimeout((() => {
            (rr => {
              const Wr = Kr.current;
              if (!lr.current || !Wr) return;
              const or = Ar && "buy" === Lr.current.state;
              if ((or || rr) && (Cr.current = !0, rr && Lr.current.actions.showTip(Lr.current.itemKey, Wr), or && Lr.current.actions.attempt(Lr.current.itemKey, Wr, !1))) {
                Wr.classList.add("BedwarsTileHolding");
                const rr = new AbortController;
                window.addEventListener("pointerdown", wr, {
                  capture: !0,
                  signal: rr.signal
                }), window.addEventListener("blur", wr, {
                  signal: rr.signal
                }), document.addEventListener("visibilitychange", wr, {
                  signal: rr.signal
                }), ar.current = rr;
                let or = 0;
                Fr.current = window.setInterval((() => {
                  (++or > 16 || !Lr.current.actions.attempt(Lr.current.itemKey, Wr, !0)) && wr()
                }), 250)
              }
            })(Wr)
          }), 380)
        },
        onPointerMove: rr => {
          const Wr = lr.current;
          !Wr || Cr.current || (0, AZ.b)(Wr, rr) || window.clearTimeout(Qr.current)
        },
        onPointerUp: wr,
        onPointerCancel: wr,
        onPointerLeave: rr => {
          wr(), "mouse" === rr.pointerType && Dr.showTip(null, null)
        },
        onPointerEnter: rr => {
          "mouse" === rr.pointerType && Kr.current && Dr.showTip(Xr, Kr.current)
        },
        onContextMenu: rr => {
          rr.preventDefault()
        },
        onClick: rr => {
          const Wr = Cr.current && rr.detail > 0;
          rr.detail > 0 && (Cr.current = !1), Wr || Kr.current && Dr.attempt(Xr, Kr.current, !1)
        },
        children: [(nr || Er || Br.badge) && (0, Sr.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [nr && (0, Sr.jsx)(lx.e, {
            keyCode: nr,
            padHidesKey: !0
          }), Er && (0, Sr.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: rr => {
              rr.stopPropagation()
            },
            onClick: rr => {
              rr.stopPropagation(), Dr.showTip(Xr, Kr.current)
            },
            children: (0, Sr.jsx)(dr.e, {
              name: "circle-info"
            })
          }), Br.badge && (0, Sr.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Sr.jsx)(vZ.d, {
              text: Br.badge.text
            })
          })]
        }), (null === (Vr = Br.bedwars) || void 0 === Vr ? void 0 : Vr.tiers) && (0, Sr.jsx)(HR.b, {
          owned: Br.bedwars.tiers.owned,
          total: Br.bedwars.tiers.total
        }), (0, Sr.jsx)(TR, {
          item: Br
        }), (0, Sr.jsxs)("span", {
          className: "BedwarsTileName",
          children: [fr && pr(`bedwarsShop:${fr}`), !fr && (0, Sr.jsx)(vZ.d, {
            text: null !== (gr = Br.customTitle) && void 0 !== gr ? gr : Xr
          })]
        }), fr && (0, Sr.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Sr.jsx)(vZ.d, {
            text: Br.description
          })
        }), (0, Sr.jsx)(uR, {
          item: Br,
          state: Nr,
          currency: Ur
        })]
      })
    }

    function sR(rr) {
      rr.animate([{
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

    function yR(rr) {
      var Wr, or;
      let {
        itemKey: mr,
        item: xr,
        className: Vr,
        corner: dr,
        extra: Rr,
        bar: gr,
        ...Xr
      } = rr;
      return (0, Sr.jsxs)("button", {
        type: "button",
        className: Zr()("BedwarsTile", "BedwarsEditTile", Vr),
        onContextMenu: rr => {
          rr.preventDefault()
        },
        ...Xr,
        children: [(0, Sr.jsx)("span", {
          className: "BedwarsTileCorner",
          children: dr
        }), Rr, (null === (Wr = xr.bedwars) || void 0 === Wr ? void 0 : Wr.tiers) && (0, Sr.jsx)(HR.b, {
          owned: xr.bedwars.tiers.owned,
          total: xr.bedwars.tiers.total
        }), (0, Sr.jsx)(TR, {
          item: xr
        }), (0, Sr.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Sr.jsx)(vZ.d, {
            text: null !== (or = xr.customTitle) && void 0 !== or ? or : mr
          })
        }), gr]
      })
    }

    function iR(rr) {
      let {
        shopInfo: Wr,
        categoryKey: or,
        editable: xr,
        draft: Vr,
        setDraft: gr,
        touch: Xr,
        tileStateOf: nr,
        currencyOf: Er,
        keyCodes: Br
      } = rr;
      const {
        t: Nr
      } = (0, Rr.v)(), Ur = xr.maxPins, [zr, Dr] = (0, mr.useState)(null), pr = null !== zr && Vr.includes(zr) ? zr : null, Kr = function(rr) {
        const [Wr, or] = (0, mr.useState)(null), xr = (0, mr.useRef)(null), Vr = (0, mr.useRef)(null), Zr = (0, mr.useRef)(!1), dr = (0, mr.useRef)(rr);
        return dr.current = rr, (0, mr.useEffect)((() => () => {
          var rr;
          null === (rr = Vr.current) || void 0 === rr || rr.abort()
        }), []), {
          dragging: Wr,
          ghostRef: xr,
          onPointerDown: (rr, Wr) => {
            var mr;
            if (Zr.current = !1, Wr.button > 0 || (0, qZ.q)(Wr.nativeEvent)) return;
            null === (mr = Vr.current) || void 0 === mr || mr.abort();
            const Rr = new AbortController;
            Vr.current = Rr;
            const gr = {
                x: Wr.clientX,
                y: Wr.clientY
              },
              Xr = Wr.pointerId;
            let nr = !1;
            window.addEventListener("pointermove", (Wr => {
              if (Wr.pointerId !== Xr || !nr && (0, AZ.b)(gr, Wr)) return;
              nr || (nr = !0, or({
                pin: rr,
                x: Wr.clientX,
                y: Wr.clientY
              }));
              const mr = xr.current;
              mr && (mr.style.left = `${Wr.clientX}px`, mr.style.top = `${Wr.clientY}px`), dr.current(rr, Wr.clientX, Wr.clientY)
            }), {
              signal: Rr.signal
            });
            const Sr = rr => {
              rr.pointerId === Xr && (Rr.abort(), nr && (Zr.current = !0, or(null)))
            };
            window.addEventListener("pointerup", Sr, {
              signal: Rr.signal
            }), window.addEventListener("pointercancel", Sr, {
              signal: Rr.signal
            })
          },
          endsDrag: () => {
            const rr = Zr.current;
            return Zr.current = !1, rr
          }
        }
      }(((rr, Wr, or) => {
        var mr;
        const xr = null === (mr = document.elementFromPoint(Wr, or)) || void 0 === mr ? void 0 : mr.closest("[data-qb-slot]"),
          Zr = xr ? Math.min(Number(xr.dataset.qbSlot), Vr.length - 1) : -1; - 1 !== Zr && Vr[Zr] !== rr && gr(vR(Vr, rr, Zr))
      })), Lr = Wr[or].items;
      if (or !== xr.categoryKey) return (0, Sr.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, IR.x)(Lr).map((rr => {
          var Wr;
          const or = Lr[rr],
            mr = null === (Wr = or.bedwars) || void 0 === Wr ? void 0 : Wr.pin,
            xr = void 0 !== mr && Vr.includes(mr);
          return (0, Sr.jsx)(yR, {
            itemKey: rr,
            item: or,
            className: Zr()({
              BedwarsEditTilePinned: xr,
              BedwarsEditTileOff: void 0 === mr || !xr && Vr.length >= Ur
            }),
            "aria-disabled": void 0 === mr || void 0,
            "aria-pressed": xr,
            corner: null,
            bar: (0, Sr.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Sr.jsx)(dr.e, {
                name: xr ? "check" : "plus"
              }), Nr(xr ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: rr => {
              const Wr = void 0 === mr ? null : function(rr, Wr, or) {
                return rr.includes(Wr) ? rr.filter((rr => rr !== Wr)) : rr.length < or ? [...rr, Wr] : null
              }(Vr, mr, Ur);
              Wr ? gr(Wr) : sR(rr.currentTarget)
            }
          }, rr)
        }))
      });
      const lr = function(rr) {
          const Wr = new Map;
          for (const {
              categoryKey: mr,
              tab: xr
            }
            of(0, IR.g)(rr)) {
            if (null === xr || "quickBuy" === xr) continue;
            const Vr = rr[mr].items;
            for (const rr in Vr) {
              var or;
              const xr = null === (or = Vr[rr].bedwars) || void 0 === or ? void 0 : or.pin;
              void 0 === xr || Wr.has(xr) || Wr.set(xr, {
                categoryKey: mr,
                itemKey: rr
              })
            }
          }
          return Wr
        }(Wr),
        Qr = Vr.flatMap((rr => {
          const or = lr.get(rr);
          return or ? [{
            pin: rr,
            ...or,
            item: Wr[or.categoryKey].items[or.itemKey]
          }] : []
        })),
        Fr = function(rr) {
          return (0, IR.x)(rr).filter((Wr => {
            var or;
            return void 0 === (null === (or = rr[Wr].bedwars) || void 0 === or ? void 0 : or.pin)
          }))
        }(Lr),
        ar = Math.max(0, Ur - Qr.length),
        Cr = Kr.dragging && lr.get(Kr.dragging.pin),
        Ar = rr => {
          null !== pr && gr(vR(Vr, pr, Math.min(rr, Vr.length - 1))), Dr(null)
        };
      return (0, Sr.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Qr.map(((rr, Wr) => {
          var or, mr;
          let {
            pin: xr,
            itemKey: Rr,
            item: Ur
          } = rr;
          const zr = Xr ? null : null !== (or = Br[Wr]) && void 0 !== or ? or : null;
          return (0, Sr.jsx)(yR, {
            itemKey: Rr,
            item: Ur,
            className: Zr()("BedwarsEditTileMovable", `BedwarsTile-${nr(Ur)}`, {
              BedwarsEditTileSelected: pr === xr,
              BedwarsEditTileDragging: (null === (mr = Kr.dragging) || void 0 === mr ? void 0 : mr.pin) === xr
            }),
            "data-qb-slot": Wr,
            "data-pad-key": `quickBuy-${xr}`,
            "aria-pressed": pr === xr,
            corner: (0, Sr.jsxs)(Sr.Fragment, {
              children: [zr && (0, Sr.jsx)(lx.e, {
                keyCode: zr,
                padHidesKey: !0
              }), Xr && (0, Sr.jsx)(dr.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Sr.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": Nr("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: rr => {
                rr.stopPropagation()
              },
              onClick: rr => {
                rr.stopPropagation(), Dr(null), gr(Vr.filter((rr => rr !== xr)))
              },
              children: (0, Sr.jsx)(dr.e, {
                name: "xmark"
              })
            }),
            bar: (0, Sr.jsx)(uR, {
              item: Ur,
              state: nr(Ur),
              currency: Er(Ur)
            }),
            onPointerDown: rr => {
              Kr.onPointerDown(xr, rr)
            },
            onClick: () => {
              Kr.endsDrag() || (null === pr || pr === xr ? Dr(pr === xr ? null : xr) : Ar(Wr))
            }
          }, xr)
        })), Fr.map(((rr, Wr) => {
          var or;
          const mr = Lr[rr],
            xr = Xr ? null : null !== (or = Br[Qr.length + Wr]) && void 0 !== or ? or : null;
          return (0, Sr.jsx)(yR, {
            itemKey: rr,
            item: mr,
            className: Zr()("BedwarsEditTileLocked", `BedwarsTile-${nr(mr)}`),
            "data-qb-slot": Qr.length + Wr,
            title: Nr("bedwarsShop:luckyLocked"),
            corner: (0, Sr.jsxs)(Sr.Fragment, {
              children: [xr && (0, Sr.jsx)(lx.e, {
                keyCode: xr,
                padHidesKey: !0
              }), mr.badge && (0, Sr.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Sr.jsx)(vZ.d, {
                  text: mr.badge.text
                })
              })]
            }),
            extra: (0, Sr.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Sr.jsx)(dr.e, {
                name: "lock"
              })
            }),
            bar: (0, Sr.jsx)(uR, {
              item: mr,
              state: nr(mr),
              currency: Er(mr)
            }),
            onClick: rr => {
              null === pr ? sR(rr.currentTarget) : Ar(Vr.length - 1)
            }
          }, rr)
        })), Array.from({
          length: ar
        }, ((rr, Wr) => (0, Sr.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Qr.length + Fr.length + Wr,
          children: (0, Sr.jsx)(dr.e, {
            name: "plus"
          })
        }, Wr))), Kr.dragging && Cr && (0, Sr.jsx)("span", {
          ref: Kr.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: Kr.dragging.x,
            top: Kr.dragging.y
          },
          children: (0, Sr.jsx)(eZ, {
            item: Wr[Cr.categoryKey].items[Cr.itemKey]
          })
        })]
      })
    }
    var PR = or(2356);
    const jR = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      rg = new Map([
        [PR.f, "shield-halved"],
        [PR.i, "gavel"],
        [PR.j, "hammer"]
      ]);

    function Wg(rr) {
      let {
        tabs: Wr,
        labels: or,
        named: mr,
        selectedCategoryKey: xr,
        selectCategory: Vr,
        quickBuyDot: Xr,
        disabled: nr,
        editKey: Er,
        manageLobby: Br
      } = rr;
      const {
        t: Nr
      } = (0, Rr.v)();
      return (0, Sr.jsxs)("nav", {
        className: Zr()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: mr
        }),
        "data-pad-tabs": "2",
        children: [Wr.map(((rr, Wr) => {
          var Rr;
          const {
            categoryKey: Er,
            tab: Br
          } = rr, Nr = Er === xr, Ur = or[Wr];
          return (0, Sr.jsxs)("button", {
            type: "button",
            className: Zr()("BedwarsShopTab", {
              BedwarsShopTabSelected: Nr
            }),
            "aria-label": mr ? void 0 : Ur,
            title: mr ? void 0 : Ur,
            "aria-pressed": Nr,
            disabled: nr(rr),
            "data-pad-tab": !0,
            "data-pad-selected": Nr ? "true" : void 0,
            "data-pad-default-focus": Nr && (0, HZ.g)(Er) || void 0,
            onClick: () => {
              Vr(Er)
            },
            children: [(0, Sr.jsx)(dr.e, {
              name: null === Br ? null !== (Rr = rg.get(Er)) && void 0 !== Rr ? Rr : "list" : jR[Br]
            }), mr && (0, Sr.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Ur
            }), "quickBuy" === Br && !Nr && Xr && (0, Sr.jsx)(gr.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Er)
        })), Er && (0, Sr.jsx)("button", {
          type: "button",
          className: Zr()("BedwarsShopTab", {
            BedwarsShopTabSelected: Er.editing
          }),
          "aria-label": Nr(Er.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: Nr(Er.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Er.editing,
          disabled: Er.disabled,
          onClick: Er.toggle,
          children: (0, Sr.jsx)(dr.e, {
            name: Er.editing ? "check" : "pen"
          })
        }), Br && (0, Sr.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": Nr("lobbyManageEntry:manageLobby"),
          title: Nr("lobbyManageEntry:manageLobby"),
          onClick: Br,
          "data-pad-destructive": !0,
          children: (0, Sr.jsx)(dr.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function og(rr) {
      var Wr;
      const or = function(rr) {
          var Wr;
          const or = (0, IR.g)(rr).find((rr => {
              let {
                tab: Wr
              } = rr;
              return "quickBuy" === Wr
            })),
            mr = or && (null === (Wr = rr[or.categoryKey].bedwars) || void 0 === Wr ? void 0 : Wr.quickBuy);
          return or && mr ? {
            categoryKey: or.categoryKey,
            ...mr
          } : null
        }(rr),
        [xr, Vr] = (0, mr.useState)(null),
        Zr = (0, mr.useRef)(xr);
      Zr.current = xr;
      const dr = null === or || void 0 === or ? void 0 : or.pins,
        Rr = (0, mr.useRef)(dr);
      Rr.current = dr;
      const [gr, Xr] = (0, mr.useState)(null), nr = () => {
        var rr;
        const Wr = Zr.current;
        if (!Wr) return null;
        const or = null !== (rr = Rr.current) && void 0 !== rr ? rr : Wr.from;
        return MR(Wr.pins, Wr.from) || MR(Wr.pins, or) ? null : (Qr.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Wr.pins
        }), or)
      }, Sr = () => {
        const rr = nr();
        rr && Xr(rr), Vr(null)
      }, Er = null !== or;
      (0, mr.useEffect)((() => {
        !Er && Zr.current && Sr()
      }), [Er]), (0, mr.useEffect)((() => () => {
        nr()
      }), []);
      const Br = null !== gr && void 0 !== dr && MR(dr, gr);
      return gr && !Br && Xr(null), {
        editable: or,
        saving: Br,
        draft: null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.pins) && void 0 !== Wr ? Wr : null,
        setDraft: rr => {
          Vr((Wr => Wr && {
            from: Wr.from,
            pins: rr
          }))
        },
        start: () => {
          or && Vr({
            from: or.pins,
            pins: [...or.pins]
          })
        },
        finish: Sr
      }
    }

    function mg(rr) {
      let {
        scrollerRef: Wr
      } = rr;
      const or = (0, mr.useRef)(null),
        xr = (0, mr.useRef)(null);
      (0, mr.useEffect)((() => {
        const rr = Wr.current,
          mr = or.current,
          Vr = xr.current;
        if (!rr || !mr || !Vr) return;
        const Zr = () => {
          const Wr = rr.clientHeight / Math.max(1, rr.scrollHeight);
          mr.classList.toggle("BedwarsShopScrollbarIdle", rr.scrollHeight - rr.clientHeight <= 1);
          const or = Math.max(28, Math.round(mr.clientHeight * Math.min(1, Wr))),
            xr = Math.max(1, rr.scrollHeight - rr.clientHeight);
          Vr.style.height = `${or}px`, Vr.style.transform = `translateY(${Math.round((mr.clientHeight-or)*rr.scrollTop/xr)}px)`
        };
        Zr(), rr.addEventListener("scroll", Zr, {
          passive: !0
        });
        const dr = new ResizeObserver(Zr);
        return dr.observe(rr), rr.firstElementChild && dr.observe(rr.firstElementChild), () => {
          rr.removeEventListener("scroll", Zr), dr.disconnect()
        }
      }), [Wr]);
      return (0, Sr.jsx)("div", {
        ref: or,
        className: "BedwarsShopScrollbar",
        onPointerDown: rr => {
          const or = Wr.current,
            mr = xr.current;
          if (!or || !mr || rr.target !== rr.currentTarget) return;
          const Vr = rr.clientY < mr.getBoundingClientRect().top;
          or.scrollBy({
            top: (Vr ? -1 : 1) * or.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Sr.jsx)("div", {
          ref: xr,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: rr => {
            const mr = Wr.current,
              Vr = or.current,
              Zr = xr.current;
            if (!mr || !Vr || !Zr) return;
            rr.preventDefault(), rr.stopPropagation(), Zr.setPointerCapture(rr.pointerId);
            const dr = rr.clientY,
              Rr = mr.scrollTop,
              gr = (mr.scrollHeight - mr.clientHeight) / Math.max(1, Vr.clientHeight - Zr.offsetHeight),
              Xr = rr => {
                mr.scrollTop = Rr + (rr.clientY - dr) * gr
              },
              nr = () => {
                Zr.removeEventListener("pointermove", Xr), Zr.removeEventListener("pointerup", nr), Zr.removeEventListener("pointercancel", nr)
              };
            Zr.addEventListener("pointermove", Xr), Zr.addEventListener("pointerup", nr), Zr.addEventListener("pointercancel", nr)
          }
        })
      })
    }
    var xg = or(37464),
      Vg = or(37453),
      Zg = or(37459);

    function dg(rr) {
      let {
        currencyAmounts: Wr,
        fx: or,
        onFxEnd: mr
      } = rr;
      return (0, Sr.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Wr && Rg(Object.keys(Wr)).map((rr => {
          const xr = Wr[rr];
          return xr.hidden ? null : (0, Sr.jsx)(gg, {
            currency: rr,
            info: xr,
            fx: or.filter((Wr => Wr.currency === rr)),
            onFxEnd: mr
          }, rr)
        }))
      })
    }

    function Rg(rr) {
      const Wr = rr => {
        const Wr = Zg.c.indexOf(rr);
        return -1 === Wr ? Zg.c.length : Wr
      };
      return [...rr].sort(((rr, or) => Wr(rr) - Wr(or)))
    }

    function gg(rr) {
      var Wr;
      let {
        currency: or,
        info: xr,
        fx: Vr,
        onFxEnd: dr
      } = rr;
      const Rr = (0, mr.useRef)(null),
        gr = (0, mr.useRef)(null);
      (0, Vg.f)(or, gr);
      const Xr = (0, Vg.j)(or, xr.amount),
        nr = null === (Wr = Vr.findLast((rr => null === rr.amount))) || void 0 === Wr ? void 0 : Wr.id;
      return (0, mr.useEffect)((() => {
        var rr;
        void 0 !== nr && (null === (rr = Rr.current) || void 0 === rr || rr.animate([{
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
      }), [nr]), (0, Sr.jsxs)("span", {
        ref: Rr,
        className: Zr()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Xr
        }),
        title: or,
        children: [(0, Sr.jsx)(FR, {
          currency: xr,
          className: "BedwarsShopChipIcon",
          iconRef: gr
        }), (0, Sr.jsx)("b", {
          children: (0, xg.c)(Xr, 4)
        }), Vr.map((rr => (0, Sr.jsx)("i", {
          className: null === rr.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            dr(rr.id)
          },
          children: null !== rr.amount && `-${rr.amount}`
        }, rr.id)))]
      })
    }
    const Xg = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let ng = !1;

    function Sg() {
      return !ng
    }
    const Eg = ["upgrades", "luckyUpgrades"],
      Bg = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Ng(rr) {
      var Wr, or, xr;
      const {
        shopInfo: Vr,
        selectedCategoryKey: dr,
        selectCategory: gr,
        canAfford: Xr,
        currencyAmounts: Er,
        awaitingPurchase: Br,
        message: Nr,
        renderCategoryRows: Ur,
        manageLobby: zr
      } = rr, {
        t: Dr
      } = (0, Rr.v)(), {
        isTouchScreen: pr
      } = (0, wr.s)(["isTouchScreen"]), Kr = !0 === (null === (Wr = (0, JR.g)()) || void 0 === Wr ? void 0 : Wr.goldDot), Lr = (0, mr.useContext)(tR), lr = (0, Rm.i)(nr.g) ? IR.d : IR.e, Qr = (0, IR.r)(Vr, lr), Fr = Qr > lr.maxRows, ar = (0, mr.useRef)(null), Cr = (0, mr.useRef)(0), [Ar, fr] = (0, mr.useState)(null), [Or, kr] = (0, mr.useState)([]), [hr, cr] = (0, mr.useState)([]), br = og(Vr), Gr = br.draft, tr = (0, IR.g)(Vr), er = (0, mr.useRef)(null), Ir = tr.map((rr => {
        var Wr;
        let {
          categoryKey: or,
          tab: mr
        } = rr;
        return Dr(null === mr ? null !== (Wr = Vr[or].customTitle) && void 0 !== Wr ? Wr : or : `bedwarsShop:${mr}`)
      })), vr = function(rr, Wr) {
        const [or, xr] = (0, mr.useState)(""), [Vr, Zr] = (0, mr.useState)("measureIcons"), dr = (0, mr.useRef)(0);
        return (0, mr.useLayoutEffect)((() => {
          const Wr = rr.current,
            or = null === Wr || void 0 === Wr ? void 0 : Wr.querySelector(".BedwarsShopWallet");
          if (!Wr || !or) return;
          const mr = new ResizeObserver((() => {
            xr(`${Wr.offsetWidth}:${or.offsetWidth}`)
          }));
          return mr.observe(Wr), mr.observe(or), () => {
            mr.disconnect()
          }
        }), [rr]), (0, mr.useLayoutEffect)((() => {
          Zr("measureIcons")
        }), [or, Wr]), (0, mr.useLayoutEffect)((() => {
          const Wr = rr.current;
          Wr && 0 !== Wr.offsetWidth && ("measureIcons" === Vr ? (dr.current = Wr.offsetHeight, Zr("measureNames")) : "measureNames" === Vr && Zr(Wr.offsetHeight > dr.current || Wr.scrollWidth > Wr.clientWidth + 1 ? "icons" : "names"))
        }), [Vr, or, rr]), "names" === Vr || "measureNames" === Vr
      }(er, [...Ir, zr && "manageLobby", br.editable && "editQuickBuy", Gr && "editing"].join()), Mr = null === (or = tr.find((rr => rr.categoryKey === dr))) || void 0 === or ? void 0 : or.tab, Jr = null === Mr, qr = Vr[dr].items, Hr = (0, IR.i)(qr), ur = rr => Xr(rr, (0, hZ.b)(rr, null)), Tr = rr => rr.currency ? null === Er || void 0 === Er ? void 0 : Er[rr.currency] : void 0, Yr = (0, mr.useRef)({
        props: rr,
        items: qr,
        selectedTab: Mr
      });
      Yr.current = {
        props: rr,
        items: qr,
        selectedTab: Mr
      }, (0, mr.useEffect)((() => {
        var rr;
        null === (rr = ar.current) || void 0 === rr || rr.scrollTo({
          top: 0
        }), fr(null)
      }), [dr]), (0, eR.c)((rr => !pr && Bg.includes(rr.code) && !rr.ctrlKey && !rr.altKey && !rr.metaKey && !(0, GR.isTypingInInput)()), (rr => {
        var Wr, or;
        (rr.stopPropagation(), rr.repeat) || (null === (Wr = ar.current) || void 0 === Wr || null === (or = Wr.querySelector(`.BedwarsTile[data-key-code="${rr.code}"]`)) || void 0 === or || or.click())
      }));
      const sr = rr => {
          kr((Wr => [...Wr, rr]))
        },
        yr = {
          attempt: (rr, Wr, or) => {
            const {
              props: mr,
              items: xr,
              selectedTab: Vr
            } = Yr.current, Zr = xr[rr];
            if (!Zr) return !1;
            if (or && mr.awaitingPurchase) return !0;
            const dr = (0, hZ.b)(Zr, null),
              Rr = (0, IR.A)(Zr, mr.canAfford(Zr, dr));
            if ("buy" !== Rr) return Wr.animate([{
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
            }), "short" === Rr && Zr.currency && sr({
              id: Cr.current++,
              currency: Zr.currency,
              amount: null
            }), !1;
            mr.buy(rr, Zr), Wr.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Zr.currency && dr > 0 && sr({
              id: Cr.current++,
              currency: Zr.currency,
              amount: dr
            });
            const gr = Wr.querySelector(".BedwarsTileArtBox");
            if (gr && Vr && !Eg.includes(Vr)) {
              const rr = gr.getBoundingClientRect(),
                Wr = {
                  id: Cr.current++,
                  item: Zr,
                  left: rr.left,
                  top: rr.top,
                  size: rr.width,
                  drop: window.innerHeight - rr.top
                };
              cr((rr => [...rr, Wr]))
            }
            return !0
          },
          showTip: (rr, Wr) => {
            if (null === rr || null === Wr) return void fr(null);
            const or = Wr.getBoundingClientRect();
            fr({
              itemKey: rr,
              left: or.left + or.width / 2,
              top: or.top,
              bottom: or.bottom
            })
          }
        },
        ir = (rr, Wr, or) => {
          var mr;
          const xr = qr[Wr];
          return (0, Sr.jsx)(YR, {
            itemKey: Wr,
            keyCode: null !== (mr = Bg[or]) && void 0 !== mr ? mr : null,
            touch: pr,
            item: xr,
            state: (0, IR.A)(xr, ur(xr)),
            currency: Tr(xr),
            waiting: Br,
            actions: yr
          }, rr)
        },
        Pr = br.editable,
        jr = Pr && {
          editing: null !== Gr,
          disabled: br.saving,
          toggle: () => {
            null === Gr ? br.start() : br.finish(), gr(Pr.categoryKey)
          }
        },
        rW = Ar ? qr[Ar.itemKey] : void 0;
      ! function(rr, Wr) {
        const or = (0, mr.useRef)(rr);
        or.current = rr, (0, mr.useEffect)((() => {
          const rr = () => {
            ng = or.current, Wr(null)
          };
          return window.addEventListener("pointerdown", rr, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", rr, {
              capture: !0
            }), ng = !1
          }
        }), [Wr])
      }(void 0 !== rW, fr);
      const WW = {
        "--bwRows": Math.min(lr.maxRows, Qr),
        "--bwCols": lr.columns,
        "--bwRepeat": "250ms"
      };
      return (0, Sr.jsxs)("div", {
        className: Zr()("BedwarsShopHost", {
          BedwarsShopTouch: pr,
          BedwarsShopScrolls: Fr
        }),
        style: WW,
        children: [(0, Sr.jsxs)("div", {
          className: Zr()("BedwarsShop", {
            BedwarsShopEditing: Gr
          }),
          children: [(0, Sr.jsx)("div", {
            ref: Lr,
            className: "BedwarsShopClose"
          }), (0, Sr.jsxs)("header", {
            ref: er,
            className: "BedwarsShopHead",
            children: [(0, Sr.jsx)(Wg, {
              tabs: tr,
              labels: Ir,
              named: vr,
              selectedCategoryKey: dr,
              selectCategory: gr,
              quickBuyDot: Kr,
              disabled: rr => {
                let {
                  categoryKey: Wr,
                  tab: or
                } = rr;
                return null !== Gr && ! function(rr, Wr) {
                  return "quickBuy" === rr || Object.values(Wr).some((rr => {
                    var Wr;
                    return void 0 !== (null === (Wr = rr.bedwars) || void 0 === Wr ? void 0 : Wr.pin)
                  }))
                }(or, Vr[Wr].items)
              },
              editKey: jr,
              manageLobby: zr
            }), Gr && Pr && jr && (0, Sr.jsx)(qR, {
              count: Gr.length,
              max: Pr.maxPins,
              canReset: !MR(Gr, Pr.defaults),
              onReset: () => {
                br.setDraft([...Pr.defaults])
              },
              onDone: jr.toggle
            }), !Gr && (0, Sr.jsx)(dg, {
              currencyAmounts: Er,
              fx: Or,
              onFxEnd: rr => {
                kr((Wr => Wr.filter((Wr => Wr.id !== rr))))
              }
            })]
          }), (0, Sr.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, Sr.jsx)("div", {
              ref: ar,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                fr(null)
              },
              children: (0, Sr.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [Jr && (0, Sr.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Ur()
                }), Hr.length > 0 && (0, Sr.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Hr.length
                  },
                  children: Hr.map(((rr, Wr) => {
                    let {
                      stat: or,
                      itemKey: mr
                    } = rr;
                    return ir(or, mr, Wr)
                  }))
                }), Gr && Pr && !Jr && (0, Sr.jsx)(iR, {
                  shopInfo: Vr,
                  categoryKey: dr,
                  editable: Pr,
                  draft: Gr,
                  setDraft: br.setDraft,
                  touch: pr,
                  tileStateOf: rr => (0, IR.A)(rr, ur(rr)),
                  currencyOf: Tr,
                  keyCodes: Bg
                }, dr), !Gr && !Jr && (0, Sr.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, IR.x)(qr).map(((rr, Wr) => ir(rr, rr, Hr.length + Wr)))
                })]
              })
            }), (0, Sr.jsx)(mg, {
              scrollerRef: ar
            })]
          }), Nr]
        }), Ar && rW && (0, Sr.jsxs)("div", {
          className: Zr()("BedwarsShopTip", {
            BedwarsShopTipBelow: Ar.top < 120
          }),
          style: {
            "--bwTipX": `${Ar.left}px`,
            top: Ar.top < 120 ? Ar.bottom : Ar.top
          },
          children: [(0, Sr.jsx)("b", {
            children: (0, Sr.jsx)(vZ.d, {
              text: null !== (xr = rW.customTitle) && void 0 !== xr ? xr : Ar.itemKey
            })
          }), (0, Sr.jsx)(vZ.d, {
            text: rW.description
          })]
        }), hr.map((rr => (0, Sr.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: rr.left,
            top: rr.top,
            width: rr.size,
            height: rr.size,
            "--bwDrop": `${rr.drop}px`
          },
          onAnimationEnd: () => {
            cr((Wr => Wr.filter((Wr => Wr.id !== rr.id))))
          },
          children: rr.item.image && (0, Sr.jsx)(eZ, {
            item: rr.item
          })
        }, rr.id)))]
      })
    }

    function Ug(rr) {
      let {
        currency: Wr,
        info: or,
        smaller: xr,
        show: Vr
      } = rr;
      const dr = (0, mr.useRef)(null);
      (0, Vg.f)(Wr, dr, Vr);
      const Rr = (0, Vg.j)(Wr, or.amount);
      return (0, Sr.jsxs)("div", {
        className: Zr()("ShopCurrencyDiv", {
          SmallText: xr
        }),
        children: [(0, Sr.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Sr.jsx)("div", {
            ref: dr,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: or.iconColour
            },
            children: (0, Sr.jsx)(QR, {
              iconName: or.icon
            })
          }), "\xa0", (0, xg.c)(Rr, 6)]
        }), void 0 !== or.subtext && or.subtext.length > 0 && (0, Sr.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Sr.jsx)(vZ.d, {
            text: or.subtext
          })
        })]
      })
    }
    class zg {
      constructor(rr) {
        this.info = rr
      }
      static fromShopInfo(rr) {
        const Wr = {};
        for (const or in rr) {
          const mr = !0 === rr[or].redDot && !0 !== rr[or].forceRemoveRedDot;
          Wr[or] = {
            redDot: mr,
            items: {}
          };
          for (const xr in rr[or].items) {
            const mr = rr[or].items[xr],
              Vr = !0 === mr.redDot && !0 !== mr.forceRemoveRedDot;
            Wr[or].items[xr] = {
              redDot: Vr
            }
          }
        }
        return new zg(Wr)
      }
      anyCategoryHasRedDots() {
        for (const rr in this.info)
          if (this.categoryHasRedDot(rr)) return !0;
        return !1
      }
      doesCategoryExist(rr) {
        return !(0, xm.E)(this.info[rr])
      }
      categoryHasRedDot(rr) {
        return !0 === this.info[rr].redDot
      }
      updateCategoryRedDot(rr, Wr) {
        this.info[rr].redDot = Wr
      }
      doesItemExist(rr, Wr) {
        return this.doesCategoryExist(rr) && !(0, xm.E)(this.info[rr].items[Wr])
      }
      itemHasRedDot(rr, Wr) {
        return !0 === this.info[rr].items[Wr].redDot
      }
      updateItemRedDot(rr, Wr, or) {
        this.info[rr].items[Wr].redDot = or
      }
      shallowCopy() {
        return new zg(this.info)
      }
    }

    function Dg(rr, Wr) {
      return `${rr}\x1f${Wr}`
    }

    function pg(rr, Wr, or) {
      const mr = zg.fromShopInfo(rr);
      for (const dr in rr) {
        var xr;
        if (or.doesCategoryExist(dr)) {
          (null === (xr = Wr[dr]) || void 0 === xr ? void 0 : xr.redDot) === rr[dr].redDot && mr.updateCategoryRedDot(dr, or.categoryHasRedDot(dr));
          for (const xr in rr[dr].items) {
            var Vr, Zr;
            or.doesItemExist(dr, xr) && ((null === (Vr = Wr[dr]) || void 0 === Vr || null === (Zr = Vr.items[xr]) || void 0 === Zr ? void 0 : Zr.redDot) === rr[dr].items[xr].redDot && mr.updateItemRedDot(dr, xr, or.itemHasRedDot(dr, xr)))
          }
        }
      }
      return mr
    }

    function Kg(rr, Wr, or, mr, xr) {
      if (null !== Wr && !mr) return Wr;
      if (null === or || !rr[or] || xr && !mr) {
        const Wr = (0, IR.m)(rr);
        return Wr.length > 0 ? Wr[0] : null
      }
      return or
    }

    function Lg(rr, Wr, or) {
      if ((0, xm.E)(rr) || 0 === Object.keys(rr).length) return {
        shopInfo: {},
        redDotInfo: zg.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: mr,
        autoSelectCategory: xr
      } = function(rr) {
        const Wr = cr.siteUsedData[cr.siteUsed].adConfig.showRewardedAds,
          or = {};
        let mr = null;
        for (const xr in rr) {
          const Vr = rr[xr],
            Zr = {};
          let dr = !1;
          for (const rr in Vr.items) {
            const or = Vr.items[rr];
            (0, hZ.e)(or, Wr) && (Zr[rr] = or, dr = !0)
          }
          dr && (or[xr] = {
            ...Vr,
            items: Zr
          }, !0 === Vr.autoSelectCategory && (mr = xr))
        }
        return {
          shopInfo: or,
          autoSelectCategory: mr
        }
      }(rr);
      return {
        shopInfo: mr,
        redDotInfo: pg(mr, Wr.shopInfo, Wr.redDotInfo),
        selectedCategoryKey: Kg(mr, xr, Wr.selectedCategoryKey, or, (0, IR.q)(mr) && !(0, IR.q)(Wr.shopInfo))
      }
    }

    function lg(rr, Wr, or, mr, xr) {
      const Vr = {},
        Zr = (rr, Wr, Zr, dr) => {
          var Rr, gr;
          const Xr = Dg(rr, Wr),
            nr = null !== (Rr = or[Xr]) && void 0 !== Rr ? Rr : or[Wr];
          if (null !== (gr = dr.userInput) && void 0 !== gr && gr.type) switch (dr.userInput.type) {
            case "dropdown": {
              var Sr;
              const rr = !nr || !dr.userInput.dropdownOptions.some((rr => (0, hZ.c)(rr) === nr)),
                Wr = dr.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Zr || void 0 === Zr || null === (Sr = Zr.userInput) || void 0 === Sr ? void 0 : Sr.type) || JSON.stringify(Zr.userInput.dropdownOptions) !== JSON.stringify(dr.userInput.dropdownOptions)),
                or = dr.userInput,
                mr = !(0, xm.E)(or.initialValue) && or.dropdownOptions.some((rr => (0, hZ.c)(rr) === or.initialValue));
              var Er;
              if (rr || Wr)
                if (mr) Vr[Xr] = null !== (Er = dr.userInput.initialValue) && void 0 !== Er ? Er : null;
                else dr.userInput.dropdownOptions.length > 0 ? Vr[Xr] = (0, hZ.c)(dr.userInput.dropdownOptions[0]) : Vr[Xr] = null;
              else Vr[Xr] = nr;
              return
            }
            case "text":
            case "number":
              var Br, Nr, Ur;
              if ((null === Zr || void 0 === Zr ? void 0 : Zr.userInput) !== dr.userInput) Vr[Xr] = null !== (Br = null !== (Nr = dr.userInput.initialValue) && void 0 !== Nr ? Nr : nr) && void 0 !== Br ? Br : "";
              else Vr[Xr] = null !== (Ur = null !== nr && void 0 !== nr ? nr : dr.userInput.initialValue) && void 0 !== Ur ? Ur : "";
              return;
            case "color":
              var zr, Dr, pr;
              if ((null === Zr || void 0 === Zr ? void 0 : Zr.userInput) !== dr.userInput) Vr[Xr] = null !== (zr = null !== (Dr = dr.userInput.initialValue) && void 0 !== Dr ? Dr : nr) && void 0 !== zr ? zr : "#000000";
              else Vr[Xr] = null !== (pr = null !== nr && void 0 !== nr ? nr : dr.userInput.initialValue) && void 0 !== pr ? pr : "#000000";
              return;
            case "player": {
              const rr = (0, hZ.d)(mr, xr, dr.userInput);
              return void(nr && rr.includes(nr) ? Vr[Xr] = nr : Vr[Xr] = rr.length > 0 ? rr[0] : null)
            }
          }
        };
      for (const Rr in rr)
        for (const or in rr[Rr].items) {
          var dr;
          const mr = rr[Rr].items[or];
          Zr(Rr, or, null === (dr = Wr[Rr]) || void 0 === dr ? void 0 : dr.items[or], mr)
        }
      return Vr
    }
    const Qg = (0, mr.memo)((function(rr) {
      let {
        show: Wr
      } = rr;
      const or = (0, Fo.h)("players", Ag),
        xr = (0, Fo.h)("players", fg),
        Vr = (0, uZ.e)(),
        [dr, Rr] = (0, mr.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: zg.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        nr = (0, mr.useRef)(""),
        Er = (0, mr.useRef)(null),
        Nr = (0, mr.useRef)(0),
        Ur = (0, mr.useRef)(void 0),
        zr = (0, mr.useRef)(null),
        Dr = (0, mr.useRef)(dr),
        pr = (0, mr.useRef)(null),
        Lr = (0, mr.useRef)(!1),
        lr = dr.redDotInfo.anyCategoryHasRedDots(),
        [Fr, ar] = (0, mr.useState)(null),
        Cr = (0, mr.useRef)(!1);
      let Ar = !1,
        fr = 0,
        Or = 0;
      if (dr.currencyAmounts) {
        for (const rr in dr.currencyAmounts) {
          var kr;
          const Wr = dr.currencyAmounts[rr];
          Wr.hidden || (fr++, (null === (kr = Wr.subtext) || void 0 === kr ? void 0 : kr.length) > 0 && Or++)
        }
        Ar = fr + Or > 4
      }(0, mr.useEffect)((() => {
        Vm.l.Un("showShopIconRedDot", lr, !0)
      }), [lr]), (0, mr.useEffect)((() => {
        Qr.gameBridge.send("setShopOpen", Wr), Wr || (clearTimeout(Ur.current), Rr((rr => rr.awaitingPurchase ? {
          ...rr,
          awaitingPurchase: !1
        } : rr)))
      }), [Wr]), (0, mr.useEffect)((() => () => {
        Qr.gameBridge.send("setShopOpen", !1), clearTimeout(Ur.current)
      }), []), (0, mr.useEffect)((() => {
        var rr;
        Dr.current = dr, (0, JR.d)((null !== (rr = pr.current) && void 0 !== rr ? rr : dr).shopInfo, dr.currencyAmounts)
      }), [dr]), (0, mr.useEffect)((() => {
        if (null === Fr) return;
        return (0, qZ.e)("pointerdown", (rr => {
          const Wr = rr.target;
          null !== Wr && void 0 !== Wr && Wr.closest(".ShopItem") || ar(null)
        }))
      }), [Fr]);
      const hr = rr => {
          Rr((Wr => ({
            ...Wr,
            ...rr
          })))
        },
        cr = rr => {
          var Wr;
          clearTimeout(null === (Wr = dr.onBoughtInfo) || void 0 === Wr ? void 0 : Wr.timeout);
          const or = setTimeout((() => {
            hr({
              onBoughtInfo: null
            })
          }), YZ.e);
          nr.current = rr, hr({
            onBoughtInfo: {
              text: rr,
              timeout: or,
              categoryKey: Er.current
            }
          })
        },
        br = rr => {
          const Wr = Lg(rr, dr, !0);
          return (0 === Object.keys(Wr.shopInfo).length || Lr.current && !(0, IR.q)(Wr.shopInfo)) && wr.d.set({
            openEverythingMenuName: null
          }), {
            ...Wr,
            userInputsPerItem: lg(Wr.shopInfo, dr.shopInfo, dr.userInputsPerItem, or, xr)
          }
        },
        Gr = () => {
          var rr;
          return null !== (rr = pr.current) && void 0 !== rr ? rr : dr
        },
        tr = rr => {
          const Wr = Gr(),
            or = Lg(rr, Wr, !1);
          pr.current = or, (0, JR.d)(or.shopInfo, Dr.current.currencyAmounts);
          const mr = or.redDotInfo.anyCategoryHasRedDots();
          mr !== Wr.redDotInfo.anyCategoryHasRedDots() && Vm.l.Un("showShopIconRedDot", mr, !0)
        },
        er = () => {
          const rr = pr.current;
          null !== rr && (pr.current = null, Rr((Wr => {
            const mr = lg(rr.shopInfo, Wr.shopInfo, Wr.userInputsPerItem, or, xr);
            return {
              ...Wr,
              ...rr,
              userInputsPerItem: mr
            }
          })))
        },
        Ir = (rr, Wr, or) => {
          const mr = dr.selectedCategoryKey,
            xr = Dg(mr, rr),
            Vr = null !== or && void 0 !== or ? or : dr.userInputsPerItem[xr],
            Zr = {
              categoryKey: mr,
              itemKey: rr,
              userInput: Vr
            };
          if (Er.current = mr, Wr.isRewardedAd) {
            if (Date.now() - Nr.current < 5e3) return;
            (0, mo.eb)((() => {
              var or, mr, Vr;
              console.log("bought rewarded ad");
              const dr = pr.current,
                Rr = (null !== dr && void 0 !== dr ? dr : Dr.current).shopInfo,
                gr = Zr.categoryKey ? null === (or = Rr[Zr.categoryKey]) || void 0 === or ? void 0 : or.items[rr] : null;
              if (!gr || !gr.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (mr = Wr.userInput) || void 0 === mr ? void 0 : mr.type) === (null === gr || void 0 === gr || null === (Vr = gr.userInput) || void 0 === Vr ? void 0 : Vr.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Xr,
                userInputsPerItem: nr
              } = Dr.current, Sr = Jr.current;
              Zr.userInput = (null === dr ? nr : lg(dr.shopInfo, Xr, nr, Sr.playerIds, Sr.localPlayerId))[xr], Qr.gameBridge.send("buyShopItem", Zr), Wr.onBoughtMessage && cr(Wr.onBoughtMessage)
            })), Nr.current = Date.now()
          } else {
            Qr.gameBridge.send("buyShopItem", Zr), hr({
              awaitingPurchase: !0
            }), clearTimeout(Ur.current), Ur.current = setTimeout((() => {
              zr.current = null, hr({
                awaitingPurchase: !1
              })
            }), 1e3);
            const rr = (0, hZ.b)(Wr, Vr);
            if (zr.current = null, !isNaN(rr) && (0, YZ.i)(dr.currencyAmounts, Wr.currency)) {
              0 !== rr && (zr.current = {
                currency: Wr.currency,
                amountBefore: dr.currencyAmounts[Wr.currency].amount
              });
              const or = {
                ...dr.currencyAmounts
              };
              or[Wr.currency].amount -= rr, hr({
                currencyAmounts: or
              })
            }
            Wr.onBoughtMessage && cr(Wr.onBoughtMessage)
          }
        },
        vr = (rr, Wr) => {
          if (null === Wr || !rr.shopInfo[Wr]) return rr;
          let or = rr.redDotInfo;
          return or.categoryHasRedDot(Wr) && (or.updateCategoryRedDot(Wr, !1), or = or.shallowCopy()), {
            ...rr,
            selectedCategoryKey: Wr,
            redDotInfo: or
          }
        },
        Mr = rr => {
          er(), Rr((Wr => vr(Wr, rr)))
        };
      (0, ho.e)(HZ.k, (() => {
        er(), Rr((rr => {
          const Wr = (0, HZ.m)((0, IR.m)(rr.shopInfo), rr.selectedCategoryKey, (Wr => (0, HZ.h)(rr.shopInfo[Wr].items)));
          return Wr === rr.selectedCategoryKey ? rr : vr(rr, Wr)
        }))
      })), (0, ho.e)("showShopFromServer", (rr => {
        let {
          toggle: or,
          vr: mr
        } = rr;
        const xr = 0 !== Object.keys(Gr().shopInfo).length;
        mr && Mr(mr), !xr || or && Wr ? wr.d.set({
          openEverythingMenuName: null
        }) : wr.d.set({
          openEverythingMenuName: xo.o.SHOP
        })
      })), (0, ho.e)(YZ.m, (rr => {
        Mr(rr), wr.d.set({
          openEverythingMenuName: xo.o.SHOP
        })
      })), (0, ho.e)("closeShopOnDamaged", (() => {
        Wr && wr.d.set({
          openEverythingMenuName: null
        })
      })), (0, ho.e)("overShopInfo", (rr => {
        cr(rr)
      })), (0, Kr.k)("currencyAmounts", (rr => {
        var Wr;
        const or = zr.current;
        or && (null === rr || void 0 === rr || null === (Wr = rr[or.currency]) || void 0 === Wr ? void 0 : Wr.amount) === or.amountBefore ? hr({
          currencyAmounts: rr
        }) : (zr.current = null, hr({
          currencyAmounts: rr,
          awaitingPurchase: !1
        }))
      })), (0, Kr.k)("shopInfo", (rr => {
        Wr ? hr({
          ...br(rr),
          awaitingPurchase: !1
        }) : tr(rr)
      })), (0, mr.useLayoutEffect)((() => {
        Wr && (Lr.current = (0, IR.q)(Gr().shopInfo), er())
      }), [Wr]);
      const Jr = (0, mr.useRef)({
        playerIds: or,
        localPlayerId: xr
      });
      (0, mr.useEffect)((() => {
        Jr.current.playerIds === or && Jr.current.localPlayerId === xr || (Jr.current = {
          playerIds: or,
          localPlayerId: xr
        }, Wr ? Rr((rr => {
          const Wr = br(rr.shopInfo);
          return {
            ...rr,
            ...Wr
          }
        })) : tr(Gr().shopInfo))
      }), [or, xr]);
      const qr = dr.selectedCategoryKey,
        Hr = (0, Pd.d)(),
        ur = (rr, Wr) => (0, YZ.h)(dr.currencyAmounts, rr, Wr),
        Yr = (rr, Wr) => {
          var or, mr, xr;
          const Vr = Dg(qr, rr),
            Rr = dr.shopInfo[qr].items[rr],
            nr = Hr ? Rr : function(rr) {
              var Wr, or, mr, xr, Vr;
              const Zr = rr.ifHyperRankUnsold;
              if (!Zr) return rr;
              return {
                ...rr,
                canBuy: null !== (Wr = Zr.canBuy) && void 0 !== Wr ? Wr : rr.canBuy,
                buyButtonText: null !== (or = Zr.buyButtonText) && void 0 !== or ? or : rr.buyButtonText,
                customTitle: null !== (mr = Zr.customTitle) && void 0 !== mr ? mr : rr.customTitle,
                description: null !== (xr = Zr.description) && void 0 !== xr ? xr : rr.description,
                hidden: null !== (Vr = Zr.hidden) && void 0 !== Vr ? Vr : rr.hidden
              }
            }(Rr);
          if (nr.hidden) return null;
          const Er = dr.userInputsPerItem[Vr],
            Br = (0, hZ.b)(nr, Er),
            Nr = ur(nr, Br),
            Ur = nr.enchant,
            zr = Ur ? (0, Tr.Bb)(null !== (or = nr.customTitle) && void 0 !== or ? or : rr, {
              colour: Tr.tb[Ur.tier]
            }) : null !== (mr = nr.customTitle) && void 0 !== mr ? mr : rr,
            Dr = Wr => {
              const or = null !== Wr && void 0 !== Wr ? Wr : Er,
                mr = void 0 !== Wr ? (0, hZ.b)(nr, Wr) : Br;
              ur(nr, mr) && null !== or && Ir(rr, nr, Wr);
              let xr = dr.redDotInfo;
              xr.itemHasRedDot(qr, rr) && (xr.updateItemRedDot(qr, rr, !1), xr = xr.shallowCopy()), hr({
                redDotInfo: xr
              })
            };
          return nr.hyperRankOffer && !nr.userInput ? (0, Sr.jsx)(MZ.d, {
            title: zr,
            buttonText: nr.buyButtonText,
            onClick: () => {
              Dr()
            }
          }, Vr) : (0, Sr.jsxs)("div", {
            className: Zr()("ShopItem", {
              ShopItemNoInput: !nr.userInput,
              ShopItemNoInputCanBuy: !nr.userInput && Nr,
              ShopItemNoInputSelected: nr.isSelected,
              ShopItemEnchant: !!Ur
            }),
            "data-pad-focusable": !nr.userInput || void 0,
            "data-pad-unavailable": !nr.userInput && !Nr || void 0,
            "data-pad-repeat": null !== (xr = (0, HZ.c)(nr)) && void 0 !== xr ? xr : void 0,
            "data-pad-repeat-wait": dr.awaitingPurchase || void 0,
            onClick: () => {
              if (Ur && Cr.current) {
                if (Fr !== Vr) return void ar(Vr);
                ar(null)
              }
              nr.userInput || Dr()
            },
            onPointerDown: rr => {
              Ur && (Cr.current = (0, bZ.s)(rr))
            },
            onPointerEnter: rr => {
              Ur && !(0, bZ.s)(rr) && ar(Vr)
            },
            onPointerLeave: rr => {
              Ur && !(0, bZ.s)(rr) && ar((rr => rr === Vr ? null : rr))
            },
            style: {
              zIndex: Object.keys(dr.shopInfo[qr].items).length - Wr
            },
            children: [dr.redDotInfo.itemHasRedDot(qr, rr) && (0, Sr.jsx)(gr.b, {
              top: "-6px",
              right: "-6px"
            }), nr.badge && (0, Sr.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Sr.jsx)("div", {
                className: Zr()("ShopBadgeMain", nr.badge.type),
                children: (0, Sr.jsx)(vZ.d, {
                  text: nr.badge.text
                })
              })
            }), (0, Sr.jsx)("div", {
              className: "ShopItemLeft",
              children: nr.image && (0, Sr.jsx)(eZ, {
                item: nr,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Sr.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Sr.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Sr.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Sr.jsx)(vZ.d, {
                    text: zr
                  })
                }), (0, Sr.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Sr.jsx)(vZ.d, {
                    text: nr.description
                  })
                })]
              }), nr.userInput && (0, Sr.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: rr => {
                  rr.stopPropagation()
                },
                children: [(0, Sr.jsx)(ag, {
                  item: nr,
                  currInput: Er,
                  updateInput: Wr => {
                    ((rr, Wr, or) => {
                      const mr = Dg(rr, Wr),
                        xr = {
                          ...dr.userInputsPerItem
                        };
                      xr[mr] = or, hr({
                        userInputsPerItem: xr
                      })
                    })(qr, rr, Wr)
                  },
                  onSubmit: rr => {
                    Dr(rr)
                  }
                }), ("dropdown" !== nr.userInput.type || !nr.userInput.autoSubmit) && (0, Sr.jsx)(Xr.e, {
                  className: "ItemCostButton",
                  disabled: !Nr && null !== Er,
                  onClick: () => {
                    Dr()
                  },
                  children: (0, Sr.jsx)(Fg, {
                    item: nr,
                    cost: Br,
                    currencyAmounts: dr.currencyAmounts
                  })
                })]
              })]
            }), !nr.userInput && (0, Sr.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Sr.jsx)(Fg, {
                item: nr,
                cost: Br,
                currencyAmounts: dr.currencyAmounts
              })
            }), Ur && Fr === Vr && (0, Sr.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Sr.jsx)(vZ.d, {
                text: zr
              }), (0, Sr.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Sr.jsx)(vZ.d, {
                  text: (0, cZ.c)("", Ur.enchantments, Ur.enchantmentData)
                })
              })]
            })]
          }, Vr)
        },
        sr = function(rr) {
          for (const Wr in rr)
            if (rr[Wr].smp) return !0;
          return !1
        }(dr.shopInfo),
        yr = nd(dr.shopInfo, qr),
        ir = function(rr, Wr) {
          var or;
          return !!Wr && !(null === (or = rr[Wr]) || void 0 === or || !or.loadout)
        }(dr.shopInfo, qr),
        Pr = () => {
          (0, TZ.g)({
            page: (0, TZ.e)(),
            source: "shop"
          })
        },
        jr = (0, IR.q)(dr.shopInfo),
        rW = jr && Wr,
        WW = () => {
          var rr, or;
          return (0, Sr.jsxs)(Sr.Fragment, {
            children: [(null === (rr = dr.shopInfo[qr]) || void 0 === rr ? void 0 : rr.description) && (0, Sr.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, Sr.jsx)(vZ.d, {
                text: dr.shopInfo[qr].description
              })
            }), Wr && (0, Sr.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, YZ.n)(null === (or = dr.shopInfo[qr]) || void 0 === or ? void 0 : or.items).map(((rr, Wr) => Yr(rr, Wr)))
            })]
          })
        },
        oW = (0, Sr.jsx)("div", {
          className: Zr()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== dr.onBoughtInfo
          }),
          children: (0, Sr.jsx)(vZ.d, {
            text: nr.current
          })
        });
      return (0, Sr.jsxs)(OZ.c, {
        className: Zr()("Menu ShopBody", {
          ShopBodyBedwars: rW
        }),
        show: Wr,
        children: [rW && dr.shopInfo[qr] && (0, Sr.jsx)(Ng, {
          shopInfo: dr.shopInfo,
          selectedCategoryKey: qr,
          selectCategory: Mr,
          buy: Ir,
          canAfford: ur,
          currencyAmounts: dr.currencyAmounts,
          awaitingPurchase: dr.awaitingPurchase,
          message: oW,
          renderCategoryRows: WW,
          manageLobby: Vr ? Pr : null
        }), 0 !== Object.keys(dr.shopInfo).length && !jr && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Sr.jsx)(Br, {
              items: NR(dr.shopInfo).map((rr => {
                var Wr;
                return rr === SR ? {
                  id: rr,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: rr,
                  title: null !== (Wr = dr.shopInfo[rr].customTitle) && void 0 !== Wr ? Wr : rr,
                  redDot: dr.redDotInfo.categoryHasRedDot(rr)
                }
              })),
              link: Vr ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: Pr
              } : void 0,
              selectedItemId: ir ? SR : qr,
              onClick: rr => {
                rr !== SR ? Mr(rr) : ir || Mr(ER(dr.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, HZ.g)(qr)
            }), (0, Sr.jsx)("div", {
              className: "MenuSideBarFooter",
              children: dr.currencyAmounts && Object.keys(dr.currencyAmounts).map((rr => {
                const or = dr.currencyAmounts[rr];
                return or.hidden ? null : (0, Sr.jsx)(Ug, {
                  currency: rr,
                  info: or,
                  smaller: Ar,
                  show: Wr
                }, rr)
              }))
            })]
          }), (0, Sr.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [sr && (0, Sr.jsx)(gR, {
              show: Wr,
              shopInfo: dr.shopInfo,
              selectedCategoryKey: qr,
              buy: (rr, Wr, or) => {
                Ir(rr, Wr, or)
              },
              canAfford: ur,
              message: dr.onBoughtInfo
            }), ir && Wr && (0, Sr.jsxs)(Sr.Fragment, {
              children: [oW, (0, Sr.jsx)(wR, {
                shopInfo: dr.shopInfo,
                selectedCategoryKey: qr,
                selectCategory: Mr,
                buy: Ir,
                canAfford: ur,
                currencyAmounts: dr.currencyAmounts
              })]
            }), null === yr && !ir && (0, Sr.jsxs)(Sr.Fragment, {
              children: [oW, (0, Sr.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Sr.jsx)("div", {
                  className: "ShopItemsInner",
                  children: WW()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Fg(rr) {
      let {
        item: Wr,
        cost: or,
        currencyAmounts: mr
      } = rr;
      const xr = !isNaN(or) && 0 !== or && (0, YZ.i)(mr, Wr.currency);
      let Vr = null;
      return Wr.buyButtonText ? Vr = Wr.buyButtonText : xr ? (Vr = or, Wr.sell && (Vr = -1 * or), Vr = Vr.toString()) : 0 === or ? Vr = "Free" : Wr.isRewardedAd && (Vr = "Watch ad"), (0, xm.E)(Vr) || " " === Vr ? null : (0, Sr.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [xr && (0, Sr.jsx)("div", {
          style: {
            color: mr[Wr.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Sr.jsx)(QR, {
            iconName: mr[Wr.currency].icon
          })
        }), (0, Sr.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Sr.jsx)(vZ.d, {
            text: Vr
          })
        })]
      })
    }

    function ag(rr) {
      let {
        item: Wr,
        currInput: or,
        updateInput: xr,
        onSubmit: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Rr.v)(), dr = (0, mr.useRef)(null);
      if ((0, mr.useEffect)((() => {
          const rr = dr.current;
          rr && rr.value !== or && document.activeElement !== rr && (rr.value = null !== or && void 0 !== or ? or : "")
        }), [or]), !Wr.userInput) return null;
      let gr = Wr.userInput;
      if (lr.featureFlags.sanitizeShopInput && "text" === Wr.userInput.type && (gr = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === gr.type || "number" === gr.type) {
        var Xr, nr;
        console.assert(void 0 !== or, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Wr)}`);
        const rr = "text" === gr.type && gr.wordCharsOnly;
        return (0, Sr.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Sr.jsx)(Cr.e, {
            className: "ShopItemUserInputText",
            placeholderText: Zr(gr.placeholderText),
            defaultValue: or,
            domRef: dr,
            onValueChange: (Wr, or) => {
              !0 === rr && (Wr = (0, nV.S)(Wr)), dr.current.value = Wr, xr(Wr)
            },
            onEnter: Vr,
            type: gr.type
          }, (null !== (Xr = gr.initialValue) && void 0 !== Xr ? Xr : "") + (null !== (nr = gr.placeholderText) && void 0 !== nr ? nr : ""))
        })
      }
      if ("dropdown" === gr.type) {
        console.assert(void 0 !== or, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Wr)}`);
        const rr = gr.autoSubmit;
        return (0, Sr.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Sr.jsx)(Lo.e, {
            revealOnOpen: !0,
            options: gr.dropdownOptions.map((rr => (0, hZ.c)(rr))),
            value: or,
            onChange: Wr => {
              let {
                value: or
              } = Wr;
              xr(or), rr && Vr(or)
            }
          })
        })
      }
      return "player" === gr.type ? (0, Sr.jsx)(Cg, {
        userInput: gr,
        currInput: or,
        updateInput: xr
      }) : "color" === gr.type ? (0, Sr.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Sr.jsx)("input", {
          type: "color",
          value: or,
          onChange: rr => {
            xr(rr.target.value)
          }
        })
      }) : null
    }

    function Cg(rr) {
      let {
        userInput: Wr,
        currInput: or,
        updateInput: mr
      } = rr;
      const xr = (0, Fo.j)("players"),
        Vr = (0, Fo.j)("hiddenPlayerNames"),
        Zr = (0, hZ.d)(xr.ids, xr.localId, Wr);
      return (0, Sr.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Sr.jsx)(Lo.e, {
          revealOnOpen: !0,
          options: Zr.map((rr => {
            const {
              name: Wr
            } = xr.byId[rr];
            return {
              value: rr,
              label: null === Wr ? "" : (0, JZ.e)(Wr, Vr)
            }
          })),
          value: or,
          onChange: rr => {
            let {
              value: Wr
            } = rr;
            mr(Wr)
          }
        })
      })
    }

    function Ag(rr) {
      let {
        ids: Wr
      } = rr;
      return Wr
    }

    function fg(rr) {
      let {
        localId: Wr
      } = rr;
      return Wr
    }
    var wg = or(1920);
    const Og = (0, or(1686).g)((rr => rr.PadLobbyShortcuts)),
      kg = (0, mr.lazy)((() => Promise.resolve().then((() => or(6467))).then((rr => rr.inGameUiLoaded().then((() => ({
        default: rr.Lobbyleaderboard
      }))))))),
      hg = (0, mr.lazy)((() => Promise.all([or.e(291), or.e(317)]).then((() => or(42463))).then((rr => ({
        default: rr.LobbyManageView
      })))));

    function cg(rr) {
      let {
        show: Wr
      } = rr;
      return Wr ? (0, Sr.jsx)(bg, {}) : null
    }

    function bg() {
      const rr = (0, uZ.e)();
      return (0, Sr.jsxs)(Sr.Fragment, {
        children: [(0, Sr.jsx)(Og, {}), (0, Sr.jsxs)(mr.Suspense, {
          fallback: (0, Sr.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, Sr.jsx)(Ar.d, {})
          }),
          children: [rr && (0, Sr.jsx)(hg, {
            leaderboard: (0, Sr.jsx)(kg, {})
          }), !rr && (0, Sr.jsx)(kg, {})]
        })]
      })
    }
    or(4321);
    var Gg = or(1854),
      tg = or(3863),
      eg = or(4355),
      Ig = or(1737),
      vg = or(4447),
      Mg = or(4358),
      Jg = or(4627),
      qg = or(2977),
      Hg = or(4767),
      ug = or(2968),
      Tg = or(6475),
      Yg = or(881),
      sg = or(2755);
    const yg = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var ig = or(2873),
      Pg = or(4755),
      jg = or(4779),
      rX = or(4730),
      WX = or(1862),
      oX = or(5911),
      mX = or(5435),
      xX = or(5102);

    function VX(rr) {
      let {
        wearer: Wr
      } = rr;
      return (0, Sr.jsx)(xX.d, {
        className: "HyperRankShowcase",
        wearer: Wr,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var ZX = or(4706),
      dX = or(2902);
    const RX = or.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function gX() {
      (0, dX.h)(RX, {
        lowPriority: !1
      })
    }

    function XX() {
      const {
        t: rr
      } = (0, Rr.v)(), [Wr, or] = (0, mr.useState)("starting"), xr = (0, mr.useRef)(null), Vr = (0, Go.d)(), Zr = (0, mr.useRef)(null), gr = (0, mr.useCallback)((() => {
        const rr = xr.current;
        null !== rr.error && rr.load();
        const Wr = rr.play();
        Zr.current = Wr, Wr.catch((rr => {
          (0, oX.e)("Failed to play Super Rank video", rr), Vr.current && Zr.current === Wr && or("failed")
        }))
      }), [Vr]);
      return (0, mr.useEffect)((() => {
        const rr = xr.current;
        let Wr;

        function or() {
          clearTimeout(Wr), Wr = setTimeout(gr, 3e3)
        }
        return gr(), rr.addEventListener("ended", or), () => {
          clearTimeout(Wr), rr.removeEventListener("ended", or)
        }
      }), [gr]), (0, Sr.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Sr.jsx)("video", {
          ref: xr,
          src: `${oo.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: RX,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Wr,
          onPlaying: () => {
            or("playing")
          },
          onError: () => {
            or("failed")
          }
        }), ("failed" === Wr || "loading" === Wr) && (0, Sr.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Sr.jsx)(Xr.e, {
            ariaLabel: rr("general:play"),
            loading: "loading" === Wr,
            onClick: () => {
              or("loading"), gr()
            },
            touchPressOn: "pointerup",
            children: (0, Sr.jsx)(dr.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function nX(rr) {
      let {
        tierId: Wr,
        wearer: or,
        onBack: mr,
        cta: xr,
        recipient: Vr,
        afterCta: dr
      } = rr;
      const {
        t: gr
      } = (0, Rr.v)(), nr = "hyper" === (0, sr.q)(Wr).look;
      return (0, Sr.jsxs)("div", {
        className: Zr()("StoreSuperRankDetail", {
          StoreHyperRankDetail: nr
        }),
        children: [(0, Sr.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Sr.jsx)(Xr.b, {
            className: "StoreDetailBackButton",
            onClick: mr,
            padBack: !0,
            showPress: !0,
            children: gr("general:back")
          }), (0, Sr.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Sr.jsx)(sr.i, {
              tierId: Wr
            })
          }), Vr]
        }), (0, Sr.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [nr && (0, Sr.jsx)(VX, {
            wearer: or
          }), !nr && (0, Sr.jsx)(XX, {}), (0, Sr.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [nr && (0, Sr.jsx)(ZX.e, {}), !nr && (0, Sr.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Sr.jsx)(mX.e, {
                tierId: Wr
              })
            }), (0, Sr.jsxs)("div", {
              className: "StoreTileActions",
              children: [xr, dr]
            })]
          })]
        })]
      })
    }
    const SX = (0, mr.createContext)(!1);

    function EX() {
      const {
        t: rr
      } = (0, Rr.v)();
      return (0, Sr.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Sr.jsxs)("li", {
          children: [(0, Sr.jsx)(dr.e, {
            name: "check"
          }), (0, Sr.jsx)(rX.g, {
            text: rr("store:colourfulNames")
          })]
        }), (0, Sr.jsxs)("li", {
          children: [(0, Sr.jsx)(dr.e, {
            name: "check"
          }), rr("store:perkCapes")]
        }), (0, Sr.jsxs)("li", {
          children: [(0, Sr.jsx)(dr.e, {
            name: "check"
          }), rr("store:perkNoAdverts")]
        }), (0, Sr.jsxs)("li", {
          children: [(0, Sr.jsx)(dr.e, {
            name: "check"
          }), rr("store:perkFriends", {
            count: (0, Pr.b)(["super"])
          })]
        })]
      })
    }

    function BX(rr, Wr) {
      return 1 === Wr ? rr("store:oneDayLeft") : rr("store:daysLeft", {
        days: Wr
      })
    }

    function NX(rr) {
      let {
        daysLeft: Wr,
        totalDays: or,
        urgent: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = or > 0 ? Math.min(1, Math.max(.03, Wr / or)) : 1;
      return (0, Sr.jsxs)("div", {
        className: Zr()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: mr
        }),
        children: [(0, Sr.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: BX(xr, Wr)
        }), (0, Sr.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Sr.jsx)("i", {
            style: {
              width: 100 * Vr + "%"
            }
          })
        })]
      })
    }

    function UX(rr) {
      var Wr;
      let {
        state: or,
        urgent: xr,
        daysLeft: Vr,
        totalDays: dr,
        recipientHasSuperRank: gr,
        busy: Xr,
        highlight: nr,
        onOpen: Er,
        onAct: Br,
        onNeedRecipient: Nr,
        wearer: Ur,
        live: zr,
        portrait: Dr
      } = rr;
      const {
        t: pr
      } = (0, Rr.v)(), Kr = Date.now(), Lr = (0, sr.w)(Kr), Qr = "hyper" === Lr.look, Fr = Qr ? void 0 : gX, ar = (0, rX.o)(or), Cr = (0, sr.y)(Kr), {
        days: Ar
      } = Cr.product, fr = pr("store:recipientHasSuperRank", {
        giftDays: Ar
      }), wr = null === (Wr = HW("subscribed" === or)) || void 0 === Wr ? void 0 : Wr.text, Or = Qr && !ar && "subscribed" !== or && "pending" !== or && (0, NW.subscriptionsSold)() && !(0, lr.isMobileApp)(), [kr, hr] = (0, mr.useState)(!0), cr = (0, mr.useContext)(SX);
      return (0, Sr.jsxs)("div", {
        className: Zr()("StoreTile StoreSuperRankTile", {
          StoreTileGift: ar,
          StoreSuperRankTileUrgent: "recharge" === or && xr,
          StoreSuperRankTileWithChip: gr,
          StoreSuperRankTileGiftReady: "gift" === or,
          StoreHyperRankTile: Qr
        }),
        ...(0, rX.n)(pr(Lr.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Fr,
        onFocus: Fr,
        onClick: Er,
        children: [Qr && (0, Sr.jsx)(xX.d, {
          className: "StoreHyperRankTileStage",
          wearer: Ur,
          active: zr && !cr,
          turnable: !0
        }), !Qr && (0, Sr.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Lr.artUrl})`
          }
        }), ar && (0, Sr.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Sr.jsxs)("div", {
          className: "StoreTileContent",
          children: [gr && (0, Sr.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: fr,
            children: fr
          }), (0, Sr.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Sr.jsx)(sr.i, {
              tierId: (0, yr.g)(Kr).id
            })
          }), ar && (0, Sr.jsx)("div", {
            className: "StoreTilePitch",
            children: pr("store:giftPitch", {
              days: Ar
            })
          }), "recharge" === or && (0, Sr.jsx)(NX, {
            daysLeft: Vr,
            totalDays: dr,
            urgent: xr
          }), wr && (0, Sr.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Sr.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: wr
            })
          }), Qr && (0, Sr.jsx)(ZX.h, {
            portrait: Dr
          }), !Qr && (0, Sr.jsx)(EX, {}), (0, Sr.jsxs)("div", {
            className: "StoreTileActions",
            children: [Or && (0, Sr.jsx)(TW.b, {
              onOfferedChange: hr
            }), (0, WX.h)(Cr.product.tierId, Kr) && (0, Sr.jsx)(rX.j, {
              state: or,
              item: "superRank",
              price: Cr.price,
              busy: Xr,
              highlight: nr,
              quiet: Or && kr,
              onAct: Br,
              onNeedRecipient: Nr
            }), "needsRecipient" === or && (0, Sr.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: pr("store:pickRecipientFirst")
            }), "recharge" === or && xr && (0, Sr.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Vr ? pr("store:endsInOneDay") : pr("store:endsInDays", {
                days: Vr
              })
            })]
          })]
        })]
      })
    }
    var zX = or(1850),
      DX = or(1753),
      pX = or(4673);

    function KX() {
      return (0, Sr.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var LX = or(1749),
      lX = or(1856),
      QX = or(37476),
      FX = or(4475);

    function aX(rr) {
      let {
        character: Wr,
        drawn: or,
        onDrawn: xr
      } = rr;
      const Vr = (0, mr.useRef)(null);
      if ((0, mr.useContext)(SX)) return null;
      const dr = (0, QX.b)(Wr);
      return (0, Sr.jsx)("div", {
        className: Zr()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: or
        }),
        children: (0, Sr.jsx)(mr.Suspense, {
          fallback: null,
          children: (0, Sr.jsx)(FX.b, {
            ref: Vr,
            framing: "store",
            turntableFromYaw: or ? dr.yaw : null,
            onReady: () => {
              var rr, or;
              null === (rr = Vr.current) || void 0 === rr || rr.setOrbit(dr), null === (or = Vr.current) || void 0 === or || or.setAllCosmetics(lX.b[Wr].cosmetics)
            },
            onDrawn: xr
          })
        })
      })
    }
    var CX = or(4542),
      AX = or(4551),
      fX = or(4559),
      wX = or(4692);
    const OX = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      kX = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function hX(rr) {
      var Wr;
      let {
        tile: or,
        seasonPass: xr,
        canGoLive: Vr,
        live: gr,
        busy: Xr,
        highlight: nr,
        onLiveStart: Er,
        onLiveEnd: Br,
        onOpen: Nr,
        onAct: Ur,
        onNeedRecipient: zr
      } = rr;
      const {
        t: Dr
      } = (0, Rr.v)(), {
        pack: pr,
        state: Kr
      } = or, Lr = Gg.d[pr], lr = (0, Gg.h)(pr), Qr = (0, ig.m)(pr), Fr = vg.i[Qr], ar = kX.has(Qr), {
        tier: Cr
      } = Lr, Ar = (0, fX.h)(pr), fr = "legendary" === Cr || "mythic" === Cr || "ultra" === Cr, wr = (0, mr.useRef)(null);
      (0, LX.e)(wr, "epic" === Cr || fr || ar);
      const [Or, kr] = (0, mr.useState)(!1);
      return !gr && Or && kr(!1), (0, Sr.jsxs)("div", {
        ref: wr,
        className: Zr()("StoreCharacterCard", OX[Cr], {
          StoreCharacterCardOwned: "owned" === Kr || "recipientOwns" === Kr,
          StoreCharacterCardGift: (0, rX.o)(Kr),
          StoreCharacterCardItem: void 0 === lr
        }),
        onPointerMove: rr => {
          "mouse" !== rr.pointerType || 0 === rr.movementX && 0 === rr.movementY || !Vr || gr || void 0 === lr || Er()
        },
        onPointerLeave: Br,
        children: [(0, Sr.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: Fr && (0, Sr.jsx)(Fr, {
            simple: !0
          })
        }), fr && (0, Sr.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, Sr.jsxs)(vr.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, zX.f)({
            kind: "pack",
            pack: pr
          }, Date.now()),
          "data-store-item": pr,
          onClick: rr => {
            (0, DX.e)(rr) && (rr.preventDefault(), Nr())
          },
          children: [(0, Sr.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, Sr.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, Sr.jsx)("div", {
              className: Zr()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Or
              }),
              style: {
                backgroundImage: `url(${(0,ig.q)(pr)})`
              }
            }), gr && void 0 !== lr && (0, Sr.jsx)(aX, {
              character: lr,
              drawn: Or,
              onDrawn: () => {
                kr(!0)
              }
            })]
          }), (0, Sr.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Wr = Lr.displayName) && void 0 !== Wr ? Wr : pr
          }), (0, Sr.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, Sr.jsx)(CX.e, {
              tier: Cr
            }), Ar && (0, Sr.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, Sr.jsx)(dr.e, {
                name: "film"
              }), Dr("packPerks:badgeAnimated")]
            }), null !== xr && (0, pX.L)(xr, pr) && (0, Sr.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: Dr("store:inBlockPass", {
                emoji: xr.emoji
              })
            })]
          })]
        }), (0, Sr.jsx)("div", {
          className: "StoreCharacterScrim"
        }), ar && (0, Sr.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, Sr.jsx)(KX, {})
        }), (0, Sr.jsx)(AX.e, {
          pack: pr,
          iconOnly: !0,
          className: Zr()({
            PackAnimatedBadgeBelowOwned: "owned" === Kr
          })
        }), "owned" === Kr && (0, Sr.jsx)("span", {
          className: "StoreCharacterOwned",
          title: Dr("general:owned"),
          "aria-label": Dr("general:owned"),
          children: (0, Sr.jsx)(dr.e, {
            name: "check"
          })
        }), (0, Sr.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, Sr.jsx)(rX.j, {
            state: Kr,
            item: pr,
            price: (0, tg.f)(pr),
            busy: Xr,
            highlight: nr,
            onAct: Ur,
            onNeedRecipient: zr
          })
        })]
      })
    }

    function cX(rr) {
      let {
        tiles: Wr,
        busy: or,
        highlightItem: xr,
        onOpen: Vr,
        onAct: Zr,
        onNeedRecipient: dr,
        livePack: Rr,
        setLivePack: gr
      } = rr;
      const [Xr] = (0, mr.useState)(sg.l), nr = (0, wX.e)();
      return (0, Sr.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Wr.map((rr => (0, Sr.jsx)(hX, {
          tile: rr,
          seasonPass: nr,
          canGoLive: !Xr,
          live: Rr === rr.pack,
          busy: or,
          highlight: xr === rr.pack,
          onLiveStart: () => {
            gr(rr.pack)
          },
          onLiveEnd: () => {
            gr((Wr => Wr === rr.pack ? null : Wr))
          },
          onOpen: () => {
            Vr(rr.pack)
          },
          onAct: () => {
            Zr(rr.pack)
          },
          onNeedRecipient: dr
        }, rr.pack)))
      })
    }
    var bX = or(37489);

    function GX(rr) {
      let {
        title: Wr
      } = rr;
      return (0, Sr.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Sr.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Wr
        })
      })
    }

    function tX(rr) {
      let {
        mountAtOnce: Wr,
        children: or
      } = rr;
      const xr = (0, mr.useRef)(null),
        [Vr, Zr] = (0, mr.useState)(Wr),
        dr = (0, bX.d)();
      return (0, mr.useLayoutEffect)((() => {
        const rr = xr.current;
        rr && rr.getBoundingClientRect().top < rr.parentElement.getBoundingClientRect().bottom && Zr(!0)
      }), []), Vr || dr ? (0, Sr.jsx)(Sr.Fragment, {
        children: or
      }) : (0, Sr.jsx)("div", {
        ref: xr
      })
    }

    function eX(rr) {
      const [Wr, or] = (0, mr.useState)(null), [xr, Vr] = (0, mr.useState)(rr.hidden);
      return xr !== rr.hidden && (Vr(rr.hidden), rr.hidden || or(null)), (0, Sr.jsx)(SX.Provider, {
        value: rr.hidden,
        children: (0, Sr.jsx)(IX, {
          ...rr,
          livePack: Wr,
          setLivePack: or
        })
      })
    }
    const IX = (0, mr.memo)(vX, ((rr, Wr) => Wr.hidden));

    function vX(rr) {
      let {
        layout: Wr,
        livePack: or,
        setLivePack: mr,
        mountAtOnce: xr,
        bundleGift: Vr,
        superRankTotalDays: Zr,
        busy: dr,
        highlightItem: gr,
        onOpen: Xr,
        onAct: nr,
        onNeedRecipient: Er,
        dailyDropTile: Br,
        dealBanner: Nr,
        rankWearer: Ur,
        portrait: zr
      } = rr;
      const {
        t: Dr
      } = (0, Rr.v)(), pr = Wr.packs.filter((rr => void 0 === (0, Gg.h)(rr.pack) && !(0, Gg.n)(rr.pack))), Kr = Wr.packs.filter((rr => void 0 !== (0, Gg.h)(rr.pack))), Lr = Wr.packs.filter((rr => (0, Gg.n)(rr.pack))), lr = null === or;
      return (0, Sr.jsxs)(Sr.Fragment, {
        children: [(0, Sr.jsx)(eW.e, {
          className: "StoreSuperGems",
          gift: Vr,
          highlightSku: gr,
          leadingTile: Br,
          afterLeadingTile: Nr
        }), null !== Wr.superRank && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)(GX, {
            title: Dr("store:rank")
          }), (0, Sr.jsx)(UX, {
            state: Wr.superRank.state,
            urgent: Wr.superRank.urgent,
            daysLeft: Wr.superRankDaysLeft,
            totalDays: Zr,
            recipientHasSuperRank: Wr.recipientHasSuperRank,
            wearer: Ur,
            live: lr,
            portrait: zr,
            busy: dr,
            highlight: "superRank" === gr,
            onOpen: () => {
              Xr("superRank")
            },
            onAct: () => {
              nr("superRank")
            },
            onNeedRecipient: Er
          })]
        }), (0, Sr.jsxs)(tX, {
          mountAtOnce: xr,
          children: [pr.length > 0 && (0, Sr.jsxs)(Sr.Fragment, {
            children: [(0, Sr.jsx)(GX, {
              title: Dr("store:bundles")
            }), (0, Sr.jsx)("div", {
              className: "StorePackGrid",
              children: pr.map((rr => (0, Sr.jsx)(rX.e, {
                pack: rr.pack,
                state: rr.state,
                busy: dr,
                onOpen: () => {
                  Xr(rr.pack)
                },
                onAct: () => {
                  nr(rr.pack)
                },
                onNeedRecipient: Er
              }, rr.pack)))
            })]
          }), (0, Sr.jsxs)(tX, {
            mountAtOnce: xr,
            children: [(0, Sr.jsx)(GX, {
              title: Dr("store:characters")
            }), (0, Sr.jsx)(cX, {
              tiles: Kr,
              busy: dr,
              highlightItem: gr,
              onOpen: Xr,
              onAct: nr,
              onNeedRecipient: Er,
              livePack: or,
              setLivePack: mr
            }), Lr.length > 0 && (0, Sr.jsxs)(Sr.Fragment, {
              children: [(0, Sr.jsx)(GX, {
                title: Dr("store:premiumItems")
              }), (0, Sr.jsx)(cX, {
                tiles: Lr,
                busy: dr,
                highlightItem: gr,
                onOpen: Xr,
                onAct: nr,
                onNeedRecipient: Er,
                livePack: or,
                setLivePack: mr
              })]
            })]
          })]
        })]
      })
    }

    function MX(rr) {
      let {
        giftName: Wr,
        onChooseRecipient: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return Wr ? (0, Sr.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: mr("store:giftFor", {
          name: Wr
        }),
        children: [qg.c, " ", mr("store:giftFor", {
          name: Wr
        })]
      }) : (0, Sr.jsxs)("div", {
        ...(0, Xr.lb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: or,
        children: [qg.c, " ", mr("store:chooseRecipient")]
      })
    }

    function JX(rr) {
      return (0, yr.c)(Date.now()) ? (0, Sr.jsx)(HX, {
        ...rr
      }) : (0, Sr.jsx)(qX, {
        ...rr
      })
    }

    function qX(rr) {
      let {
        state: Wr,
        wearer: or,
        mode: mr,
        giftName: xr,
        busy: Vr,
        highlight: Zr,
        purchaseError: dr,
        onBack: gr,
        onChooseRecipient: Xr,
        onAct: nr
      } = rr;
      const {
        t: Er
      } = (0, Rr.v)(), Br = HW("gift" !== mr);
      return (0, Sr.jsx)(nX, {
        tierId: Yr.v.id,
        wearer: or,
        onBack: gr,
        recipient: "gift" === mr && (0, Sr.jsx)(MX, {
          giftName: xr,
          onChooseRecipient: Xr
        }),
        cta: (0, Sr.jsx)(rX.j, {
          state: Wr,
          item: "superRank",
          price: (0, sr.y)(Date.now()).price,
          busy: Vr,
          highlight: Zr,
          onAct: nr,
          onNeedRecipient: Xr
        }),
        afterCta: (0, Sr.jsxs)(Sr.Fragment, {
          children: [Br && (0, Sr.jsx)("span", {
            className: "StoreTileNote",
            children: Br.text
          }), (null === Br || void 0 === Br ? void 0 : Br.manageUrl) && (0, Sr.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Br.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: rr => {
              (0, wW.e)(rr, Br.manageUrl)
            },
            children: Er("payments:manageSubscription")
          }), dr && (0, Sr.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Er(dr)
          })]
        })
      })
    }

    function HX(rr) {
      let {
        state: Wr,
        daysLeft: or,
        wearer: xr,
        mode: Vr,
        giftName: Zr,
        busy: dr,
        highlight: gr,
        purchaseError: Xr,
        onBack: nr,
        onChooseRecipient: Er,
        onAct: Br
      } = rr;
      const {
        t: Nr
      } = (0, Rr.v)(), Ur = Date.now(), zr = "gift" !== Vr, Dr = zr && "subscribed" === Wr, pr = zr && !Dr && "pending" !== Wr && (0, NW.subscriptionsSold)(), [Kr, Lr] = (0, mr.useState)(!0);
      return (0, Sr.jsx)(nX, {
        tierId: Yr.f.id,
        wearer: xr,
        onBack: nr,
        recipient: !zr && (0, Sr.jsx)(MX, {
          giftName: Zr,
          onChooseRecipient: Er
        }),
        cta: (0, Sr.jsxs)(Sr.Fragment, {
          children: ["recharge" === Wr && or > 0 && (0, Sr.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: BX(Nr, or)
          }), pr && (0, Sr.jsx)(TW.b, {
            onOfferedChange: Lr
          }), zr && (0, Sr.jsx)(vW, {
            showing: !0
          }), !Dr && (0, WX.h)(Yr.f.id, Ur) && (0, Sr.jsx)(rX.j, {
            state: Wr,
            item: "superRank",
            price: (0, sr.y)(Ur).price,
            busy: dr,
            highlight: gr,
            quiet: pr && Kr,
            onAct: Br,
            onNeedRecipient: Er
          })]
        }),
        afterCta: Xr && (0, Sr.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Nr(Xr)
        })
      })
    }
    var uX = or(4465);
    var TX = or(4219);

    function YX(rr) {
      let {
        state: Wr,
        view: or,
        claiming: xr,
        onOpen: Vr
      } = rr;
      const {
        t: dr
      } = (0, Rr.v)(), nr = (0, mr.useRef)(null), Er = "ready" === or.kind;
      return (0, LX.e)(nr, Er), (0, Sr.jsxs)("div", {
        ref: nr,
        className: Zr()("DailyDropTile", {
          DailyDropTileReady: Er
        }),
        children: [Er && (0, Sr.jsx)(gr.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Sr.jsx)("div", {
          className: "DailyDropTileTitle",
          children: dr("dailyDrop:name")
        }), (0, Sr.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Sr.jsx)(TX.c, {
            className: "DailyDropTileBlock"
          }), (0, Sr.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Sr.jsx)("span", {
              children: dr("dailyDrop:basicItems")
            }), " ", (0, Sr.jsx)("span", {
              children: dr("dailyDrop:collected", {
                count: Wr.collected.length,
                total: Wr.total
              })
            })]
          })]
        }), "ready" === or.kind && (0, Sr.jsx)(Xr.n, {
          className: "DailyDropTileOpen",
          onClick: Vr,
          loading: xr,
          children: dr("dailyDrop:open")
        }), "waiting" === or.kind && (0, Sr.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: dr("dailyDrop:nextIn", {
            count: or.hours
          })
        })]
      })
    }
    var sX = or(2950),
      yX = or(2594);
    const iX = Math.PI / 180;

    function PX(rr) {
      return rr / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function jX(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const mr = (rr / (2 * Math.PI / or) % or + or) % or;
      let xr = null,
        Vr = 1 / 0;
      for (let Zr = 0; Zr < or; Zr++) {
        if (!Wr[Zr]) continue;
        const rr = Math.abs(Zr - mr),
          dr = Math.min(rr, or - rr);
        dr < Vr && (xr = Zr, Vr = dr)
      }
      return xr
    }

    function rn(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const mr = jX(rr, Wr, or);
      if (null === mr) return rr;
      const xr = PX(mr, or) - rr;
      return rr + xr - 2 * Math.PI * Math.round(xr / (2 * Math.PI))
    }
    const Wn = 32;

    function mn(rr) {
      if (0 === rr.width || 0 === rr.height) return !0;
      const Wr = document.createElement("canvas");
      Wr.width = Wn, Wr.height = Wn;
      const or = Wr.getContext("2d", {
        willReadFrequently: !0
      });
      if (!or) return !0;
      or.drawImage(rr, 0, 0, Wn, Wn);
      const {
        data: mr
      } = or.getImageData(0, 0, Wn, Wn);
      for (let xr = 3; xr < mr.length; xr += 4)
        if (mr[xr] > 0) return !1;
      return !0
    }

    function xn(rr) {
      rr.width = 0, rr.height = 0
    }

    function Vn() {
      return "hidden" === document.visibilityState
    }
    async function Zn(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Vn() ? new Promise((rr => {
          const Wr = () => {
            Vn() || (document.removeEventListener("visibilitychange", Wr), rr())
          };
          document.addEventListener("visibilitychange", Wr)
        })) : Promise.resolve());
        const or = Math.min(Wr(), 1e3);
        if (or <= 0) return null;
        const mr = await rr.captureFrame(or);
        if (null !== mr || !Vn()) return null !== mr && mn(mr) ? (xn(mr), null) : mr
      }
    }
    async function dn(rr, Wr) {
      const or = performance.now();
      let mr = 0,
        xr = Vn() ? or : null;
      const Vr = () => {
          Vn() ? xr ??= performance.now() : null !== xr && (mr += performance.now() - xr, xr = null)
        },
        Zr = () => {
          const rr = performance.now();
          return 3e3 - (rr - or - mr - (null === xr ? 0 : rr - xr))
        };
      document.addEventListener("visibilitychange", Vr);
      try {
        let or = await Zn(rr);
        for (; null === or && Wr() && Zr() > 0;) or = await Zn(rr, Zr);
        return or
      } finally {
        document.removeEventListener("visibilitychange", Vr)
      }
    }
    var Rn = or(3880);

    function gn(rr) {
      let {
        cosmetics: Wr
      } = rr;
      return (0, Sr.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Sr.jsx)(Rn.e, {
          cosmetics: Wr
        })
      })
    }

    function Xn(rr) {
      let {
        worn: Wr,
        OV: or,
        kV: xr,
        prompting: Vr,
        className: gr
      } = rr;
      const {
        t: Xr
      } = (0, Rr.v)(), nr = (0, mr.useRef)(null), [Er, Br] = (0, mr.useState)(null), [Nr, Ur] = (0, mr.useState)(!1), zr = (0, mr.useRef)([]), Dr = (0, mr.useRef)(null), pr = (0, mr.useRef)(0), Kr = (0, mr.useRef)(null), Lr = (0, mr.useRef)(!0), lr = (0, mr.useCallback)((() => {
        const rr = Dr.current,
          Wr = zr.current,
          or = jX(pr.current, Wr),
          mr = null === or ? null : Wr[or],
          xr = null === rr || void 0 === rr ? void 0 : rr.getContext("2d");
        rr && mr && xr && (rr.width === mr.width && rr.height === mr.height || (rr.width = mr.width, rr.height = mr.height), xr.clearRect(0, 0, rr.width, rr.height), xr.drawImage(mr, 0, 0))
      }), []);
      async function Qr(rr, Wr) {
        const or = performance.now(),
          mr = () => nr.current === rr;
        let xr = 0;
        for (const Vr of function() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Wr = [],
              or = new Set;
            for (let mr = rr / 2; mr >= 1 && Number.isInteger(mr); mr /= 2)
              for (let xr = 0; xr < rr; xr += mr) or.has(xr) || (or.add(xr), Wr.push(xr));
            for (let mr = 0; mr < rr; mr++) or.has(mr) || Wr.push(mr);
            return Wr
          }()) {
          if (!mr()) break;
          rr.turnCamera(PX(Vr));
          const or = 0 === Vr ? await dn(Wr, mr) : await Zn(Wr);
          if (!mr()) {
            null !== or && xn(or);
            break
          }
          if (null !== or) zr.current[Vr] = or, xr++, 0 === Vr && Br("stills");
          else if (0 === Vr) break
        }
        xr > 0 && console.info(`Lucky Skin Block's Before: ${xr} stills in ${Math.round(performance.now()-or)} ms`)
      }

      function Fr(rr) {
        var Wr, or;
        (null === (Wr = Kr.current) || void 0 === Wr ? void 0 : Wr.pointerId) === rr.pointerId && (Kr.current = null, Lr.current || (pr.current = rn(pr.current, zr.current), lr(), null === (or = nr.current) || void 0 === or || or.turnCamera(pr.current)))
      }(0, mr.useEffect)((() => {
        "stills" === Er && lr()
      }), [Er, lr]), (0, mr.useEffect)((() => () => {
        for (const rr of zr.current) rr && xn(rr);
        zr.current = []
      }), []);
      const ar = Vr,
        Cr = ar ? {
          onPointerDown: rr => {
            null === Kr.current && (rr.currentTarget.setPointerCapture(rr.pointerId), Kr.current = {
              pointerId: rr.pointerId,
              startX: rr.clientX,
              startTurn: pr.current
            })
          },
          onPointerMove: rr => {
            const Wr = Kr.current;
            var or;
            null !== Wr && Wr.pointerId === rr.pointerId && (pr.current = Wr.startTurn - (rr.clientX - Wr.startX) * iX, lr(), Lr.current || null === (or = nr.current) || void 0 === or || or.turnCamera(pr.current))
          },
          onPointerUp: Fr,
          onPointerCancel: Fr
        } : {};
      return (0, Sr.jsxs)("div", {
        className: Zr()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: ar
        }, gr),
        children: [(0, Sr.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Sr.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...Cr,
            children: ["stills" === Er && (0, Sr.jsx)("canvas", {
              ref: Dr,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Er && (0, Sr.jsx)(gn, {
              cosmetics: Wr
            }), null === Er && (0, Sr.jsx)(Ar.d, {})]
          }), (0, Sr.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Xr("dailyDrop:before")
          })]
        }), (0, Sr.jsx)(dr.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Sr.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Sr.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, Sr.jsx)("div", {
              className: Zr()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Nr
              }),
              children: (0, Sr.jsx)(mr.Suspense, {
                fallback: null,
                children: (0, Sr.jsx)(FX.b, {
                  ref: nr,
                  onReady: () => {
                    var rr, or;
                    null === (rr = nr.current) || void 0 === rr || rr.resetCamera(), null === (or = nr.current) || void 0 === or || or.setAllCosmetics(Wr)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const rr = nr.current;
                        if (!rr) return;
                        const Wr = rr.getDevTools();
                        try {
                          Wr && await Qr(rr, Wr)
                        } catch (Vr) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Vr)
                        } finally {
                          Lr.current = !1
                        }
                        if (nr.current !== rr) return;
                        zr.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Io.s)("daily_drop.before_head", "no_front_still"), Br("head")), null === Kr.current && (pr.current = rn(pr.current, zr.current)), rr.turnCamera(pr.current), lr(), rr.updateCosmetic(or, xr);
                        const mr = new Promise((rr => {
                          setTimeout(rr, 1e4)
                        }));
                        await Promise.race([rr.ensureReadyForCapture(or), mr]).catch((rr => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", rr)
                        })), nr.current === rr && Ur(!0)
                      }()
                    }))
                  }
                })
              })
            }), !Nr && (0, Sr.jsx)(Ar.d, {}), (0, Sr.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Cr
            })]
          }), (0, Sr.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Xr("dailyDrop:after")
          })]
        })]
      })
    }
    const nn = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Sn = {
        opening: 900,
        shrinking: 700
      };

    function En(rr) {
      let {
        drop: Wr,
        onClose: or
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), {
        userContext: Vr
      } = (0, Dr.d)(), {
        state: gr,
        view: nr
      } = (0, Io.y)(), [Er, Br] = (0, mr.useState)("closed"), [Nr] = (0, mr.useState)((() => ({
        ...Vr.getPlayerCosmetics()
      }))), [Ur] = (0, mr.useState)((() => (0, Io.k)(Wr, Nr))), [zr, pr] = (0, mr.useState)(!1), [Kr, Lr] = (0, mr.useState)(!1), [lr] = (0, mr.useState)((() => null === gr ? Promise.resolve(null) : Ho(gr))), [Qr, Fr] = (0, mr.useState)(null), ar = (0, Go.d)(), {
        gameState: Cr
      } = (0, wr.s)(["gameState"]);
      async function Ar() {
        const rr = await lr;
        ar.current && (null === rr ? (or(), async function(rr) {
          let Wr = null;
          try {
            const or = await qo();
            null === rr || rr.remindersOn || null !== Jo.g.getItem(or) || (Wr = or)
          } catch (mr) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", mr)
          }
          if (null === Wr) return void await (0, vo.l)("dailyDrop");
          const or = Wr;
          await (0, vo.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Jo.g.setItem(or, !0), To(null)
            }
          })
        }(gr)) : ((0, vo.g)(), Fr(rr), Br("remind")))
      }

      function fr(rr) {
        null !== Qr && function(rr, Wr) {
          Jo.g.setItem(rr.askedKey, !0), (0, bo.l)(), (0, Io.s)("daily_drop.remind", Wr ? "yes" : "no"), Wr && To(rr.requester)
        }(Qr, rr), or()
      }(0, mr.useEffect)((() => {
        (0, Io.s)("daily_drop.reveal_step", Er)
      }), [Er]), (0, mr.useEffect)((() => {
        const rr = Sn[Er];
        if (void 0 === rr) return;
        const Wr = setTimeout((() => {
          Br(nn[Er])
        }), rr);
        return () => {
          clearTimeout(Wr)
        }
      }), [Er]);
      const Or = xr(`dailyDrop:kind_${Ur.OV}`),
        kr = gr && xr("dailyDrop:collected", {
          count: gr.collected.length,
          total: gr.total
        }),
        hr = "revealed" === Er || "shrinking" === Er,
        cr = "equip" !== Er && "remind" !== Er;
      return (0, Sr.jsx)(wZ.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === Er ? () => {
          fr(!1)
        } : or,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Sr.jsxs)("div", {
          className: Zr()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Er,
            DailyDropRevealShrinking: "shrinking" === Er,
            DailyDropRevealFiguresShown: "shrinking" === Er || "equip" === Er || "remind" === Er
          }),
          children: [(0, Sr.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Sr.jsx)(Xn, {
              className: "DailyDropRevealStageFigures",
              worn: Nr,
              OV: Ur.OV,
              kV: Ur.kV,
              prompting: !cr
            }), ("closed" === Er || "opening" === Er) && (0, Sr.jsx)(TX.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === Er
            }), hr && (0, Sr.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Sr.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,sX.m)(Ur.OV,Ur.kV).previewTex}.png`,
                alt: Or,
                draggable: !1
              })
            })]
          }), cr && (0, Sr.jsxs)(Sr.Fragment, {
            children: [(0, Sr.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Sr.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: hr ? Or : xr("dailyDrop:name")
              }), "closed" === Er && (0, Sr.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: xr("dailyDrop:tapToOpen")
              }), "revealed" === Er && (0, Sr.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: xr("dailyDrop:tapToContinue")
              })]
            }), (0, Sr.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": xr("closed" === Er ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Br(nn[Er])
              }
            })]
          }), "equip" === Er && (0, Sr.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Sr.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Or
            }), (0, Sr.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: xr("dailyDrop:equipQuestion")
            }), (0, Sr.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Sr.jsx)(Xr.e, {
                className: "DailyDropRevealButton",
                disabled: zr,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Io.s)("daily_drop.not_now", Wr), Ar()
                },
                children: xr("dailyDrop:notNow")
              }), (0, Sr.jsx)(Xr.e, {
                className: "DailyDropRevealButton",
                loading: zr,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Io.s)("daily_drop.equip", Wr), pr(!0), Lr(!1);
                    try {
                      await (0, Io.h)(Vr, Ur.OV, Ur.kV)
                    } catch (rr) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", rr), pr(!1), void Lr(!0)
                    }
                    await Ar()
                  }()
                },
                children: xr("dailyDrop:equip")
              })]
            }), Kr && (0, Sr.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: xr("dailyDrop:equipFailed")
            }), !(0, wr.h)(Cr) && (0, Sr.jsxs)(yX.c, {
              disabled: zr,
              onClick: () => {
                var rr;
                (0, Io.s)("daily_drop.customise", Wr), rr = Ur.OV, Vm.l.Un(FZ, rr), wr.d.set({
                  openEverythingMenuName: xo.o.CUSTOMISATION
                }), or()
              },
              children: [xr("dailyDrop:customise"), " ", (0, Sr.jsx)(dr.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), kr && (0, Sr.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [kr, "waiting" === (null === nr || void 0 === nr ? void 0 : nr.kind) && ` \xb7 ${xr("dailyDrop:nextInInline",{count:nr.hours})}`]
            })]
          }), "remind" === Er && (0, Sr.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Sr.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: xr("dailyDrop:remindTitle")
            }), (0, Sr.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: xr("dailyDrop:remindSubtitle")
            }), (0, Sr.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Sr.jsx)(Xr.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  fr(!1)
                },
                children: xr("dailyDrop:remindNo")
              }), (0, Sr.jsx)(Xr.n, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  fr(!0)
                },
                children: xr("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function Bn() {
      return XW(RW.B, null !== EV.appBridge.appHello && null === (0, NW.appHelloStore)())
    }

    function Nn() {
      const {
        t: rr
      } = (0, Rr.v)();
      return Bn() ? (0, Sr.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: rr("dailyDrop:updateAppToBuy")
      }) : null
    }

    function Un(rr, Wr) {
      const {
        t: or
      } = (0, Rr.v)(), xr = function(rr, Wr) {
        const {
          state: or,
          view: xr
        } = (0, Io.y)(), [Vr, Zr] = (0, mr.useState)(!1), [dr, Rr] = (0, mr.useState)(!1), [gr, Xr] = (0, mr.useState)(null), nr = (0, mr.useRef)(null), Sr = (0, mr.useRef)(!1), Er = Wr && "ready" === (null === xr || void 0 === xr ? void 0 : xr.kind);
        (0, mr.useEffect)((() => {
          rr ? Er && !Sr.current && (Sr.current = !0, (0, Io.s)("daily_drop.shown", "tile")) : Sr.current = !1
        }), [rr, Er]), (0, mr.useEffect)((() => {
          rr || (zr(), Rr(!1))
        }), [rr]);
        const Br = rr && null === gr && !(0, Io.p)(xr);
        (0, mr.useEffect)((() => {
          Br && wr.d.set({
            openEverythingMenuName: xo.o.CUSTOMISATION
          })
        }), [Br]);
        const Nr = (0, mr.useRef)(!1),
          Ur = (0, mr.useRef)(rr);

        function zr() {
          null !== nr.current && (nr.current = null, Xr(null))
        }
        return Ur.current = rr, {
          state: or,
          view: xr,
          claiming: Vr,
          claimFailed: dr,
          reveal: gr,
          open: async function() {
            if (!Nr.current) {
              Nr.current = !0, Zr(!0), Rr(!1);
              try {
                const {
                  state: rr,
                  drop: Wr
                } = await (0, Io.d)();
                if (null === rr || null === Wr) return;
                if (!Ur.current) return;
                (0, Io.s)("daily_drop.open", Wr), nr.current = {
                  state: rr,
                  drop: Wr
                }, Xr(nr.current)
              } catch (rr) {
                console.error("Failed to claim the Lucky Skin Block", rr), Ur.current && Rr(!0)
              } finally {
                Nr.current = !1, Zr(!1)
              }
            }
          },
          closeReveal: zr
        }
      }(rr, Wr);
      return {
        shown: (0, Io.p)(xr.view) || null !== xr.reveal,
        tile: xr.state && xr.view && (0, Sr.jsx)(YX, {
          state: xr.state,
          view: xr.view,
          claiming: xr.claiming,
          onOpen: xr.open
        }),
        claimFailed: xr.claimFailed && (0, Sr.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: or("dailyDrop:claimFailed")
        }),
        reveal: xr.reveal && (0, Sr.jsx)(En, {
          drop: xr.reveal.drop,
          onClose: xr.closeReveal
        })
      }
    }

    function zn(rr) {
      let {
        show: Wr
      } = rr;
      const or = Un(Wr, Wr);
      return (0, MW.C)(Wr && or.shown, (0, MW.G)(), (rr => {
        (0, Io.s)("daily_drop.store_only_open", rr)
      })), Wr && or.shown ? (0, Sr.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [or.claimFailed, or.tile && (0, Sr.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [or.tile, (0, Sr.jsx)(Nn, {})]
        }), or.reveal]
      }) : null
    }
    var Dn = or(4236),
      pn = or(4596),
      Kn = or(37495),
      Ln = or(37506);

    function Qn(rr) {
      let {
        view: Wr,
        highlight: or,
        scrollSignal: xr,
        onScrolledIntoView: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Rr.v)(), {
        purchaseUnderWay: dr,
        notice: gr,
        needsLogin: Xr,
        buyPack: nr
      } = (0, Ln.e)("banner");
      (0, Dn.N)(Wr.arm, "banner");
      const Er = (0, mr.useRef)(null);
      return (0, mr.useEffect)((() => {
        var rr;
        xr > 0 && (null === (rr = Er.current) || void 0 === rr || rr.scrollIntoView({
          block: "nearest"
        }), Vr())
      }), [xr]), (0, Sr.jsxs)("div", {
        ref: Er,
        className: "NewPlayerDealBanner",
        children: [(0, Sr.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Sr.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Zr("newPlayerDeal:title")
          }), (0, Sr.jsx)(Kn.e, {
            endsAt: Wr.endsAt
          })]
        }), (0, Sr.jsx)(Kn.f, {
          view: Wr,
          needsLogin: Xr,
          busy: dr,
          highlight: or,
          onBuy: rr => {
            nr(Wr, rr)
          }
        }), (0, Sr.jsx)(pn.g, {
          notice: gr,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    or(37502);
    var Fn = or(3894),
      an = or(4241);

    function Cn(rr) {
      let {
        wallet: Wr,
        close: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return (0, Sr.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Sr.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Sr.jsx)("span", {
            children: mr("newPlayerDeal:giftable")
          }), (0, Sr.jsx)(Fn.e, {
            amount: (0, oW.getGiftableBalance)(Wr)
          }), (0, Sr.jsx)("span", {
            children: mr("newPlayerDeal:ungiftable")
          }), (0, Sr.jsx)(Fn.e, {
            amount: Wr.ungiftable
          })]
        }), (0, Sr.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: mr("newPlayerDeal:ungiftableWhy")
        }), (0, Sr.jsx)(Xr.n, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: or,
          children: mr("general:ok")
        })]
      })
    }

    function An(rr) {
      WW.NotificationProvider.showCustomPopup({
        body: Wr => (0, Sr.jsx)(Cn, {
          wallet: rr,
          close: Wr
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const fn = {
        kind: "board"
      },
      wn = {
        display: "none"
      };
    let On = !1;
    (0, MW.v)(hW.prefetchBillingOfferings);
    const kn = (0, mr.memo)((function(rr) {
      var Wr;
      let {
        show: xr
      } = rr;
      const {
        t: Vr
      } = (0, Rr.v)(), {
        userContext: dr
      } = (0, Dr.d)(), gr = (0, NW.usePurchasesAllowed)(), Xr = dr !== br.NULL_USER_CONTEXT, nr = (0, Hg.k)(dr, xr), [Er, Br] = (0, Lr.e)(), {
        page: Nr,
        urlMode: Ur,
        goTo: zr
      } = (0, ug.e)(), pr = function(rr) {
        return "superRank" === rr.kind ? "superRank" : "pack" === rr.kind ? rr.pack : null
      }(Nr), {
        openEverythingMenuName: Kr,
        gameState: lr
      } = (0, wr.s)(["openEverythingMenuName", "gameState"]), Qr = null !== Kr, Fr = "landingPage" === lr;
      ! function(rr, Wr) {
        const [xr] = (0, mr.useState)(sg.l), [Vr, Zr] = (0, mr.useState)(!1);
        xr && Wr && !Vr && Zr(!0);
        const dr = (0, Ox.v)(),
          Rr = xr && Vr && rr && !dr;
        (0, mr.useEffect)((() => {
          if (!Rr) return;
          let rr = null,
            Wr = null,
            mr = null;
          const xr = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, pW.getBillingClient)().purchaseUnderWay,
            Vr = () => {
              var or;
              null === (or = mr) || void 0 === or || or(), mr = null, null !== rr && (clearTimeout(rr), rr = null), null !== Wr && (clearTimeout(Wr), Wr = null)
            },
            Zr = () => {
              (0, Tg.m)(!1), (0, Tg.i)(!1), Vr(), rr = setTimeout((() => {
                rr = null, mr = (0, Yg.e)((() => {
                  mr = null, xr() ? Zr() : ((0, Tg.m)(!0), Wr = setTimeout((() => {
                    Wr = null, mr = (0, Yg.e)((() => {
                      mr = null, xr() ? Zr() : (0, Tg.i)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => or(6467))).then((rr => {
                    rr.startBackgroundGameSetup()
                  }), (rr => {
                    console.warn("Background game setup: its chunk failed to load", rr)
                  })))
                }))
              }), 2e3)
            };
          for (const or of yg) window.addEventListener(or, Zr, {
            capture: !0,
            passive: !0
          });
          return Zr(), () => {
            for (const rr of yg) window.removeEventListener(rr, Zr, {
              capture: !0
            });
            Vr(), (0, Tg.m)(!1), (0, Tg.i)(!1)
          }
        }), [Rr])
      }(xr && Qr && Fr, "pack" === Nr.kind), (0, BW.i)(xr), (0, mr.useEffect)((() => {
        Qr && (0, hW.prefetchBillingOfferings)()
      }), [Qr]), (0, mr.useEffect)((() => {
        Qr && !xr && Fr && (0, ig.t)()
      }), [Qr, xr, Fr]);
      const [ar, Cr] = (0, mr.useState)(0), [Ar, fr] = (0, mr.useState)(null), [Or, kr] = (0, mr.useState)(null), [hr, cr] = (0, mr.useState)(null), [Gr, tr] = (0, mr.useState)(null), [er, vr] = (0, mr.useState)(0), Mr = (0, mr.useRef)(null), Jr = (0, mr.useRef)(null), [qr, Hr] = (0, mr.useState)(!1), ur = (0, mr.useRef)(null), Tr = (0, mr.useRef)(null), Yr = (0, mr.useRef)(null), yr = (0, mr.useRef)(!1), ir = (0, MW.G)(), Pr = (0, mr.useRef)(0);

      function jr() {
        Cr((rr => rr + 1))
      }(0, mr.useEffect)((() => {
        if (xr) {
          if (On = !0, (0, MW.k)(), ir && ir.seq !== Pr.current) {
            var rr;
            Pr.current = ir.seq, "loginResume" !== ir.source && (0, MW.A)();
            const Wr = (0, MW.d)(ir);
            Ur || zr(Wr), tr(null !== (rr = ir.highlight) && void 0 !== rr ? rr : null);
            const or = "newPlayerDeal" === ir.source || "loginResume" === ir.source && void 0 !== ir.highlight && (0, Dn.g)(dr).includes(ir.highlight);
            vr((rr => or ? rr + 1 : 0)), kr(null), "gift" === ir.mode && ir.giftRecipientName ? nr.choose(ir.giftRecipientName, "prefilled") : nr.clear(), "gift" !== ir.mode || ir.giftRecipientName || jr()
          }
        } else vr(0)
      }), [xr, ir]), (0, MW.C)(xr, ir, (rr => {
        (0, yW.reportAnalyticsClick)({
          id: "store.open",
          value: rr
        })
      }));
      const rW = (0, Dn.M)(),
        WW = null !== Gr && null === rW && null === (0, Dn.j)((0, Dn.e)(dr)) && (0, Dn.g)(dr).includes(Gr);
      (0, mr.useEffect)((() => {
        if (!Gr) return;
        const rr = setTimeout((() => {
          tr(null)
        }), WW ? 15e3 : 4e3);
        return () => {
          clearTimeout(rr)
        }
      }), [Gr, WW]), (0, mr.useLayoutEffect)((() => {
        if (!xr) return Tr.current = null, void(Yr.current = null);
        var rr, Wr;
        if (pr) return Tr.current = pr, void(null === (rr = Jr.current) || void 0 === rr || null === (Wr = rr.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Wr || Wr.focus());
        const or = Mr.current;
        if (or && Tr.current) {
          const rr = Yr.current;
          null !== rr && (or.scrollTop = rr);
          const Wr = or.querySelector(`[data-store-item="${Tr.current}"]`);
          if (Wr) {
            const mr = Wr.getBoundingClientRect(),
              xr = or.getBoundingClientRect();
            Wr.focus({
              preventScroll: null !== rr && mr.bottom > xr.top && mr.top < xr.bottom
            })
          }
          Tr.current = null
        }
      }), [pr, xr]), (0, mr.useEffect)((() => {
        kr(null)
      }), [nr.query, pr]), (0, mr.useEffect)((() => {
        if (!hr) return;
        const rr = setTimeout((() => {
          cr(null)
        }), 8e3);
        return () => {
          clearTimeout(rr)
        }
      }), [hr]);
      const mW = dr.superRankInfo,
        xW = dr.getOwnedCosmeticPacks(),
        VW = (0, qg.l)(nr.query),
        ZW = (0, qg.d)({
          mode: VW,
          playerKnown: Xr,
          superRankInfo: mW,
          soldTierId: (0, sr.y)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: xW,
          packs: Gg.w,
          recipient: nr.recipient
        }),
        dW = dr.isLoggedIn();
      (0, mr.useEffect)((() => {
        if (!dW || !xr) return;
        const rr = (0, Dn.g)(dr),
          Wr = (0, MW.A)((Wr => !0 !== Wr.newPlayerDeal && !rr.includes(Wr.item))),
          or = Wr && (0, qg.k)(Wr, Gg.w);
        Wr && or && ((0, yW.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Wr.item
        }), (0, MW.n)(or))
      }), [dW, xr]);
      const RW = xr && "gift" === VW,
        gW = (0, mr.useRef)(RW);
      gW.current = RW;
      const XW = "none" !== nr.recipient.status,
        nW = (0, mr.useRef)(!1);
      (0, mr.useEffect)((() => {
        RW ? XW && !nW.current && (nW.current = !0, async function(rr) {
          var Wr;
          if ("gift" === (null === (Wr = (0, an.j)()) || void 0 === Wr ? void 0 : Wr.show)) return void An(an.c);
          const or = await (0, oW.getPremiumCurrencyWallet)();
          null !== or && or.ungiftable > 0 && rr() && An(or)
        }((() => gW.current))) : nW.current = !1
      }), [RW, XW]);
      const SW = (0, qg.p)({
        superRankDaysLeft: ZW.superRankDaysLeft,
        openedThisSession: On || xr,
        seenNewItems: (0, MW.j)()
      });
      (0, mr.useEffect)((() => {
        (0, MW.y)(SW)
      }), [SW]);
      const EW = "self" === VW,
        UW = Un(xr, xr && EW && "board" === Nr.kind);
      if (!xr || !gr) return qr && Hr(!1), null;
      const zW = Br > Er && Er <= 700,
        DW = !zW && Br <= 420,
        KW = "gift" === VW ? (0, qg.i)(nr.recipient) : null,
        LW = null !== Ar,
        lW = "gift" === VW ? {
          name: KW,
          cosmetics: nr.recipientCosmetics,
          gift: !0
        } : {
          name: Xr && dr.getPlayerName() || null,
          cosmetics: dr.getPlayerCosmetics(),
          gift: !1
        };

      function QW(rr, Wr) {
        (0, yW.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Wr?"gift":"self"}:${rr}`
        }), Wr && (nr.recordGift(Wr.name, rr), FW(Wr))
      }

      function FW(rr) {
        (0, Hg.i)({
          name: rr.name,
          cosmetics: rr.cosmetics
        }), zr(fn), cr((Wr => {
          var or;
          return {
            name: rr.name,
            seq: (null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.seq) && void 0 !== or ? or : 0) + 1
          }
        }))
      }
      async function aW(rr) {
        var Wr, or;
        if (yr.current) return;
        kr(null), tr(null);
        const mr = "gift" === VW ? {
          name: (0, qg.i)(nr.recipient),
          cosmetics: nr.recipientCosmetics
        } : null;
        if (mr && !mr.name) return void jr();
        const xr = "superRank" === rr ? (0, sr.y)(Date.now()).id : (0, tg.c)(rr),
          Vr = (0, MW.h)();
        yr.current = !0;
        const Zr = await (0, Mg.f)(xr, null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.name) && void 0 !== Wr ? Wr : null, Ir.f, Vr);
        if (yr.current = !1, !Zr) return;
        fr(rr);
        const dr = await oW.premiumCurrencyWalletStore.purchase(xr, null !== (or = null === mr || void 0 === mr ? void 0 : mr.name) && void 0 !== or ? or : null, Zr, Vr);
        if (fr(null), dr) return dr === eg.c.rankTierNotSold && (0, BW.d)(xr), void kr(dr);
        QW(rr, mr), mr ? (0, Jg.h)(Zr) : (0, uX.e)(xr)
      }
      const CW = Zr()("Store", {
        StoreGift: "gift" === VW,
        StorePortrait: zW,
        StoreCompact: DW
      });
      let AW = null;
      if ("pack" === Nr.kind) {
        const rr = Nr.pack,
          Wr = ZW.packs.find((Wr => Wr.pack === rr)),
          or = "error" === nr.recipient.status ? nr.recipient.error : null,
          mr = null !== Or && void 0 !== Or ? Or : or;
        AW = (0, Sr.jsx)("div", {
          ref: Jr,
          className: "CosmeticShopContainer",
          children: (0, Sr.jsx)(vg.e, {
            pack: rr,
            onBack: () => {
              zr(fn)
            },
            onPurchased: () => {
              QW(rr, null)
            },
            giftCta: Wr && (0, Sr.jsx)(rX.j, {
              state: "gift" === VW ? Wr.state : "needsRecipient",
              item: rr,
              price: (fW = rr, "superRank" === fW ? (0, sr.y)(Date.now()).price : (0, tg.f)(fW)),
              busy: LW,
              onAct: () => {
                aW(rr)
              },
              onNeedRecipient: () => {
                ur.current ? ur.current.focus() : (zr(fn), jr())
              },
              highlight: Gr === rr
            }),
            giftNote: mr && Vr(mr),
            recipientInput: (0, Sr.jsx)(jg.b, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Vr("socialBar:enterPlayerName"),
              giftRecipient: nr,
              inputRef: ur,
              text: nr.query
            }),
            onBuyForYourself: nr.clear,
            ownedPacks: xW,
            startAsGift: "gift" === VW,
            highlightCta: Gr === rr
          }, rr)
        })
      }
      var fW;
      "superRank" === Nr.kind && null !== ZW.superRank && (AW = (0, Sr.jsx)("div", {
        ref: Jr,
        className: Zr()(CW, "StoreDetailView"),
        children: (0, Sr.jsx)(JX, {
          state: ZW.superRank.state,
          daysLeft: ZW.superRankDaysLeft,
          wearer: lW,
          mode: VW,
          giftName: KW,
          busy: LW,
          highlight: "superRank" === Gr,
          purchaseError: Or,
          onBack: () => {
            zr(fn)
          },
          onChooseRecipient: () => {
            zr(fn), jr()
          },
          onAct: () => {
            aW("superRank")
          }
        })
      }));
      const wW = null === AW;
      return wW && !qr && Hr(!0), wW || qr ? (0, Sr.jsxs)(Sr.Fragment, {
        children: [AW, (0, Sr.jsxs)("div", {
          ref: Mr,
          className: CW,
          style: wW ? void 0 : wn,
          onScroll: rr => {
            wW && (Yr.current = rr.currentTarget.scrollTop)
          },
          children: [(0, Sr.jsx)("div", {
            className: "StoreTopRow",
            children: (0, Sr.jsx)(Pg.c, {
              selfName: Xr ? dr.getPlayerName() : "",
              giftRecipient: nr,
              suggestionsVersion: null !== (Wr = null === hr || void 0 === hr ? void 0 : hr.seq) && void 0 !== Wr ? Wr : 0,
              pulseSignal: wW ? ar : 0,
              disabled: LW || !Xr
            })
          }), hr && (0, Sr.jsxs)("div", {
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              cr(null)
            },
            children: [(0, Sr.jsx)(Ig.d, {
              showSignal: hr.seq
            }), qg.c, " ", Vr("store:giftSent", {
              name: hr.name
            })]
          }, hr.seq), !hr && Or && (0, Sr.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: Vr(Or)
          }), EW && UW.claimFailed, (0, Sr.jsx)(eX, {
            layout: ZW,
            hidden: !wW,
            mountAtOnce: null !== Tr.current,
            bundleGift: "gift" === VW ? {
              recipientName: KW,
              lookingUp: "pending" === nr.recipient.status,
              busy: LW,
              onNeedRecipient: jr,
              onSent: rr => {
                (0, yW.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), FW({
                  name: rr,
                  cosmetics: nr.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, qg.r)(mW),
            busy: LW,
            highlightItem: Gr,
            onOpen: function(rr) {
              (0, yW.reportAnalyticsClick)({
                id: "store.item_open",
                value: rr
              }), zr((0, MW.g)(rr))
            },
            onAct: aW,
            onNeedRecipient: jr,
            dailyDropTile: EW && UW.tile,
            rankWearer: lW,
            portrait: zW,
            dealBanner: "self" === VW && null !== rW && (0, Sr.jsx)(Qn, {
              view: rW,
              highlight: Gr,
              scrollSignal: er,
              onScrolledIntoView: () => {
                vr(0)
              }
            })
          }), UW.reveal]
        })]
      }) : AW
    }));
    var hn = or(4269),
      cn = or(11374),
      bn = or(11186),
      Gn = or(5161),
      tn = or(2743),
      en = or(1618),
      In = or(4887),
      vn = or(4991),
      Mn = or(4895),
      Jn = or(5019),
      qn = or(5002),
      Hn = or(5048),
      un = or(4914),
      Tn = or(3875),
      Yn = or(2684),
      sn = or(2785),
      yn = or(2389),
      Pn = or(4984),
      jn = or(4980),
      rS = or(2844),
      WS = or(1174);

    function oS(rr) {
      let {
        show: Wr
      } = rr;
      return Wr ? (0, Sr.jsx)(mS, {}) : null
    }

    function mS() {
      const {
        t: rr
      } = (0, Rr.v)(), {
        followsLeader: Wr,
        partyInformation: or
      } = (0, tn.m)(), {
        loading: xr,
        friends: Vr,
        requests: gr,
        invites: nr,
        sameNetwork: Er
      } = (0, AW.k)(), {
        userContext: Br
      } = (0, Dr.d)(), {
        hideSocialLocationFrom: Nr
      } = (0, wr.s)(["hideSocialLocationFrom"]), Ur = WS.h && (0, Pr.m)(Nr), [zr, pr] = (0, mr.useState)(rS.m);
      (0, mr.useEffect)((() => {
        (0, rS.e)()
      }), []);
      const Kr = gr.map((rr => rr.name)),
        {
          state: Lr,
          recentRequesters: lr
        } = (0, un.m)(),
        Qr = new Map([...("loaded" === Lr.status ? Lr.recentPlayers : []).map((rr => [rr.preview.name, rr])), ...lr.map((rr => [rr.name, rr]))]);
      return (0, Sr.jsx)("div", {
        className: "SocialMenu",
        children: (0, Sr.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, Sr.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Sr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Sr.jsx)(qn.c, {
                label: rr("socialBar:addFriend")
              }), (0, Sr.jsx)(jn.e, {
                analyticsValue: "social_menu"
              }), (0, Sr.jsx)(Pn.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), nr.length > 0 && (0, Sr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Sr.jsx)(qn.c, {
                label: rr("socialBar:invites"),
                meta: nr.length
              }), nr.map((Wr => (0, Sr.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Sr.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Sr.jsx)(Tn.d, {
                    invite: Wr
                  })
                }), (0, Sr.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Sr.jsx)(Tn.g, {
                    invite: Wr
                  })
                }), (0, Sr.jsx)(Xr.n, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Yn.e)(Wr)
                  },
                  analyticsClick: (0, Yn.g)(Wr, !0, "social_menu"),
                  children: "playRequest" === Wr.destination.kind ? rr("general:accept") : rr("general:join")
                }), (0, Sr.jsx)(en.e, {
                  tooltipInner: (0, Sr.jsx)(Sr.Fragment, {
                    children: rr("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Sr.jsx)(Xr.g, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === zr || void 0 === zr ? void 0 : zr.kind) && zr.inviteId === Wr.id,
                    onClick: () => {
                      AW.e.declineInvite(Wr.id)
                    },
                    analyticsClick: (0, Yn.g)(Wr, !1, "social_menu"),
                    children: (0, Sr.jsx)(dr.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, Wr.id)))]
            }), (0, Sr.jsxs)("div", {
              className: Zr()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !xr && 0 === gr.length
              }),
              children: [(0, Sr.jsx)(qn.c, {
                label: (0, Sr.jsxs)(Sr.Fragment, {
                  children: [(0, Sr.jsx)(dr.e, {
                    name: yn.g
                  }), " ", rr("socialBar:requests")]
                }),
                meta: (0, Sr.jsxs)(Sr.Fragment, {
                  children: [gr.length, gr.length === Pr.q && (0, Sr.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: rr("socialBar:limitReached")
                  })]
                })
              }), xr && (0, Sr.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Sr.jsx)(Ar.d, {})
              }), !xr && 0 === gr.length && (0, Sr.jsx)("div", {
                className: "SocialMenuEmpty",
                children: rr("socialBar:noFriendRequests")
              }), !xr && gr.length > 0 && (0, Sr.jsx)("div", {
                className: "PlayerRows",
                children: (0, Sr.jsx)(Cd.c, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [gr],
                  children: gr.map(((Wr, or) => {
                    const mr = Qr.get(Wr.name);
                    return (0, Sr.jsxs)(Mn.h, {
                      playerSocialPreview: Wr,
                      zIndex: gr.length - or,
                      padDefaultFocus: (0, rS.i)(zr, Wr.name, or),
                      status: mr && (0, Sr.jsx)(Hn.d, {
                        gameNameWithVariation: mr.gameNameWithVariation,
                        isPrivateLobby: mr.isPrivateLobby
                      }),
                      children: [(0, Sr.jsx)(en.e, {
                        tooltipInner: (0, Sr.jsx)(Sr.Fragment, {
                          children: rr("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Sr.jsx)(Xr.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            pr((0, rS.g)(Kr, or)), (0, sn.f)(Wr.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Sr.jsx)(dr.e, {
                            name: "check"
                          })
                        })
                      }), (0, Sr.jsx)(en.e, {
                        tooltipInner: (0, Sr.jsx)(Sr.Fragment, {
                          children: rr("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Sr.jsx)(Xr.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            pr((0, rS.g)(Kr, or)), (0, sn.f)(Wr.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Sr.jsx)(dr.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Wr.name}_${Wr.isError}`)
                  }))
                })
              })]
            }), (0, Sr.jsx)(Hn.j, {})]
          }), (0, Sr.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Sr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, Sr.jsx)(qn.c, {
                label: rr("socialBar:party")
              }), (0, Sr.jsx)(In.d, {}), (0, Sr.jsx)(vn.e, {
                title: rr("socialBar:inviteFriendsToParty"),
                players: (0, vn.j)(Vr, or),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), WS.h && !xr && Er.length > 0 && (0, Sr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, Sr.jsx)(qn.c, {
                label: (0, Sr.jsxs)(Sr.Fragment, {
                  children: [(0, Sr.jsx)(dr.e, {
                    name: "wifi"
                  }), " ", rr("socialBar:sameNetwork")]
                }),
                meta: Er.length
              }), (0, Sr.jsx)(Jn.e, {
                players: Er,
                friends: Vr,
                followsLeader: Wr
              })]
            }), (0, Sr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Ur && (0, Sr.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, Sr.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, Sr.jsx)(dr.e, {
                    name: "info-circle"
                  })
                }), (0, Sr.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: rr("socialBar:locationIsHidden")
                })]
              }), (0, Sr.jsx)(qn.c, {
                label: (0, Sr.jsxs)(Sr.Fragment, {
                  children: [(0, Sr.jsx)(dr.e, {
                    name: yn.c
                  }), " ", rr("socialBar:friends")]
                }),
                meta: (0, Sr.jsxs)(Sr.Fragment, {
                  children: [Vr.length, Vr.length >= (0, Pr.b)(Br.getPlayerRanks()) && (0, Sr.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: rr("socialBar:limitReached")
                  })]
                })
              }), xr && (0, Sr.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Sr.jsx)(Ar.d, {})
              }), !xr && 0 === Vr.length && (0, Sr.jsx)("div", {
                className: "SocialMenuEmpty",
                children: rr("socialBar:noFriends")
              }), !xr && Vr.length > 0 && (0, Sr.jsx)("div", {
                className: "PlayerRows",
                children: (0, Sr.jsx)(Cd.c, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [Vr],
                  children: Vr.map(((rr, or) => (0, Sr.jsx)(Mn.h, {
                    playerSocialPreview: rr,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: rr => {
                      AW.e.removeFriendFromState(rr)
                    },
                    zIndex: Vr.length - or,
                    children: (0, Sr.jsx)(Mn.d, {
                      friend: rr,
                      followsLeader: Wr,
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
    var xS = or(4878),
      VS = or(4164),
      ZS = or(2848),
      dS = or(4840),
      RS = or(1871);
    let gS = null,
      XS = 0;
    var nS = or(37512),
      SS = or(1323),
      ES = or(4679);

    function BS(rr) {
      let {
        count: Wr,
        claiming: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return 0 === Wr ? null : (0, Sr.jsx)(Xr.n, {
        className: "SeasonPassClaimAllButton",
        loading: or,
        onClick: () => {
          lZ.d.claimAll().catch((rr => {
            console.error("Failed to claim all season pass rewards", rr)
          }))
        },
        children: mr("seasonPass:claimAll", {
          count: Wr
        })
      })
    }

    function NS(rr) {
      let {
        view: Wr,
        claiming: or,
        tabs: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), {
        userContext: Vr
      } = (0, Dr.d)(), {
        config: gr,
        state: Xr,
        tier: nr,
        xpIntoTier: Er,
        xpForNextTier: Br,
        placeholder: Nr
      } = Wr, Ur = Date.now(), zr = (0, dS.q)(Wr, Ur), pr = nr >= gr.tierCount, Kr = !Nr && zr && !pr && Br > 0, Lr = Br > 0 && !pr ? Math.min(100, Er / Br * 100) : 100, lr = (0, dS.i)(Wr, Ur);
      return (0, Sr.jsxs)("header", {
        className: Zr()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== mr
        }),
        children: [(0, Sr.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Sr.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Sr.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: xr("seasonPass:titleSeason", {
                season: (0, pX.F)(xr, Xr.seasonId)
              })
            }), (0, Sr.jsx)(en.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Sr.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Sr.jsx)("li", {
                  children: xr("seasonPass:infoEarnXp", {
                    xp: nS.d
                  })
                }), (0, Sr.jsx)("li", {
                  children: xr("seasonPass:infoTiers", {
                    xp: gr.xpPerTier,
                    tiers: gr.tierCount
                  })
                }), (0, Sr.jsx)("li", {
                  children: xr("seasonPass:infoTracks")
                }), (0, Sr.jsx)("li", {
                  children: xr("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Sr.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Sr.jsx)(dr.e, {
              name: "hourglass"
            }), " ", zr ? xr("seasonPass:endsIn", {
              time: (0, ES.c)((Wr.endsAtMs - Ur) / 6e4)
            }) : (0, pX.d)(Wr.claimEndsAtMs, xr, Ur)]
          })]
        }), (0, Sr.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Sr.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Sr.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: xr("seasonPass:tier"),
              "aria-label": Nr ? void 0 : `${xr("seasonPass:tier")} ${nr}`,
              children: !Nr && nr
            }), (0, Sr.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Nr ? void 0 : Math.round(Lr),
              "aria-busy": Nr,
              children: [(0, Sr.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Lr}%`
                }
              }), (0, Sr.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!Nr && pr && xr("seasonPass:passComplete"), Kr && xr("seasonPass:xpProgress", {
                  xp: Er,
                  xpForNextTier: Br
                })]
              })]
            }), Kr && (0, Sr.jsxs)(Sr.Fragment, {
              children: [(0, Sr.jsx)(dr.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Sr.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: nr + 1
              })]
            })]
          }), (0, Sr.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [zr && !pr && lr && (0, Sr.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Sr.jsx)(dr.e, {
                name: "angles-up"
              }), " ", xr("seasonPass:xpBoostActive", {
                multiplier: lr.multiplier,
                time: (0, ES.c)(Math.ceil((lr.endsAtMs - Ur) / 6e4))
              })]
            }), zr && !pr && !lr && (0, Sr.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: xr("seasonPass:playToEarn")
            }), Vr.type === SS.c.ANONYMOUS && (0, Sr.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: xr("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Sr.jsx)(BS, {
          count: Wr.claimable.length,
          claiming: or
        }), null !== mr && (0, Sr.jsx)(IV.e, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: xr("seasonPass:title"),
          options: [{
            value: "pass",
            label: xr("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${xr("seasonPass:giftingTab")}`
          }],
          value: mr.value,
          onChange: mr.onChange,
          padTabs: "2"
        })]
      })
    }
    var US = or(4715),
      zS = or(4589),
      DS = or(4702),
      pS = or(37486),
      KS = or(682);
    var LS = or(4717),
      lS = or(4489),
      QS = or(4528),
      FS = or(37520),
      aS = or(4193),
      CS = or(4202);

    function AS(rr) {
      let {
        reward: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), {
        userContext: mr
      } = (0, Dr.d)(), xr = (0, zr.d)(), Vr = mr.getOwnedCosmeticPacks(), Zr = (0, pX.t)(Wr);
      if ("cosmetic" !== Wr.kind || null === Wr.pack || !Vr.includes(Wr.pack) || null === Zr) return null;
      const gr = function(rr, Wr, or) {
        if (0 === Object.keys(or.cosmetics).length) return null === or.emote ? null : (0, aS.v)(rr).includes(or.emote) ? [] : [
          ["emote", (0, aS.p)(rr, or.emote)]
        ];
        const mr = (0, CS.e)(rr.dailyDrop, Wr);
        return (0, aS.r)(or.cosmetics, rr.getPlayerCosmetics(), Wr, ((rr, Wr) => (0, CS.f)(mr, rr, Wr)))
      }(mr, Vr, Zr);
      if (null === gr) return null;
      const nr = 0 === gr.length;
      return (0, Sr.jsxs)(Xr.e, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: nr,
        onClick: () => {
          (0, FS.d)(mr, gr), xr()
        },
        children: [nr && (0, Sr.jsx)(dr.e, {
          name: "check"
        }), or(nr ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    or(4829);

    function fS(rr, Wr, or, mr, xr) {
      const Vr = (0, Sr.jsxs)(Sr.Fragment, {
        children: [(0, Sr.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Sr.jsx)(US.e, {
            reward: or
          })
        }), (0, Sr.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Sr.jsx)("b", {
            children: rr("seasonPass:skipCardTitle", {
              tier: mr
            })
          }), (0, Sr.jsx)("span", {
            children: rr("seasonPass:skipCardDetail", {
              reward: (0, pX.n)(or, rr, Wr)
            })
          })]
        })]
      });
      return (0, Mg.g)(rr("seasonPass:skipTitle"), Vr, xr, "seasonPassSkip")
    }
    async function wS(rr, Wr) {
      const or = await lZ.d.skipToTier(rr, Wr);
      return oW.premiumCurrencyWalletStore.refresh(), null === or && (0, yW.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${rr}:${Wr}`
      }), or
    }
    var OS = or(4820);

    function kS(rr, Wr) {
      (0, NW.usePurchasesAllowed)(), (0, BW.i)();
      const or = Wr && (0, WX.h)(Yr.f.id, Date.now());
      return (0, jd.m)() && (!rr || or)
    }

    function hS(rr) {
      let {
        waitingCount: Wr,
        hasHyperRank: or,
        accruing: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = kS(or, mr), dr = mr && (0, WX.h)(Yr.f.id, Date.now()), gr = (0, OS.h)(Vr && dr);
      if (!Vr) return null;
      const nr = () => {
          (0, JW.c)({
            productId: tg.k.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Er = Zr()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: gr
        });
      return or ? (0, Sr.jsxs)("div", {
        className: Er,
        children: [(0, Sr.jsxs)(Xr.z, {
          className: "SeasonPassHyperUpsellButton",
          onClick: nr,
          children: [qg.c, " ", xr("homePage:giftHyperRank")]
        }), gr && (0, Sr.jsx)(OS.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Sr.jsxs)("div", {
        className: Er,
        children: [Wr > 0 && (0, Sr.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Wr ? xr("seasonPass:hyperRewardWaiting") : xr("seasonPass:hyperRewardsWaiting", {
            count: Wr
          })
        }), (0, Sr.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Sr.jsxs)(Xr.z, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              cS("seasonPass")
            },
            children: [(0, Sr.jsx)(yd.b, {}), " ", xr("homePage:getHyperRank")]
          }), Wr > 0 && (0, Sr.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Wr
          })]
        }), dr && (0, Sr.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Sr.jsxs)(Xr.cb, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: xr("homePage:giftHyperRank"),
            onClick: nr,
            children: [qg.c, gr ? (0, Sr.jsxs)(Sr.Fragment, {
              children: [(0, Sr.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", xr("homePage:giftHyperRank")]
              }), (0, Sr.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", xr("general:gift")]
              })]
            }) : (0, Sr.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", xr("general:gift")]
            })]
          }), gr && (0, Sr.jsx)(OS.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function cS(rr) {
      (0, WX.h)(Yr.f.id, Date.now()) ? (0, JW.c)({
        productId: tg.k.id,
        start: "me",
        source: rr
      }) : (0, MW.n)({
        mode: "self",
        source: rr,
        openItem: "superRank"
      })
    }

    function bS(rr) {
      let {
        reward: Wr,
        rewardKey: or,
        tileState: xr,
        claiming: Vr,
        hasHyperRank: Zr,
        skipPrice: gr,
        confirmedSkipPrice: nr,
        onClaim: Er,
        closePreview: Br,
        reopenPreview: Nr
      } = rr;
      const {
        t: Ur,
        selectedLanguage: zr
      } = (0, Rr.v)(), Dr = (0, NW.usePurchasesAllowed)(), [pr, Kr] = (0, mr.useState)(!1), [Lr, lr] = (0, mr.useState)(null), Qr = (0, mr.useRef)(!1), Fr = (0, mr.useRef)(!0), {
        tier: ar
      } = or;
      (0, mr.useEffect)((() => (Fr.current = !0, () => {
        Fr.current = !1
      })), []), (0, mr.useEffect)((() => {
        null === nr || Qr.current || (Qr.current = !0, Kr(!0), wS(ar, nr).then((rr => {
          Fr.current ? (Kr(!1), lr(rr)) : null !== rr && Mo.i.showMessage({
            translationKey: rr
          })
        })))
      }), [nr, ar]);
      return (0, Sr.jsxs)(Sr.Fragment, {
        children: [(0, Sr.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === xr && (0, Sr.jsx)(AS, {
            reward: Wr
          }), "claimable" === xr && (0, Sr.jsx)(Xr.n, {
            loading: Vr,
            padDefaultFocus: !0,
            onClick: Er,
            children: Ur("seasonPass:claimShort")
          }), (null !== gr || pr) && (0, Sr.jsx)(Xr.n, {
            className: "SeasonPassRewardPreviewSkip",
            loading: pr,
            padDefaultFocus: !0,
            onClick: () => {
              null !== gr && (async rr => {
                Br();
                const or = await fS(Ur, zr.code, Wr, ar, rr);
                Nr(or ? rr : null)
              })(gr)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ar}:${gr}`
            },
            children: (0, Sr.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Ur("seasonPass:skipToTier", {
                tier: ar
              }), (0, Sr.jsx)("span", {
                children: "\xb7"
              }), (0, Sr.jsx)(Fn.e, {
                amount: null !== gr && void 0 !== gr ? gr : nr
              })]
            })
          }), !Zr && Dr && (0, Sr.jsxs)(Xr.z, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Br(), cS("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === Wr.kind ? Wr.id : Wr.kind
            },
            children: [(0, Sr.jsx)(yd.b, {}), " ", Ur("homePage:getHyperRank")]
          })]
        }), null !== Lr && (0, Sr.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Sr.jsx)(dr.e, {
            name: "triangle-exclamation"
          }), " ", Ur(Lr)]
        })]
      })
    }
    let GS = null;

    function tS(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      eS((0, Sr.jsx)(MS, {
        reward: rr,
        rewardKey: Wr,
        confirmedSkipPrice: or
      }))
    }

    function eS(rr) {
      const Wr = WW.NotificationProvider.showCustomPopup({
        body: rr
      });
      GS = Wr, Wr.getResult().finally((() => {
        GS === Wr && (GS = null)
      }))
    }

    function IS() {
      var rr;
      null === (rr = GS) || void 0 === rr || rr.tearDownNotification()
    }
    const vS = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function MS(rr) {
      var Wr;
      let {
        reward: or,
        rewardKey: xr,
        confirmedSkipPrice: Vr
      } = rr;
      const {
        t: gr,
        selectedLanguage: Xr
      } = (0, Rr.v)(), {
        userContext: nr
      } = (0, Dr.d)(), Er = (0, lZ.h)("listen"), Br = "loaded" === Er.status ? Er.view : null, Nr = (0, pX.x)(or), Ur = (0, mr.useMemo)((() => null === Nr ? (0, pX.t)(or) : null), [or, Nr]), {
        tier: zr,
        track: pr
      } = xr, Kr = null !== Br && zr === Br.config.tierCount, Lr = null !== (Wr = null === Br || void 0 === Br ? void 0 : Br.tileState(xr)) && void 0 !== Wr ? Wr : null, lr = (0, LS.f)((0, pX.q)(or));
      return (0, Sr.jsxs)("div", {
        className: Zr()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${pr}`, {
          SeasonPassRewardPreviewFinal: Kr
        }),
        children: [(0, Sr.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Sr.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: gr("seasonPass:previewTier", {
              tier: zr
            })
          }), (0, Sr.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === pr ? (0, Sr.jsx)(yd.b, {}) : (0, Sr.jsx)(dr.e, {
              name: "star"
            }), gr("hyper" === pr ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Kr && (0, Sr.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: gr("seasonPass:finalReward")
          })]
        }), (0, Sr.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, pX.n)(or, gr, Xr.code)
        }), (0, Sr.jsxs)("div", {
          className: Zr()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== lr.src
          }),
          style: null !== lr.src ? {
            "--previewGameArt": `url("${lr.src}")`
          } : void 0,
          children: [null !== Nr && (0, Sr.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Sr.jsx)(lS.e, {
              profileEffect: Nr,
              name: nr.getPlayerName(),
              cosmetics: nr.getPlayerCosmetics()
            })
          }), null !== Ur && (0, Sr.jsx)(HS, {
            outfit: Ur
          }), null === Nr && null === Ur && (0, Sr.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Sr.jsx)(US.e, {
              reward: or
            })
          })]
        }), null !== Br && null !== Lr && "empty" !== Lr && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsxs)("div", {
            className: Zr()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Lr}`),
            children: [(0, Sr.jsx)(dr.e, {
              name: vS[Lr]
            }), JS(gr, Br, xr, Lr, "superGemBonus" === or.kind)]
          }), (0, Sr.jsx)(bS, {
            reward: or,
            rewardKey: xr,
            tileState: Lr,
            claiming: "loaded" === Er.status && Er.claimingKeys.has((0, dS.t)(xr)),
            hasHyperRank: Br.state.hasHyperRank,
            skipPrice: (0, dS.q)(Br) && ("free" === pr || Br.state.hasHyperRank) ? (0, DS.j)(Br.config, Br.state.xp, zr) : null,
            confirmedSkipPrice: Vr,
            onClaim: () => {
              lZ.d.claim(xr)
            },
            closePreview: IS,
            reopenPreview: rr => {
              tS(or, xr, rr)
            }
          })]
        })]
      })
    }

    function JS(rr, Wr, or, mr, xr) {
      let {
        tier: Vr,
        track: Zr
      } = or;
      const dr = "hyper" === Zr && !Wr.state.hasHyperRank;
      switch (mr) {
        case "claimed":
          return rr("seasonPass:claimed");
        case "claimable":
          return rr(xr ? "superGemBonuses:previewClaimable" : "seasonPass:previewClaimable");
        case "needsHyper":
          return rr("seasonPass:previewNeedsHyper");
        default:
          return (0, dS.q)(Wr) ? rr(dr ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Vr
          }) : rr("seasonPass:seasonOver")
      }
    }

    function qS(rr) {
      return void 0 !== rr && !((Wr = rr).endsWith("_none") || Wr === KS.f);
      var Wr
    }

    function HS(rr) {
      let {
        outfit: Wr
      } = rr;
      const {
        userContext: or
      } = (0, Dr.d)(), xr = (0, mr.useRef)(null), {
        previewEmote: Vr,
        playEmote: Zr
      } = (0, QS.b)(), dr = Wr.emote;
      return (0, Sr.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Sr.jsx)(mr.Suspense, {
          fallback: (0, Sr.jsx)(Ar.d, {}),
          children: (0, Sr.jsx)(FX.b, {
            ref: xr,
            framing: "showcase",
            forcedCosmetics: Wr.cosmetics,
            turntableFromYaw: qS(Wr.cosmetics.cape) || qS(Wr.cosmetics.back) ? pS.c.showcase.yaw : null,
            BX: Vr.id,
            emotePlaySeq: Vr.seq,
            onReady: () => {
              var rr, Wr;
              null === (rr = xr.current) || void 0 === rr || rr.resetCamera(), null === (Wr = xr.current) || void 0 === Wr || Wr.setAllCosmetics(or.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== dr && Zr(dr)
            }
          })
        })
      })
    }

    function uS(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: xr
      } = (0, Rr.v)(), {
        config: Vr,
        state: Zr
      } = Wr, dr = Vr.tierCount, gr = (0, dS.q)(Wr) ? (0, DS.j)(Vr, Zr.xp, dr) : null, [nr, Er] = (0, mr.useState)(null), Br = (0, mr.useRef)(!0);
      if ((0, mr.useEffect)((() => (Br.current = !0, () => {
          Br.current = !1
        })), []), null === gr && null === nr) return null;
      return (0, Sr.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Sr.jsx)(en.e, {
          tooltipInner: (0, Sr.jsx)("div", {
            className: "CircleInfoTooltip",
            children: or(Zr.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Sr.jsx)(Xr.n, {
            loading: null !== nr,
            onClick: () => {
              null !== gr && null === nr && (async rr => {
                const Wr = (0, DS.g)(Vr, {
                  tier: dr,
                  track: Zr.hasHyperRank ? "hyper" : "free"
                });
                if (!await fS(or, xr.code, Wr, dr, rr)) return;
                Er(rr);
                const mr = await wS(dr, rr);
                Br.current && Er(null), null !== mr && Mo.i.showMessage({
                  translationKey: mr
                })
              })(gr)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${dr}:${gr}`
            },
            children: (0, Sr.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [or("seasonPass:unlockAll"), (0, Sr.jsx)("span", {
                children: "\xb7"
              }), (0, Sr.jsx)(Fn.e, {
                amount: null !== gr && void 0 !== gr ? gr : nr
              })]
            })
          })
        })
      })
    }
    var TS = or(37524),
      YS = or(6399);
    const sS = {
      display: "none"
    };

    function yS(rr) {
      const [Wr, or] = (0, mr.useState)({
        show: rr,
        key: 0,
        hiddenKeys: []
      });
      Wr.show !== rr && or(rr ? {
        ...Wr,
        show: rr
      } : {
        show: rr,
        key: Wr.key + 1,
        hiddenKeys: [...Wr.hiddenKeys, Wr.key]
      });
      const xr = Wr.hiddenKeys.length > 0;
      return (0, mr.useEffect)((() => {
        if (xr) return (0, Yg.e)((() => {
          or((rr => ({
            ...rr,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [xr]), rr ? {
        keys: [...Wr.hiddenKeys, Wr.key],
        shownKey: Wr.key
      } : {
        keys: Wr.hiddenKeys,
        shownKey: null
      }
    }

    function iS(rr) {
      var Wr, or;
      let {
        view: xr,
        claimingKeys: Vr,
        hyperWaitingCount: dr,
        onClaim: gr,
        hidden: Xr = !1
      } = rr;
      const {
        t: nr
      } = (0, Rr.v)(), Er = (0, mr.useRef)(null), Br = (0, mr.useRef)(null);
      (0, LX.e)(Br);
      const {
        config: Nr,
        tier: Ur,
        xpIntoTier: zr,
        xpForNextTier: pr,
        state: Kr
      } = xr, Lr = (0, Dr.d)().userContext.getOwnedCosmeticPacks(), lr = (0, dS.q)(xr), Qr = kS(Kr.hasHyperRank, lr), Fr = (0, mr.useRef)(!1);
      (0, mr.useLayoutEffect)((() => {
        xr.placeholder || (Fr.current = !1)
      }), [xr.placeholder]);
      const ar = null !== (Wr = null === (or = xr.claimable[0]) || void 0 === or ? void 0 : or.tier) && void 0 !== Wr ? Wr : Math.min(Ur + 1, Nr.tierCount),
        {
          drawn: Cr,
          allDrawn: Ar,
          show: fr,
          showAll: wr
        } = (0, YS.i)(Nr.tierCount, PS, Xr),
        Or = (0, mr.useRef)(null);
      (0, mr.useLayoutEffect)((() => {
        const rr = Er.current;
        if (!Fr.current) {
          const Wr = rr.querySelector(`[data-tier="${ar}"]`).getBoundingClientRect(),
            or = rr.getBoundingClientRect();
          rr.scrollLeft += Wr.left - or.left - .3 * rr.clientWidth, rr.scrollTop += Wr.top - or.top - .3 * rr.clientHeight, Or.current = {
            left: rr.scrollLeft,
            top: rr.scrollTop
          }
        }
        Ar || fr((0, YS.d)(rr, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [ar, xr.placeholder]), (0, mr.useLayoutEffect)((() => {
        if (Ar) return;
        const rr = Er.current;
        return (0, YS.h)(rr, (() => {
          fr((0, YS.d)(rr, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [Ar, fr]), (0, mr.useEffect)((() => {
        const rr = Er.current;

        function Wr(Wr) {
          Fr.current = !0, Math.abs(Wr.deltaY) <= Math.abs(Wr.deltaX) || rr.scrollWidth <= rr.clientWidth || (Wr.preventDefault(), rr.scrollLeft += Wr.deltaY)
        }
        return rr.addEventListener("wheel", Wr, {
          passive: !1
        }), () => {
          rr.removeEventListener("wheel", Wr)
        }
      }), []);
      const kr = pr > 0 ? zr / pr : 1;
      return (0, Sr.jsxs)("div", {
        className: Zr()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Kr.hasHyperRank
        }),
        style: Xr ? sS : void 0,
        children: [(0, Sr.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Sr.jsxs)("div", {
            className: Zr()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Kr.hasHyperRank || Qr
            }),
            ref: Br,
            children: [(0, Sr.jsx)(zS.d, {
              track: "hyper",
              name: nr("seasonPass:hyperTrack"),
              locked: !Kr.hasHyperRank
            }), (0, Sr.jsx)(hS, {
              waitingCount: dr,
              hasHyperRank: Kr.hasHyperRank,
              accruing: lr
            })]
          }), (0, Sr.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Sr.jsx)(zS.d, {
              track: "free",
              name: nr("seasonPass:freeTrack")
            })
          })]
        }), (0, Sr.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Er,
          onPointerDown: () => {
            Fr.current = !0
          },
          onScroll: rr => {
            const Wr = Or.current,
              {
                scrollLeft: or,
                scrollTop: mr
              } = rr.currentTarget;
            Ar || (null === Wr || void 0 === Wr ? void 0 : Wr.left) === or && Wr.top === mr || wr()
          },
          children: (0, Sr.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Nr.tiers.map((rr => {
              const Wr = rr.tier,
                or = function(rr, Wr, or) {
                  if (rr <= Wr) return "reached";
                  return or && rr === Wr + 1 ? "earning" : "locked"
                }(Wr, Ur, lr),
                mr = "earning" === or,
                Zr = Wr === Nr.tierCount;
              return (0, Sr.jsx)(jS, {
                tierRewards: rr,
                final: Zr,
                drawTiles: Zr || Wr >= Cr.from && Wr <= Cr.to,
                nodeState: or,
                progress: mr ? kr : 0,
                freeState: xr.tileState({
                  tier: Wr,
                  track: "free"
                }),
                hyperState: xr.tileState({
                  tier: Wr,
                  track: "hyper"
                }),
                freeClaiming: Vr.has((0, dS.t)({
                  tier: Wr,
                  track: "free"
                })),
                hyperClaiming: Vr.has((0, dS.t)({
                  tier: Wr,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, pX.h)(Nr, {
                  tier: Wr,
                  track: "free"
                }, Lr),
                hyperOwnedSuperGems: (0, pX.h)(Nr, {
                  tier: Wr,
                  track: "hyper"
                }, Lr),
                hasHyperRank: Kr.hasHyperRank,
                onClaim: gr
              }, Wr)
            })), !xr.placeholder && (0, Sr.jsx)(uS, {
              view: xr
            })]
          })
        })]
      })
    }
    const PS = 2;
    const jS = (0, mr.memo)((function(rr) {
      let {
        tierRewards: Wr,
        final: or,
        drawTiles: mr,
        nodeState: xr,
        progress: Vr,
        freeState: dr,
        hyperState: Rr,
        freeClaiming: gr,
        hyperClaiming: Xr,
        freeOwnedSuperGems: nr,
        hyperOwnedSuperGems: Er,
        hasHyperRank: Br,
        onClaim: Nr
      } = rr;
      const {
        tier: Ur
      } = Wr;
      return (0, Sr.jsxs)("div", {
        className: Zr()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: or
        }),
        "data-tier": Ur,
        children: [(0, Sr.jsx)(WE, {
          tier: Ur,
          track: "hyper",
          reward: mr ? Wr.hyper : null,
          tileState: Rr,
          claiming: Xr,
          ownedSuperGems: Er,
          hyperMark: rE(Br, Rr),
          final: or,
          onClaim: Nr
        }), (0, Sr.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Sr.jsx)("span", {
            className: Zr()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === xr
            }),
            children: "earning" === xr && (0, Sr.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * Vr + "%"
              }
            })
          }), (0, Sr.jsx)("span", {
            className: Zr()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === xr
            })
          }), (0, Sr.jsx)(TS.d, {
            tier: Ur,
            state: xr,
            progress: Vr
          })]
        }), (0, Sr.jsx)(WE, {
          tier: Ur,
          track: "free",
          reward: mr ? Wr.free : null,
          tileState: dr,
          claiming: gr,
          ownedSuperGems: nr,
          hyperMark: null,
          final: or,
          onClaim: Nr
        })]
      })
    }));

    function rE(rr, Wr) {
      return rr ? null : "claimed" === Wr ? "bolt" : "padlock"
    }

    function WE(rr) {
      let {
        tier: Wr,
        track: or,
        reward: mr,
        tileState: xr,
        claiming: Vr,
        ownedSuperGems: Zr,
        hyperMark: dr,
        final: gr,
        onClaim: Xr
      } = rr;
      const {
        t: nr
      } = (0, Rr.v)();
      return mr ? (0, Sr.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${or}`,
        children: (0, Sr.jsx)(US.g, {
          reward: mr,
          tileState: xr,
          track: or,
          size: "large",
          onClaim: () => {
            Xr({
              tier: Wr,
              track: or
            })
          },
          claiming: Vr,
          hyperMark: dr,
          ownedSuperGems: Zr,
          onPreview: () => {
            tS(mr, {
              tier: Wr,
              track: or
            })
          },
          children: gr && (0, Sr.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: nr("seasonPass:finalReward")
          })
        })
      }) : (0, Sr.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${or}`
      })
    }
    var oE = or(6383),
      mE = or(4561);

    function xE(rr, Wr) {
      return null === rr ? {
        name: Wr("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : VE(rr)
    }

    function VE(rr) {
      var Wr;
      return {
        name: null !== (Wr = Gg.d[rr].displayName) && void 0 !== Wr ? Wr : rr,
        previewUrl: (0, mE.e)(rr)
      }
    }

    function ZE(rr) {
      let {
        className: Wr,
        onBeforeOpen: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return (0, NW.usePurchasesAllowed)() ? (0, Sr.jsxs)(Xr.n, {
        className: Wr,
        onClick: () => {
          null === or || void 0 === or || or(), (0, MW.n)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Sr.jsx)(dr.e, {
          name: "gift"
        }), " ", mr("store:sendGift")]
      }) : null
    }

    function dE(rr, Wr, or) {
      let mr = null;
      return null !== or && (mr = or.unlocked[Wr] ? 0 : rr.superGems - or.superGems), {
        pack: rr.pack,
        earnedBy: (0, Sr.jsx)(Fn.e, {
          amount: rr.superGems
        }),
        toGo: mr
      }
    }

    function RE(rr, Wr) {
      eS((0, Sr.jsx)(gE, {
        prize: rr,
        accruing: Wr
      }))
    }

    function gE(rr) {
      let {
        prize: {
          pack: Wr,
          earnedBy: or,
          toGo: xr,
          topPlaces: Vr
        },
        accruing: gr
      } = rr;
      const {
        t: Xr
      } = (0, Rr.v)(), nr = xE(Wr, Xr), Er = (0, mr.useMemo)((() => null === Wr ? null : (0, pX.j)(Wr)), [Wr]), Br = function(rr, Wr, or) {
        if (null === Wr) return null;
        if (0 === Wr) return rr("seasonPass:giftingUnlocked");
        return or ? rr("seasonPass:giftingPreviewLocked", {
          superGems: Wr.toLocaleString()
        }) : rr("seasonPass:seasonOver")
      }(Xr, xr, gr);
      return (0, Sr.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Sr.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Sr.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: or
          }), (0, Sr.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Sr.jsx)(dr.e, {
              name: "gift"
            }), Xr("seasonPass:giftingTab")]
          })]
        }), (0, Sr.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: nr.name
        }), (0, Sr.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Er && (0, Sr.jsx)(HS, {
            outfit: Er
          }), null === Er && (0, Sr.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Sr.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== nr.previewUrl && (0, Sr.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: nr.previewUrl,
                alt: "",
                draggable: !1
              }), null === nr.previewUrl && (0, Sr.jsx)(dr.e, {
                name: "crown"
              })]
            })
          })]
        }), null === Wr && (0, Sr.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Xr("seasonPass:giftingUltraCharacterText")
        }), null !== Wr && void 0 !== Vr && (0, Sr.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, Sr.jsx)(CX.e, {
            tier: Gg.d[Wr].tier
          }), Xr("seasonPass:giftingTopPrizeText", {
            places: Vr
          })]
        }), null !== Br && (0, Sr.jsxs)("div", {
          className: Zr()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === xr
          }),
          children: [(0, Sr.jsx)(dr.e, {
            name: 0 === xr ? "check" : "lock"
          }), Br]
        }), 0 !== xr && gr && (0, Sr.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Sr.jsx)(ZE, {
            onBeforeOpen: IS
          })
        })]
      })
    }

    function XE(rr) {
      let {
        config: Wr,
        own: or,
        accruing: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = (0, NW.usePurchasesAllowed)(), Zr = (0, OS.h)(mr && Vr);
      return (0, Sr.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Sr.jsxs)("div", {
          children: [(0, Sr.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Sr.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: xr("seasonPass:giftingExplainerTitle")
            }), (0, Sr.jsx)(en.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Sr.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Sr.jsx)("li", {
                  children: xr("seasonPass:giftingUltraCharacterText")
                }), (0, Sr.jsx)("li", {
                  children: xr("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Sr.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: xr("seasonPass:giftingExplainerText")
          })]
        }), (0, Sr.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Wr.tiers.map(((rr, Wr) => (0, Sr.jsx)(nE, {
            prize: dE(rr, Wr, or),
            accruing: mr
          }, rr.pack))), (0, Sr.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), Wr.topPacks.map(((rr, Wr) => {
            let {
              pack: Vr,
              places: Zr
            } = rr;
            return (0, Sr.jsx)(nE, {
              prize: {
                pack: Vr,
                earnedBy: xr("seasonPass:giftingTopPlaces", {
                  places: Zr
                }),
                toGo: null !== or && void 0 !== or && or.topPacksOwned[Wr] ? 0 : null,
                topPlaces: Zr
              },
              accruing: mr
            }, Vr)
          })), (0, Sr.jsx)(nE, {
            prize: {
              pack: null,
              earnedBy: xr("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: mr
          })]
        }), mr && (0, Sr.jsx)(ZE, {
          className: "SeasonGiftingExplainerCta"
        }), Zr && (0, Sr.jsx)(OS.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function nE(rr) {
      let {
        prize: Wr,
        accruing: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)(), xr = xE(Wr.pack, mr);
      return (0, Sr.jsxs)("button", {
        type: "button",
        className: Zr()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Wr.pack
        }),
        onClick: () => {
          RE(Wr, or)
        },
        children: [(0, Sr.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== xr.previewUrl && (0, Sr.jsx)("img", {
            src: xr.previewUrl,
            alt: "",
            draggable: !1
          }), null === xr.previewUrl && (0, Sr.jsx)(dr.e, {
            name: "crown"
          })]
        }), (0, Sr.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: xr.name
        }), (0, Sr.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Wr.earnedBy
        })]
      })
    }
    var SE = or(6389),
      EE = or(4694),
      BE = or(4494);

    function NE(rr) {
      let {
        leaderboard: Wr,
        config: or,
        accruing: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = (0, oE.e)(Wr), gr = (0, mE.e)((0, SE.e)(or).pack), {
        userContext: Xr
      } = (0, Dr.d)(), nr = (0, SE.i)(or.tiers, Wr.own.superGems, Xr.playerHasRank("developer"), !0 === Wr.totalsForAll) ? Wr.own.superGems : null, Er = or.tiers.length;
      return (0, Sr.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Sr.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: xr("seasonPass:giftingLeaderboard")
        }), 0 === Wr.entries.length && (0, Sr.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: xr("seasonPass:giftingEmpty")
        }), Wr.entries.length > 0 && (0, Sr.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Wr.entries.map((rr => (0, Sr.jsxs)("li", {
            className: Zr()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: rr.isOwn,
              SeasonGiftingRowTop: null !== rr.topPlace
            }),
            children: [(0, Sr.jsx)("span", {
              className: "SeasonGiftingRank",
              children: rr.rank
            }), (0, Sr.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, Sr.jsx)(BE.e, {
                playerSocialPreview: {
                  ...rr.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), !0 === Wr.totalsForAll && (0, Sr.jsx)(zE, {
              topPlace: rr.topPlace,
              config: or,
              accruing: mr
            }), !0 !== Wr.totalsForAll && (0, Sr.jsxs)(Sr.Fragment, {
              children: [1 === rr.topPlace && (0, Sr.jsx)("span", {
                className: "SeasonGiftingRowCrown",
                title: xr("seasonPass:giftingWinsCharacter"),
                "aria-label": xr("seasonPass:giftingWinsCharacter"),
                role: "img",
                children: (0, Sr.jsx)(dr.e, {
                  name: "crown"
                })
              }), null !== rr.topPlace && null !== gr && (0, Sr.jsx)("img", {
                className: "SeasonGiftingRowCape",
                src: gr,
                alt: xr("seasonPass:giftingWinsCape"),
                title: xr("seasonPass:giftingWinsCape"),
                draggable: !1
              })]
            }), (0, Sr.jsx)(DE, {
              superGems: rr.superGems,
              lastTier: Er
            })]
          }, rr.player.name)))
        }), null !== Vr && (0, Sr.jsxs)("div", {
          className: Zr()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === Wr.totalsForAll
          }),
          children: ["number" === typeof Vr && (0, Sr.jsxs)(Sr.Fragment, {
            children: [(0, Sr.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Vr.toLocaleString()
            }), (0, Sr.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: xr("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Vr && (0, Sr.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: xr("seasonPass:giftingYou")
          }), "unranked" === Vr && (0, Sr.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: xr("seasonPass:giftingNotRanked", {
              places: EE.e.toLocaleString()
            })
          }), (0, Sr.jsx)(DE, {
            superGems: nr,
            lastTier: Er
          })]
        })]
      })
    }
    const UE = {
      seasonGifting1GiftBot: "robot"
    };

    function zE(rr) {
      let {
        topPlace: Wr,
        config: or,
        accruing: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = (0, Dr.d)().userContext.getOwnedCosmeticPacks();
      if (null === Wr) return null;
      const gr = [];
      1 === Wr && gr.push({
        key: "ultra",
        name: xr("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: xr("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Xr = [...or.topPacks].sort(((rr, Wr) => rr.places - Wr.places));
      for (const {
          pack: Zr,
          places: dr
        }
        of Xr)
        if (Wr <= dr) {
          var nr;
          const rr = VE(Zr);
          gr.push({
            key: Zr,
            name: rr.name,
            previewUrl: rr.previewUrl,
            icon: null !== (nr = UE[Zr]) && void 0 !== nr ? nr : null,
            prize: {
              pack: Zr,
              earnedBy: xr("seasonPass:giftingTopPlaces", {
                places: dr
              }),
              toGo: Vr.includes(Zr) ? 0 : null,
              topPlaces: dr
            }
          })
        } return (0, Sr.jsx)(Sr.Fragment, {
        children: gr.map((rr => {
          let {
            key: Wr,
            name: or,
            previewUrl: xr,
            icon: Vr,
            prize: Rr
          } = rr;
          return (0, Sr.jsxs)("button", {
            type: "button",
            className: Zr()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === Vr
            }),
            title: or,
            "aria-label": or,
            onClick: () => {
              RE(Rr, mr)
            },
            children: [null !== Vr && (0, Sr.jsx)(dr.e, {
              name: Vr
            }), null === Vr && null !== xr && (0, Sr.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: xr,
              alt: "",
              draggable: !1
            })]
          }, Wr)
        }))
      })
    }

    function DE(rr) {
      let {
        superGems: Wr,
        lastTier: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return null === Wr ? (0, Sr.jsx)(en.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: mr("seasonPass:giftingTotalsHidden", {
          tier: or
        })
      }) : (0, Sr.jsx)(Fn.e, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Wr
      })
    }

    function pE(rr) {
      var Wr, or;
      let {
        config: xr,
        own: Vr,
        accruing: gr
      } = rr;
      const {
        t: Xr
      } = (0, Rr.v)(), nr = null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.superGems) && void 0 !== Wr ? Wr : 0, Er = null !== (or = null === Vr || void 0 === Vr ? void 0 : Vr.unlocked) && void 0 !== or ? or : [], Br = xr.tiers[xr.tiers.length - 1], Nr = null !== Vr && Er.every(Boolean), Ur = Math.min((0, SE.d)(xr.tiers, nr), xr.tiers.length - 1);
      return (0, Sr.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Sr.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Sr.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Xr("seasonPass:giftingYourGifts")
          }), Nr && gr && (0, Sr.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Xr("seasonPass:giftingAllUnlocked")
          }), !gr && (0, Sr.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Xr("seasonPass:seasonOver")
          })]
        }), null !== Vr && (0, Sr.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Xr("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Br.superGems,
          "aria-valuenow": Math.min(nr, Br.superGems),
          "aria-valuetext": Xr("seasonPass:giftingTotalA11y", {
            superGems: nr.toLocaleString()
          })
        }), (0, Sr.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: xr.tiers.map(((rr, Wr) => {
            const or = VE(rr.pack),
              Rr = (0, oE.b)(xr.tiers, Wr, nr);
            return (0, Sr.jsxs)(mr.Fragment, {
              children: [(0, Sr.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Sr.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Rr + "%"
                  }
                }), null !== Vr && Wr === Ur && (0, Sr.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Rr
                  },
                  children: (0, Sr.jsx)(Fn.e, {
                    amount: nr
                  })
                })]
              }), (0, Sr.jsxs)("button", {
                type: "button",
                className: Zr()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Er[Wr]
                }),
                onClick: () => {
                  RE(dE(rr, Wr, Vr), gr)
                },
                children: [(0, Sr.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Sr.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Xr("seasonPass:previewTier", {
                      tier: Wr + 1
                    })
                  }), null !== or.previewUrl && (0, Sr.jsx)("img", {
                    src: or.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Er[Wr] && (0, Sr.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Xr("seasonPass:giftingUnlocked"),
                    children: (0, Sr.jsx)(dr.e, {
                      name: "check"
                    })
                  })]
                }), (0, Sr.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: or.name
                }), (0, Sr.jsx)(Fn.e, {
                  className: "SeasonGiftingRoadAmount",
                  amount: rr.superGems
                })]
              })]
            }, rr.pack)
          }))
        })]
      })
    }

    function KE(rr) {
      let {
        message: Wr,
        onRetry: or
      } = rr;
      const {
        t: mr
      } = (0, Rr.v)();
      return (0, Sr.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, Sr.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: Wr
        }), (0, Sr.jsx)(Xr.e, {
          className: "SeasonPassScreenRetry",
          onClick: or,
          children: mr("seasonPass:retry")
        })]
      })
    }
    var LE = or(6396);

    function lE(rr) {
      let {
        seasonId: Wr,
        config: or,
        accruing: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), {
        state: Vr,
        retry: Zr
      } = (0, LE.d)(Wr, !0), dr = (0, Dr.d)().userContext.getOwnedCosmeticPacks(), gr = "loaded" === Vr.status ? {
        superGems: Vr.leaderboard.own.superGems,
        unlocked: (0, oE.g)(or.tiers, Vr.leaderboard.own.superGems, dr),
        topPacksOwned: or.topPacks.map((rr => {
          let {
            pack: Wr
          } = rr;
          return dr.includes(Wr)
        }))
      } : null;
      return (0, Sr.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Sr.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Vr.status && (0, Sr.jsxs)(Sr.Fragment, {
            children: [(0, Sr.jsx)(pE, {
              config: or,
              own: null,
              accruing: mr
            }), (0, Sr.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, Sr.jsx)(Ar.d, {})
            })]
          }), "error" === Vr.status && (0, Sr.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Sr.jsx)(KE, {
              message: xr("seasonPass:errorLoadGifting"),
              onRetry: Zr
            })
          }), "loaded" === Vr.status && null !== gr && (0, Sr.jsxs)(Sr.Fragment, {
            children: [(0, Sr.jsx)(pE, {
              config: or,
              own: gr,
              accruing: mr
            }), (0, Sr.jsx)(NE, {
              leaderboard: Vr.leaderboard,
              config: or,
              accruing: mr
            })]
          })]
        }), (0, Sr.jsx)(XE, {
          config: or,
          own: gr,
          accruing: mr
        })]
      })
    }

    function QE(rr) {
      let {
        show: Wr
      } = rr;
      const {
        keys: or,
        shownKey: mr
      } = yS(Wr);
      return (0, Sr.jsx)(Sr.Fragment, {
        children: or.map((rr => (0, Sr.jsx)(FE, {
          show: rr === mr
        }, rr)))
      })
    }

    function FE(rr) {
      let {
        show: Wr
      } = rr;
      const {
        t: or
      } = (0, Rr.v)(), xr = (0, lZ.h)();
      (0, mr.useEffect)((() => Wr ? IS : void 0), [Wr]);
      const [Vr, Zr] = (0, ZS.g)((rr => {
        (0, yW.reportAnalyticsClick)({
          id: "season_pass.open",
          value: rr
        })
      })), {
        userContext: dr
      } = (0, Dr.d)(), gr = "loaded" === xr.status ? xr.view : "noSeason" === xr.status ? null : function(rr) {
        var Wr;
        let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const mr = (0, wX.B)(or),
          xr = (0, RS.j)(mr);
        if (null === xr) return null;
        if ((null === (Wr = gS) || void 0 === Wr ? void 0 : Wr.config) !== xr || gS.state.hasHyperRank !== rr || XS !== (0, wX.i)()) {
          XS = (0, wX.i)();
          const Wr = {
            seasonId: xr.seasonId,
            seasonNumber: xr.seasonNumber,
            xp: 0,
            endsInMs: xr.endsAtMs - mr,
            claimEndsInMs: xr.endsAtMs + xr.claimGraceMs - mr,
            hasHyperRank: rr,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          gS = {
            ...(0, dS.g)(xr, Wr, or),
            claimable: [],
            placeholder: !0
          }
        }
        return gS
      }(dr.getPlayerRanks().includes("hyper"));
      return (0, Sr.jsxs)("div", {
        className: "SeasonPassScreen",
        style: Wr ? void 0 : sS,
        children: [null === gr && "loading" === xr.status && (0, Sr.jsx)(Ar.d, {}), null === gr && "error" === xr.status && (0, Sr.jsx)(aE, {}), "noSeason" === xr.status && (0, Sr.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Sr.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, pX.g)(or)
          })
        }), null !== gr && (0, Sr.jsx)(AE, {
          show: Wr,
          view: gr,
          claimingKeys: "loaded" === xr.status ? xr.claimingKeys : CE,
          loadFailed: "error" === xr.status,
          tab: Vr,
          onTabChange: Zr
        })]
      })
    }

    function aE() {
      const {
        t: rr
      } = (0, Rr.v)();
      return (0, Sr.jsx)(KE, {
        message: rr("seasonPass:errorLoad"),
        onRetry: () => {
          lZ.d.retry()
        }
      })
    }
    const CE = new Set;

    function AE(rr) {
      let {
        show: Wr,
        view: or,
        claimingKeys: xr,
        loadFailed: Vr,
        tab: dr,
        onTabChange: Rr
      } = rr;
      const gr = or.config.gifting,
        Xr = null !== gr && "gifting" === dr,
        nr = or.config.tiers.filter((rr => "needsHyper" === or.tileState({
          tier: rr.tier,
          track: "hyper"
        }))).length,
        Er = xr.size > 0,
        {
          keys: Br,
          shownKey: Nr
        } = yS(!Xr && !Vr);
      return (0, Sr.jsxs)("div", {
        className: Zr()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Xr,
          SeasonPassScreenPlaceholder: or.placeholder
        }),
        children: [(0, Sr.jsx)(NS, {
          view: or,
          claiming: Er,
          tabs: null !== gr ? {
            value: dr,
            onChange: Rr
          } : null
        }), Xr && (0, Sr.jsx)(lE, {
          seasonId: or.state.seasonId,
          config: gr,
          accruing: (0, dS.q)(or)
        }, or.state.seasonId), !Xr && Vr && (0, Sr.jsx)(aE, {}), Br.map((rr => {
          const Vr = !Wr || rr !== Nr;
          return (0, Sr.jsxs)(mr.Fragment, {
            children: [(0, Sr.jsx)(iS, {
              view: or,
              claimingKeys: xr,
              hyperWaitingCount: nr,
              onClaim: fE,
              hidden: Vr
            }), (0, Sr.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: Vr ? sS : void 0,
              children: [(0, Sr.jsx)(BS, {
                count: or.claimable.length,
                claiming: Er
              }), (0, Sr.jsx)(hS, {
                waitingCount: nr,
                hasHyperRank: or.state.hasHyperRank,
                accruing: (0, dS.q)(or)
              })]
            })]
          }, rr)
        }))]
      })
    }

    function fE(rr) {
      lZ.d.claim(rr).catch((rr => {
        console.error("Failed to claim season pass reward", rr)
      }))
    }
    var wE = or(3830),
      OE = or(37530),
      kE = or(5346),
      hE = or(37536);
    const cE = (0, or(4133).d)() ? {
        Label: (0, mr.lazy)((() => Promise.all([or.e(281), or.e(313), or.e(280), or.e(293), or.e(314), or.e(312)]).then((() => or(42309))).then((rr => ({
          default: rr.AchievementsTabLabel
        }))))),
        Shown: (0, mr.lazy)((() => Promise.all([or.e(281), or.e(313), or.e(280), or.e(293), or.e(314), or.e(312)]).then((() => or(42309))).then((rr => ({
          default: rr.AchievementsTabShown
        }))))),
        Body: (0, mr.lazy)((() => Promise.all([or.e(281), or.e(313), or.e(280), or.e(293), or.e(314), or.e(312)]).then((() => or(42309)))))
      } : null,
      bE = rr => {
        let {
          action: Wr,
          padAction: or
        } = rr;
        const {
          isTouchScreen: mr
        } = (0, wr.s)(["isTouchScreen"]), xr = (0, Ox.v)();
        return mr && !xr ? null : (0, Sr.jsx)(lx.e, {
          className: "EverythingMenuTabKey",
          noaAction: Wr,
          padHidesKey: !0,
          padMenuShortcut: or
        })
      },
      GE = (0, mr.memo)((function() {
        const {
          t: rr
        } = (0, Rr.v)(), {
          gameState: Wr,
          openEverythingMenuName: or,
          crosshairGameView: Vr,
          everythingMenuOverLoadingScreen: dr
        } = (0, wr.s)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: gr
        } = (0, Dr.d)(), nr = (0, lZ.k)(), Er = (0, NW.usePurchasesAllowed)(), Br = (0, MW.J)(), {
          view: Nr
        } = (0, Io.y)(), Ur = "dot" === Br || null === Br && "ready" === (null === Nr || void 0 === Nr ? void 0 : Nr.kind), zr = (rr, Wr) => (0, Sr.jsx)(bE, {
          action: rr,
          padAction: Wr
        }), [pr, Kr] = (0, mr.useState)(null), [Lr, Qr] = (0, mr.useState)(null), Fr = (0, mr.useRef)(null), ar = (0, mr.useRef)(null);
        (0, mr.useEffect)((() => {
          var rr;
          const Wr = null === (rr = ar.current) || void 0 === rr ? void 0 : rr.querySelector(".EverythingMenuTabActive");
          null === Wr || void 0 === Wr || Wr.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [or]);
        const Cr = {
            ..."inGame" === Wr ? {} : (0, Xr.lb)({
              focusOnClick: !1
            }),
            ...CZ.i
          },
          Ar = rr => {
            const Wr = (0, AZ.f)((Wr => {
              (0, Xr.hb)(Wr.currentTarget), wr.d.set({
                openEverythingMenuName: rr
              })
            }), "pointerup");
            return {
              ...Cr,
              onPointerDown: rr => {
                Cr.onPointerDown(rr), Wr.onPointerDown(rr)
              },
              onPointerUp: rr => {
                Cr.onPointerUp(rr), Wr.onPointerUp(rr)
              },
              onClick: Wr.onClick
            }
          },
          fr = cE && (0, Sr.jsx)("div", {
            ...Ar(xo.w),
            "data-pad-tab": !0,
            "data-pad-selected": or === xo.w ? "true" : void 0,
            className: Zr()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: or === xo.w
            }),
            children: (0, Sr.jsx)(mr.Suspense, {
              fallback: null,
              children: (0, Sr.jsx)(cE.Label, {})
            })
          }),
          Or = null !== or;
        (0, mr.useEffect)((() => {
          or === xo.o.CUSTOMISATION ? (0, yW.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, wE.d)()
          }) : null === or && wr.d.get("everythingMenuOverLoadingScreen") && wr.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [or]);
        const kr = or !== xo.o.COSMETIC_SHOP && !Vr,
          hr = or === xo.o.SHOP;
        async function br() {
          await async function() {
            if (!pr) return;
            await pr(), Kr(null)
          }(), wr.d.set({
            openEverythingMenuName: null
          })
        }
        const Gr = (0, mr.useRef)(null),
          tr = (0, mr.useCallback)((() => null !== Gr.current && (0, bn.f)(Gr.current)), []);

        function er() {
          tr() || br()
        }(0, mr.useEffect)((() => (0, wg.H)(tr)), [tr]);
        const Ir = (0, mr.useMemo)((() => "inGame" === Wr ? {
            text: rr("settingsMenu:exitGame"),
            onClick: () => {
              (0, cn.d)()
            }
          } : (0, cr.isDiscordClient)() ? {
            text: rr("settingsMenu:exitGame"),
            onClick: () => {
              mo.bloxdSdkManager.discordActivity().then((rr => {
                rr.exit("User exited the game")
              }))
            }
          } : null), [Wr, rr]),
          vr = Or && !Vr,
          Mr = "inGame" !== Wr,
          Jr = vr && Mr,
          qr = Mr || or === xo.w;
        (0, mr.useLayoutEffect)((() => {
          if (Jr) return wr.d.set({
            menuCoversPage: !0
          }), () => {
            wr.d.set({
              menuCoversPage: !1
            })
          }
        }), [Jr]);
        const Hr = (0, mr.useRef)(null),
          ur = vr && !(0, wg.k)(or) && "inGame" === Wr;
        (0, OE.d)(Hr, ur, ".EverythingMenuBackButton", "leave"), (0, OE.d)(Hr, ur, ".EverythingMenuBody", "menu");
        const Tr = (0, Sr.jsx)("div", {
          className: Zr()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== Lr
          }),
          onClick: er,
          children: (0, Sr.jsx)(Xr.k, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, Sr.jsx)(fZ.b, {
          showing: Or,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: hr,
          doGameplayStartStopOnShow: "inGame" === Wr,
          children: (0, Sr.jsx)(OZ.c, {
            className: Zr()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: dr
            }),
            show: vr,
            children: (0, Sr.jsx)(wZ.c, {
              close: er,
              togglePointerLock: !1,
              closeClassnameList: null !== Lr ? Xg : void 0,
              closeOnPressBackground: Sg,
              children: (0, Sr.jsxs)("div", {
                className: "EverythingMenu",
                ref: Hr,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": qr ? "1" : "0.85"
                },
                children: [!(0, wg.k)(or) && (0, Sr.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, Sr.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [Ir && (0, Sr.jsx)(Xr.b, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: Ir.onClick,
                      children: Ir.text
                    }), (0, Sr.jsx)(xS.j, {}), Or && Er && (0, Sr.jsx)("div", {
                      ...Cr,
                      className: "EverythingMenuWallet",
                      title: rr("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, MW.n)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, Sr.jsx)(hn.f, {})
                    })]
                  }), (0, Sr.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: ar,
                    "data-pad-tabs": "1",
                    children: [(0, Sr.jsxs)("div", {
                      ...Ar(xo.o.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": or === xo.o.SETTINGS ? "true" : void 0,
                      className: Zr()("EverythingMenuTab", {
                        EverythingMenuTabActive: or === xo.o.SETTINGS
                      }),
                      children: [rr("general:settings"), zr("OpenSettings", "pause")]
                    }), (0, Sr.jsxs)("div", {
                      ...Ar(xo.o.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": or === xo.o.CUSTOMISATION ? "true" : void 0,
                      className: Zr()("EverythingMenuTab", {
                        EverythingMenuTabActive: or === xo.o.CUSTOMISATION
                      }),
                      children: [rr("general:player"), zr("OpenCharacterCustomization")]
                    }), lr.featureFlags.useSocialFeatures && (0, Sr.jsxs)("div", {
                      ...Ar(xo.o.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": or === xo.o.SOCIAL ? "true" : void 0,
                      className: Zr()("EverythingMenuTab", {
                        EverythingMenuTabActive: or === xo.o.SOCIAL
                      }),
                      ...(0, yW.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, or === xo.o.SOCIAL),
                      children: [rr("socialBar:social"), (0, Sr.jsx)(VS.d, {})]
                    }), nr && (0, Sr.jsx)("div", {
                      ...Ar(xo.o.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": or === xo.o.SEASON_PASS ? "true" : void 0,
                      className: Zr()("EverythingMenuTab", {
                        EverythingMenuTabActive: or === xo.o.SEASON_PASS
                      }),
                      children: (0, pX.F)(rr, nr.seasonId)
                    }), fr && cE && (0, Sr.jsx)(mr.Suspense, {
                      fallback: fr,
                      children: (0, Sr.jsx)(cE.Shown, {
                        children: fr
                      })
                    }), (0, Io.p)(Nr) && (0, Sr.jsxs)("div", {
                      ...Ar(xo.o.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": or === xo.o.COSMETIC_SHOP ? "true" : void 0,
                      className: Zr()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: or === xo.o.COSMETIC_SHOP
                      }),
                      children: [(0, Sr.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: rr("store:title")
                      }), "new" === Br && (0, Sr.jsx)(KX, {}), Ur && (0, Sr.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Wr && (0, Sr.jsxs)("div", {
                      ...Ar(xo.o.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": or === xo.o.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Zr()("EverythingMenuTab", {
                        EverythingMenuTabActive: or === xo.o.LOBBY_LEADERBOARD
                      }),
                      children: [rr("general:lobby"), zr("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, Sr.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Tr
                  })]
                }), (0, wg.k)(or) && null === Lr && Tr, (0, wg.k)(or) && null !== Lr && (0, xr.createPortal)(Tr, Lr), (0, Sr.jsxs)("div", {
                  ref: Gr,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, Sr.jsx)(pZ, {
                    show: or === xo.o.SETTINGS,
                    setBeforeResumeCallback: Kr
                  }), (0, Sr.jsx)(aZ, {
                    show: or === xo.o.CUSTOMISATION
                  }), (0, Sr.jsx)(tR.Provider, {
                    value: Qr,
                    children: (0, Sr.jsx)(mr.Suspense, {
                      fallback: null,
                      children: (0, Sr.jsx)(Qg, {
                        show: or === xo.o.SHOP
                      })
                    })
                  }), (0, Sr.jsx)(cg, {
                    show: or === xo.o.LOBBY_LEADERBOARD
                  }), Er && (0, Sr.jsx)(kn, {
                    show: or === xo.o.COSMETIC_SHOP
                  }), !Er && (0, Sr.jsx)(zn, {
                    show: or === xo.o.COSMETIC_SHOP
                  }), (0, Sr.jsx)(oS, {
                    show: or === xo.o.SOCIAL
                  }), (0, Sr.jsx)(QE, {
                    show: or === xo.o.SEASON_PASS
                  }), cE && or === xo.w && (0, Sr.jsx)(mr.Suspense, {
                    fallback: null,
                    children: (0, Sr.jsx)(cE.Body, {})
                  })]
                }), (0, Sr.jsx)(mr.Suspense, {
                  fallback: null,
                  children: (0, Sr.jsx)(hE.g, {})
                }), !(0, lr.isMobileApp)() && (0, kE.k)() && (0, kZ.g)(gr.getPlayerRanks()) && (0, Sr.jsx)(OZ.c, {
                  ref: Fr,
                  className: Zr()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: hr
                  }),
                  show: kr,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Sr.jsx)(Gn.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Fr
                    },
                    showing: Or && kr,
                    verticalAlign: "center",
                    horizontalAlign: hr ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37495: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Br,
      f: () => Ur
    });
    or(37502);
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1329),
      dr = or(1733),
      Rr = or(4262),
      gr = or(1644),
      Xr = or(3894),
      nr = or(4583),
      Sr = or(2873),
      Er = or(1425);

    function Br(rr) {
      let {
        endsAt: Wr,
        className: or,
        children: mr
      } = rr;
      return (0, Er.jsxs)("span", {
        className: Vr()("NewPlayerDealClock", or),
        children: [(0, Er.jsx)(gr.e, {
          name: "hourglass"
        }), (0, Er.jsx)(Rr.d, {
          toTime: Wr
        }), mr]
      })
    }

    function Nr(rr) {
      let {
        offered: Wr,
        needsLogin: or,
        busy: mr,
        highlight: xr,
        lit: Rr,
        onBuy: gr
      } = rr;
      const {
        t: Br
      } = (0, Zr.v)(), {
        pack: Nr
      } = Wr, Ur = (0, nr.f)(Wr.package);
      return (0, Er.jsxs)("div", {
        className: Vr()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: xr
        }),
        children: [(0, Er.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Rr && (0, Er.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Er.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Er.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Er.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Er.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Er.jsx)("img", {
            src: Sr.e[Wr.tier],
            alt: "",
            draggable: !1
          }), (0, Er.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Br("newPlayerDeal:tag")
          })]
        }), (0, Er.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Er.jsx)(Xr.e, {
            className: "NewPlayerDealPackAmount",
            amount: Nr.gems
          }), (0, Er.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Br("newPlayerDeal:split", {
              usual: Nr.usualGems.toLocaleString(),
              bonus: (Nr.gems - Nr.usualGems).toLocaleString()
            })
          })]
        }), (0, Er.jsx)(dr.n, {
          className: "NewPlayerDealBuy",
          loading: mr,
          onClick: gr,
          ariaLabel: Br("newPlayerDeal:buyLabel", {
            amount: Nr.gems.toLocaleString(),
            price: Ur
          }),
          children: Br(or ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Ur
          })
        })]
      })
    }

    function Ur(rr) {
      let {
        view: Wr,
        needsLogin: or,
        busy: xr,
        highlight: dr,
        lit: Rr = !1,
        limitBelow: gr = !0,
        onBuy: Xr
      } = rr;
      const {
        t: nr
      } = (0, Zr.v)();
      return (0, Er.jsxs)("div", {
        className: Vr()("NewPlayerDealPacks", Wr.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Wr.packs.map(((rr, Wr) => (0, Er.jsxs)(mr.Fragment, {
          children: [Wr > 0 && (0, Er.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Er.jsx)("i", {})
          }), (0, Er.jsx)(Nr, {
            offered: rr,
            needsLogin: or,
            busy: xr,
            highlight: dr === rr.pack.packageId,
            lit: Rr,
            onBuy: () => {
              Xr(rr)
            }
          })]
        }, rr.pack.packageId))), gr && (0, Er.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Er.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: nr("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37506: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => lr,
      e: () => Fr
    });
    or(37502);
    var mr = or(4355),
      xr = or(1776),
      Vr = or(4341),
      Zr = or(4398),
      dr = or(4427),
      Rr = or(4369),
      gr = or(1329),
      Xr = or(1604),
      nr = or(1267),
      Sr = or(1733),
      Er = or(1644),
      Br = or(3894),
      Nr = or(4276),
      Ur = or(4236),
      zr = or(4241),
      Dr = or(4250),
      pr = or(1425);
    const Kr = new dr.d(Rr.getBillingClient, Rr.addPurchaseRecordListener);

    function Lr(rr, Wr) {
      null !== rr && (0, Ur.n)(rr) || ((0, xr.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Wr.pack.packageId}`
      }), null !== rr && (0, Ur.s)(rr), lr(Wr.pack.gems))
    }

    function lr(rr) {
      Xr.NotificationProvider.showCustomPopup({
        body: Wr => (0, pr.jsx)(Qr, {
          gems: rr,
          close: Wr
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Qr(rr) {
      let {
        gems: Wr,
        close: or
      } = rr;
      const {
        t: mr
      } = (0, gr.v)();
      return (0, pr.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, pr.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, pr.jsx)(Er.e, {
            name: "circle-check"
          }), (0, pr.jsx)(Br.e, {
            amount: Wr
          }), (0, pr.jsx)("span", {
            children: mr("newPlayerDeal:added")
          })]
        }), (0, pr.jsx)(Sr.n, {
          className: "NewPlayerDealAddedOk",
          onClick: or,
          children: mr("general:ok")
        })]
      })
    }

    function Fr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: or
      } = (0, nr.d)(), xr = (rr, or) => {
        Wr(), (0, Vr.e)(rr, or, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: dr,
        notice: gr,
        buy: Xr
      } = (0, Zr.e)(xr), Sr = (0, Rr.usePageBillingEligible)(or), Er = (0, zr.j)(), Br = null === Er ? !Sr : Er.guest && !or.isLoggedIn();
      return {
        purchaseUnderWay: dr,
        notice: gr,
        needsLogin: Br,
        buyPack: function(Wr, Vr) {
          (0, Ur.z)("new_player_deal.buy", (0, Dr.d)(Wr.arm, rr, Vr.pack.packageId)), null === Er ? Xr(function(rr) {
            return {
              sku: rr.pack.packageId,
              tier: rr.tier,
              amount: rr.pack.gems,
              bonusPercent: 0,
              package: rr.package
            }
          }(Vr), null, "newPlayerDeal", {
            followPending: !1
          }).then((rr => {
            ! function(rr, Wr, or) {
              const xr = (0, Ur.e)(Wr);
              switch (rr.kind) {
                case "completed":
                  Lr(xr, or);
                  break;
                case "pending":
                case "blocked":
                  Kr.followForPage(rr.intentId, (() => {
                    Nr.premiumCurrencyWalletStore.refresh(), Lr(xr, or)
                  }));
                  break;
                case "unknownPackage":
                  (0, Ur.H)(Wr, null);
                  break;
                case "failed":
                  rr.errorKey === mr.c.newPlayerDealUnavailable && (0, Ur.H)(Wr, null)
              }
            }(rr, or, Vr)
          })) : Br ? xr(Vr.pack.packageId, null) : Lr((0, Ur.e)(or), Vr)
        }
      }
    }
  },
  7106: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1644),
      Zr = or(1743),
      dr = or(4717),
      Rr = or(773),
      gr = or(4683),
      Xr = or(5864),
      nr = or(1425);

    function Sr(rr) {
      let {
        game: Wr
      } = rr;
      const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
        mr = (0, gr.g)(Wr, or),
        Sr = (0, dr.f)(mr),
        Er = void 0 !== Sr.blurhash;
      return (0, nr.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Sr.isLoading && !Er && (0, nr.jsx)(Zr.d, {
          loaderType: "Secondary"
        }), !Sr.failed && (null !== Sr.src || Er) && (0, nr.jsx)("div", {
          className: xr()("SchematicImage", Xr.h, {
            SchematicImageFadeIn: Sr.fadeIn && !Er
          }),
          style: (0, Xr.d)(Sr),
          children: (0, nr.jsx)(Xr.b, {
            image: Sr
          })
        }), Sr.failed && (0, nr.jsx)("div", {
          className: "SchematicImageError",
          children: (0, nr.jsx)(Vr.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7204: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ur
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(7172),
      dr = or(1743),
      Rr = or(1329),
      gr = or(5513),
      Xr = or(5642),
      nr = or(1644),
      Sr = or(5515),
      Er = or(7210),
      Br = or(7218),
      Nr = or(1425);

    function Ur(rr) {
      let {
        folderName: Wr,
        onTexturePackUpdated: xr,
        disabled: Ur = !1,
        maxFileSizeMb: zr,
        packOwner: Dr
      } = rr;
      const {
        t: pr
      } = (0, Rr.v)(), [Kr, Lr] = (0, mr.useState)(!1), [lr, Qr] = (0, mr.useState)(null), [Fr, ar] = (0, mr.useState)(null), Cr = (0, mr.useRef)(null);
      async function Ar(rr) {
        Lr(!0);
        try {
          const Wr = await (0, gr.p)(rr);
          if ("customGame" === Dr && (0, Xr.j)(Wr)) return void Qr(pr(Xr.b));
          if (void 0 !== zr) {
            const rr = JSON.stringify(Wr).length / 1048576;
            if (rr > zr) return void Qr(pr("customTexturePack:packTooBig", {
              size: rr.toFixed(1),
              max: zr
            }))
          }
          Qr(null), ar(null), xr(Wr), Cr.current = Wr,
            function(rr, Wr) {
              const mr = rr.modelOverrides;
              mr && Promise.all([or.e(267), or.e(266)]).then((() => or(37617))).then((or => {
                let {
                  packDisplayName: xr,
                  refusedPackModels: Vr,
                  packModelSummary: Zr
                } = or;
                const dr = xr(rr.metaData);
                Wr(Zr(dr, Vr(dr, mr, !1)))
              })).catch((rr => {
                console.error("Checking the texture pack's models failed:", rr)
              }))
            }(Wr, (rr => {
              Cr.current === Wr && ar(rr)
            }))
        } catch (Wr) {
          if (Wr instanceof Sr.b) {
            const rr = "customTexturePack:invalidPack" !== Wr.translationKey || (0, Br.d)() ? Wr.translationKey : "customTexturePack:invalidPackZip";
            Qr((0, Er.i)(pr, rr, Wr.params))
          } else console.error("Couldn't read the texture pack", Wr), Qr(pr("customTexturePack:errorTitle"))
        } finally {
          Lr(!1)
        }
      }
      const {
        getRootProps: fr,
        getInputProps: wr,
        isDragActive: Or,
        open: kr
      } = (0, Zr.e)({
        onDrop: Ar,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ur
      });
      return (0, Nr.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Nr.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [pr("settingsMenu:customTextureWarning"), ".", (0, Nr.jsx)("br", {}), pr("settingsMenu:viewDocumentation"), ":", " ", (0, Nr.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), lr && (0, Nr.jsxs)("div", {
          className: "CustomTextureError",
          children: [pr("general:error"), ": ", lr]
        }), Fr && (0, Nr.jsx)("div", {
          className: "CustomTextureError",
          children: Fr
        }), (0, Nr.jsxs)("div", {
          ...fr({
            className: Vr()("CustomTextureFolderUpload", {
              ActiveDrag: Or,
              Disabled: Ur
            })
          }),
          children: [(0, Nr.jsx)("input", {
            ...wr({
              webkitdirectory: "true"
            })
          }), Kr && (0, Nr.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Nr.jsx)(dr.d, {})
          }), !Kr && !Or && Wr && (0, Nr.jsxs)(Nr.Fragment, {
            children: [(0, Nr.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Nr.jsx)(nr.e, {
                name: "folder-image"
              })
            }), (0, Nr.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Wr
            })]
          }), !Kr && (Or || !Wr) && (0, Nr.jsxs)(Nr.Fragment, {
            children: [(0, Nr.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Nr.jsx)(nr.e, {
                name: "up-from-bracket"
              })
            }), (0, Nr.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: pr((0, Br.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Kr && (0, Nr.jsx)(Br.c, {
            disabled: Ur,
            openFolderPicker: kr,
            onFiles: rr => {
              Ar(rr)
            }
          })]
        })]
      })
    }
  },
  7218: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      d: () => gr
    });
    var mr = or(68),
      xr = or(1733),
      Vr = or(1329),
      Zr = or(103),
      dr = or(5465),
      Rr = or(1425);

    function gr() {
      return !(0, Zr.isMobile)()
    }

    function Xr(rr) {
      let {
        disabled: Wr,
        openFolderPicker: or,
        onFiles: Zr
      } = rr;
      const {
        t: Xr
      } = (0, Vr.v)(), nr = (0, mr.useRef)(null);
      return (0, Rr.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Rr.jsx)("input", {
          ref: nr,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(rr) {
            const Wr = Array.from(rr.target.files);
            rr.target.value = "", Zr(Wr)
          }
        }), gr() && (0, Rr.jsx)(xr.e, {
          disabled: Wr,
          onClick: or,
          children: Xr("general:chooseFolder")
        }), (0, Rr.jsx)(xr.e, {
          disabled: Wr,
          onClick: () => {
            (0, dr.g)(nr.current)
          },
          children: Xr("general:chooseZip")
        })]
      })
    }
  },
  7198: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Br,
      d: () => Nr
    });
    var mr = or(5513),
      xr = or(2670),
      Vr = or(68),
      Zr = or(1247),
      dr = or.n(Zr),
      Rr = or(1743),
      gr = or(5505),
      Xr = or(1604),
      nr = or(7204),
      Sr = or(7224),
      Er = or(1425);

    function Br() {
      var rr;
      const [, Wr] = (0, Vr.useReducer)((rr => rr + 1), 0);

      function or(rr) {
        gr.c.setFromJson(rr, "player");
        const or = gr.c.saveTexturePack(),
          mr = gr.c.toJson();
        or.then((rr => {
          rr && (0, Sr.b)(mr)
        })), Wr()
      }
      async function Zr(rr) {
        if (gr.c.getId() !== rr.metaData.id) {
          if (gr.c.getId() === xr.p.CUSTOM && gr.c.getFromFolderName()) {
            const rr = Xr.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await rr.getResult()) return
          }
          or(rr)
        }
      }
      const dr = mr.b,
        Rr = [dr, ...Object.values(xr.p).filter((rr => rr !== dr))];
      return (0, Er.jsx)(Er.Fragment, {
        children: (0, Er.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Er.jsx)("div", {
            className: "TexturePackList",
            children: Rr.map((rr => (0, Er.jsx)(Nr, {
              id: rr,
              isSelected: rr === gr.c.getId(),
              setSelected: Zr
            }, rr)))
          }), gr.c.getId() === xr.p.CUSTOM && (0, Er.jsx)(nr.b, {
            folderName: null !== (rr = gr.c.getFromFolderName()) && void 0 !== rr ? rr : null,
            onTexturePackUpdated: function(rr) {
              or(rr)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Nr(rr) {
      let {
        id: Wr,
        isSelected: or,
        setSelected: Zr,
        disabled: gr = !1
      } = rr;
      const [Xr, nr] = (0, Vr.useState)(!0), [Sr, Br] = (0, Vr.useState)(""), [Nr, Ur] = (0, Vr.useState)(""), [zr, Dr] = (0, Vr.useState)(""), pr = (0, Vr.useRef)({});
      return (0, Vr.useEffect)((() => {
        (0, mr.m)(Wr).then((rr => {
          var Wr;
          rr && (pr.current = rr, nr(!1), Br(pr.current.metaData.name), Ur(pr.current.metaData.author), Dr(null !== (Wr = pr.current.metaData.previewImage) && void 0 !== Wr ? Wr : ""))
        })).catch((rr => {
          console.warn(`Failed to fetch texture pack ${Wr}`, rr)
        }))
      }), [Wr]), (0, Er.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": gr || void 0,
        className: dr()("TexturePack", {
          Selected: or,
          Custom: Wr === xr.p.CUSTOM,
          Disabled: gr
        }),
        onClick: () => {
          Xr || gr || Zr(pr.current)
        },
        children: [(0, Er.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: zr ? `url(${zr})` : void 0
          }
        }), Xr && (0, Er.jsx)("div", {
          className: "TexturePackName",
          children: (0, Er.jsx)(Rr.d, {})
        }), !Xr && Sr && (0, Er.jsx)("div", {
          className: "TexturePackName",
          children: Sr
        }), !Xr && Nr && (0, Er.jsx)("div", {
          className: "TexturePackAuthor",
          children: Nr
        })]
      })
    }
  },
  7210: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Zr,
      i: () => Vr
    });
    var mr = or(5205);
    const xr = [rr => rr.strict ? "strict" : "nonStrict", rr => rr.program];

    function Vr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const mr = {};
      for (const xr in or) mr[xr] = `\0${xr}\0`;
      return rr(Wr, mr).replace(/\0(\w+)\0/g, ((rr, Wr) => or[Wr]))
    }

    function Zr(rr) {
      return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
    }

    function dr(rr) {
      const Wr = new Map(rr.map((rr => [Rr(rr).join("."), rr])));
      if (0 === Wr.size) return [];
      const or = Xr([...Wr.values()]);
      return 0 === or[0].length ? [] : or
    }

    function Rr(rr) {
      return xr.map((Wr => Wr(rr)))
    }
    const gr = xr.map((rr => new Set(mr.f.map(rr)).size));

    function Xr(rr) {
      const Wr = xr.map((Wr => new Set(rr.map(Wr)))),
        or = Wr.reduce(((rr, Wr) => rr * Wr.size), 1),
        mr = Wr.every(((rr, Wr) => 1 === rr.size || rr.size === gr[Wr]));
      if (or === rr.length && mr) return [xr.filter(((rr, or) => 1 === Wr[or].size)).map((Wr => Wr(rr[0])))];
      let Vr = null;
      for (let Zr = 0; Zr < xr.length; Zr++) {
        if (1 === Wr[Zr].size) continue;
        const or = nr(rr, xr[Zr]).flatMap(Xr);
        (null === Vr || or.length < Vr.length) && (Vr = or)
      }
      return Vr
    }

    function nr(rr, Wr) {
      const or = new Map;
      for (const xr of rr) {
        var mr;
        const rr = Wr(xr);
        or.set(rr, [...null !== (mr = or.get(rr)) && void 0 !== mr ? mr : [], xr])
      }
      return [...or.values()]
    }
  },
  37407: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => nr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1776),
      Zr = or(1767),
      dr = or(2463),
      Rr = or(2286),
      gr = or(1425);

    function Xr(rr) {
      return Array.isArray(rr) ? rr.map((rr => "object" === typeof rr && "style" in rr && rr.style ? {
        ...rr,
        style: {
          ...rr.style,
          colour: void 0,
          color: void 0
        }
      } : rr)) : rr
    }

    function nr(rr) {
      var Wr, or;
      let {
        title: mr,
        buttonText: nr,
        onClick: Sr,
        analyticsClick: Er,
        touchPressOn: Br,
        compact: Nr = !1
      } = rr;
      return (0, gr.jsxs)("div", {
        className: xr()("ShopHyperOffer", {
          Compact: Nr
        }),
        "data-pad-focusable": !0,
        ...(0, Vr.getAnalyticsClickAttributes)(Er),
        ...Br ? (0, Zr.f)(Sr, Br) : {
          onClick: Sr
        },
        children: [(0, gr.jsx)(dr.b, {
          className: "ShopHyperOfferLogo"
        }), (0, gr.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gr.jsx)(Rr.d, {
            text: null !== (Wr = Xr(mr)) && void 0 !== Wr ? Wr : ""
          })
        }), !Nr && void 0 !== nr && (0, gr.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gr.jsx)(Rr.d, {
            text: null !== (or = Xr(nr)) && void 0 !== or ? or : ""
          })
        })]
      })
    }
  },
  37228: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Ur
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(6367),
      Zr = or(1329),
      dr = or(1644),
      Rr = or(1733),
      gr = or(1793),
      Xr = or(1604),
      nr = or(4107),
      Sr = or(1425);
    const Er = {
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
        platform: Wr
      } = rr;
      const or = "youtube" === Wr;
      return (0, Sr.jsxs)("span", {
        className: xr()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: or
        }),
        children: [or && (0, Sr.jsx)(nr.d, {
          variant: "white"
        }), !or && (0, Sr.jsx)(dr.e, {
          name: Er[Wr].icon,
          kit: "brands"
        })]
      })
    }

    function Nr(rr) {
      let {
        platform: Wr,
        link: or,
        editable: mr,
        userContext: xr,
        onLinksUpdated: nr
      } = rr;
      const {
        t: Nr
      } = (0, Zr.v)(), Ur = Er[Wr];
      if (!or && !mr) return null;

      function zr() {
        var rr;
        if (!xr || !nr) return;
        Xr.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ur.name
            }
          },
          prefixText: Vr.t[Wr],
          placeholderText: "playBloxd",
          initialValue: null !== (rr = null === or || void 0 === or ? void 0 : or.handle) && void 0 !== rr ? rr : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: or ? "general:remove" : void 0
        }).getResult().then((async rr => {
          if ("notificationTornDown" !== rr && null !== rr) try {
            "submit" === rr.type ? await gr.e.setSocialLink(xr, Wr, rr.value) : await gr.e.clearSocialLink(xr, Wr), nr()
          } catch (or) {
            console.error("Failed to update social link", or), Xr.NotificationProvider.showAlertPopup({
              title: or.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (or) {
        const rr = `@${or.handle}`;
        return (0, Sr.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ur.color
          },
          href: or.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Sr.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Sr.jsx)(Br, {
              platform: Wr
            }), (0, Sr.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Sr.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: rr
              })
            })]
          }), mr && (0, Sr.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Rr.lb)({
              stopPropagation: !0
            }),
            onClick: rr => {
              rr.stopPropagation(), rr.preventDefault(), zr()
            },
            children: (0, Sr.jsx)(dr.e, {
              name: "pen-to-square"
            })
          }), !mr && (0, Sr.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Sr.jsx)(dr.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Sr.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ur.color
        },
        ...(0, Rr.lb)(),
        onClick: () => {
          zr()
        },
        children: [(0, Sr.jsx)(Br, {
          platform: Wr
        }), (0, Sr.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Sr.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ur.name
          }), (0, Sr.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Nr("homePage:profileSocialLinkAdd")
          })]
        }), (0, Sr.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Sr.jsx)(dr.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ur(rr) {
      let {
        socialLinks: Wr,
        editable: or = !1,
        userContext: mr,
        onLinksUpdated: xr
      } = rr;
      if (!or && 0 === Wr.length) return null;
      const Zr = new Map(Wr.map((rr => [rr.platform, rr]))),
        dr = or ? Vr.r : Wr.map((rr => rr.platform));
      return (0, Sr.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Sr.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: dr.map((rr => (0, Sr.jsx)(Nr, {
            platform: rr,
            link: Zr.get(rr),
            editable: or,
            userContext: mr,
            onLinksUpdated: xr
          }, rr)))
        })
      })
    }
  },
  37444: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1425);

    function Zr(rr) {
      let {
        owned: Wr,
        total: or
      } = rr;
      return or <= 1 ? null : (0, Vr.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: or
        }, ((rr, or) => (0, Vr.jsx)("span", {
          className: xr()("TierPip", {
            Filled: or < Wr
          })
        }, or)))
      })
    }
  },
  37489: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(68),
      xr = or(5761);

    function Vr() {
      const [rr, Wr] = (0, mr.useState)(!1);
      return (0, mr.useLayoutEffect)((() => {
        let rr = !0;
        return (0, xr.f)().then((() => {
          rr && Wr(!0)
        })), () => {
          rr = !1
        }
      }), []), rr
    }
  },
  37520: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr
    });
    var mr = or(2321),
      xr = or(1793);
    const Vr = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(rr, Wr) {
        rr !== this.userContext && this.sendHeld(), this.userContext = rr;
        for (const [mr, xr] of Wr) this.pending.set(mr, xr);
        if (null !== this.timer) return;
        const or = this.lastSentAt + 1100 - Date.now();
        or <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), or), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(rr) {
        const Wr = Array.from(this.pending, (rr => {
          let [Wr, or] = rr;
          return {
            OV: Wr,
            kV: or
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), xr.e.updateCosmetics(rr, Wr).catch((rr => {
          console.error("Failed to update cosmetics", rr)
        }))
      }
    };

    function Zr(rr, Wr) {
      for (const [or, mr] of Wr) rr.setPlayerCosmetics(or, mr);
      if (null === mr.gameBridge.latest("connectedGame").websocketUrl) Vr.save(rr, Wr);
      else
        for (const [or, xr] of Wr) mr.gameBridge.send("updateMyCosmetic", {
          OV: or,
          kV: xr
        })
    }
  },
  37328: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Nr,
      e: () => Br
    });
    or(37337);
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(37326);

    function dr(rr, Wr) {
      return Math.max(1, Math.round(rr * Wr))
    }

    function Rr(rr, Wr) {
      const or = Wr * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        mr = function(rr, Wr) {
          if (rr.lines) return dr(rr.lineThickness, Wr) % 2;
          if (rr.dot) return dr(rr.dotSize, Wr) % 2;
          return gr(rr, Wr) % 2
        }(rr, Wr),
        xr = Xr(rr.lineThickness * or, mr),
        Vr = dr(rr.lineLength, or),
        Zr = Math.round(rr.gap * or),
        Rr = rr.outline > 0 ? dr(rr.outline, or) : 0,
        Sr = [];
      if (rr.lines && (Sr.push({
          x: xr + Zr,
          y: 0,
          w: Vr,
          h: xr,
          arm: "right"
        }), Sr.push({
          x: -Zr - Vr,
          y: 0,
          w: Vr,
          h: xr,
          arm: "left"
        }), Sr.push({
          x: 0,
          y: xr + Zr,
          w: xr,
          h: Vr,
          arm: "down"
        }), rr.tStyle || Sr.push({
          x: 0,
          y: -Zr - Vr,
          w: xr,
          h: Vr,
          arm: "up"
        }), 0 === Zr && Sr.push({
          x: 0,
          y: 0,
          w: xr,
          h: xr
        })), rr.dot) {
        const Wr = Xr(rr.dotSize * or, mr),
          Vr = rr.lines && 0 === Zr && rr.dotSize > rr.lineThickness ? Math.max(Wr, xr + 2) : Wr,
          dr = (xr - Vr) / 2;
        Sr.push({
          x: dr,
          y: dr,
          w: Vr,
          h: Vr
        })
      }
      const Er = Sr.map((rr => ({
        ...rr,
        x: rr.x - Rr,
        y: rr.y - Rr,
        w: rr.w + 2 * Rr,
        h: rr.h + 2 * Rr
      })));
      let Br = null,
        Nr = null;
      if (rr.circle) {
        const Wr = dr(rr.circleThickness, or),
          Vr = function(rr, Wr) {
            return rr + (rr % 2 === Wr ? 0 : 1)
          }(gr(rr, or), mr),
          Zr = (xr - Vr) / 2;
        Br = nr(Zr, Vr, Wr), Rr > 0 && (Nr = nr(Zr - Rr, Vr + 2 * Rr, Wr + 2 * Rr))
      }
      return {
        cell: xr,
        fills: Sr,
        outlines: Rr > 0 ? Er : [],
        ring: Br,
        ringOutline: Nr
      }
    }

    function gr(rr, Wr) {
      return Math.round(rr.circleRadius * Wr * 2 + dr(rr.circleThickness, Wr))
    }

    function Xr(rr, Wr) {
      return Math.max(2 - Wr, 2 * Math.round((rr - Wr) / 2) + Wr)
    }

    function nr(rr, Wr, or) {
      const mr = 2 * or >= Wr - 1;
      return {
        x: rr,
        y: rr,
        size: Wr,
        border: Math.min(or, Math.floor(Wr / 2)),
        filled: mr
      }
    }
    var Sr = or(1425);
    const Er = 1.4;

    function Br(rr, Wr) {
      return rr && Wr ? `scale(${Er})` : "scale(1)"
    }

    function Nr(rr) {
      return "classic" === rr.settings.style ? (0, Sr.jsx)(Dr, {
        ...rr
      }) : (0, Sr.jsx)(ar, {
        ...rr
      })
    }
    const Ur = .125;

    function zr(rr, Wr) {
      const or = {};
      if (rr.color !== Zr.h.color && (or.color = (0, Zr.j)(rr.color)), rr.opacity !== Zr.h.opacity && (or.opacity = rr.opacity / 100), rr.outline !== Zr.h.outline || rr.outlineColor !== Zr.h.outlineColor) {
        const Wr = rr.outline,
          mr = (0, Zr.j)(rr.outlineColor);
        or.textShadow = Wr > 0 ? `-${Wr}px 0 ${mr}, 0 ${Wr}px ${mr}, ${Wr}px 0 ${mr}, 0 -${Wr}px ${mr}` : "none"
      }
      if (rr.size !== Zr.h.size) {
        const mr = rr.size / 100;
        or.fontSize = Wr ? `calc(max(1.3rem, 18px) * ${mr})` : `calc(1.3rem * ${mr})`, or.marginTop = `-${Ur}em`, or.transformOrigin = `50% calc(50% + ${Ur}em)`
      }
      return or
    }

    function Dr(rr) {
      let {
        settings: Wr,
        touch: or,
        inPreview: mr,
        inEditor: Vr,
        pressed: Zr = !1,
        pressRef: dr
      } = rr;
      return (0, Sr.jsx)("div", {
        className: xr()("Crosshair", {
          Touch: or,
          CrosshairInPreview: mr,
          CrosshairInEditor: Vr || mr
        }),
        ref: dr,
        style: {
          transform: Br(Zr, Wr.growOnClick),
          ...zr(Wr, or)
        },
        children: "+"
      })
    }

    function pr(rr, Wr) {
      return rr / Wr + "px"
    }

    function Kr(rr, Wr, or, mr) {
      return {
        ...Qr(rr, Wr, or),
        width: pr(rr.w, or),
        height: pr(rr.h, or),
        background: mr
      }
    }

    function Lr(rr, Wr, or) {
      return {
        left: pr(rr.x, Wr),
        top: pr(rr.y, Wr),
        width: pr(rr.size, Wr),
        height: pr(rr.size, Wr),
        borderWidth: pr(rr.border, Wr),
        borderColor: or,
        background: rr.filled ? or : void 0
      }
    }
    const lr = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Qr(rr, Wr, or) {
      const [mr, xr] = rr.arm ? lr[rr.arm] : [0, 0], Vr = Math.round(Wr * or);
      return {
        left: pr(rr.x + mr * Vr, or),
        top: pr(rr.y + xr * Vr, or)
      }
    }

    function Fr(rr) {
      return rr.arm ? {
        "data-arm": rr.arm,
        "data-x": rr.x,
        "data-y": rr.y
      } : {}
    }

    function ar(rr) {
      let {
        settings: Wr,
        inPreview: or,
        inEditor: mr,
        pressed: dr = !1,
        spread: gr,
        spreadRef: Xr
      } = rr;
      const nr = (0, Vr.useRef)(null),
        {
          box: Br,
          dpr: Nr
        } = function(rr) {
          const [Wr, or] = (0, Vr.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Vr.useLayoutEffect)((() => {
            const Wr = rr.current;
            if (!Wr) return;
            const mr = () => {
              const rr = Wr.getBoundingClientRect(),
                mr = window.devicePixelRatio || 1;
              or((Wr => Wr.dpr === mr && Wr.box.left === rr.left && Wr.box.top === rr.top && Wr.box.width === rr.width && Wr.box.height === rr.height ? Wr : {
                box: {
                  left: rr.left,
                  top: rr.top,
                  width: rr.width,
                  height: rr.height
                },
                dpr: mr
              }))
            };
            mr();
            const xr = new ResizeObserver(mr);
            return xr.observe(Wr), window.addEventListener("resize", mr), window.addEventListener("scroll", mr, !0), () => {
              xr.disconnect(), window.removeEventListener("resize", mr), window.removeEventListener("scroll", mr, !0)
            }
          }), [rr]), Wr
        }(nr),
        Ur = (0, Vr.useRef)(Nr);
      Ur.current = Nr;
      const zr = Rr(Wr, Nr, dr && Wr.growOnClick ? Er : 1),
        Dr = function(rr, Wr, or) {
          const mr = Math.round((rr.left + rr.width / 2) * or - Wr / 2),
            xr = Math.round((rr.top + rr.height / 2) * or - Wr / 2);
          return {
            x: mr / or - rr.left,
            y: xr / or - rr.top
          }
        }(Br, zr.cell, Nr),
        pr = (0, Zr.j)(Wr.color),
        lr = (0, Zr.j)(Wr.outlineColor),
        ar = (0, Vr.useRef)(0);
      (0, Vr.useLayoutEffect)((() => {
        if (Xr) return Xr.current = rr => {
          var Wr;
          ar.current = rr, null === (Wr = nr.current) || void 0 === Wr || Wr.querySelectorAll("[data-arm]").forEach((Wr => {
            Object.assign(Wr.style, Qr(function(rr) {
              return {
                x: Number(rr.dataset.x),
                y: Number(rr.dataset.y),
                arm: rr.dataset.arm
              }
            }(Wr), rr, Ur.current))
          }))
        }, () => {
          Xr.current = null
        }
      }), [Xr]);
      const Cr = null !== gr && void 0 !== gr ? gr : ar.current;
      return (0, Sr.jsx)("div", {
        ref: nr,
        className: xr()("CrosshairShapes", {
          CrosshairInPreview: or,
          CrosshairInEditor: mr || or,
          CrosshairSpreads: void 0 !== Xr
        }),
        children: (0, Sr.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Dr.x,
            top: Dr.y,
            opacity: Wr.opacity / 100
          },
          children: (0, Sr.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [zr.ringOutline && (0, Sr.jsx)("div", {
              className: "CrosshairRing",
              style: Lr(zr.ringOutline, Nr, lr)
            }), zr.outlines.map(((rr, Wr) => (0, Sr.jsx)("div", {
              className: "CrosshairPart",
              ...Fr(rr),
              style: Kr(rr, Cr, Nr, lr)
            }, `o${Wr}`))), zr.ring && (0, Sr.jsx)("div", {
              className: "CrosshairRing",
              style: Lr(zr.ring, Nr, pr)
            }), zr.fills.map(((rr, Wr) => (0, Sr.jsx)("div", {
              className: "CrosshairPart",
              ...Fr(rr),
              style: Kr(rr, Cr, Nr, pr)
            }, `f${Wr}`)))]
          })
        })
      })
    }
  },
  37342: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Xr,
      g: () => Ur,
      j: () => Nr
    });
    var mr = or(37326);
    const xr = "XH1-",
      Vr = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Zr = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      dr = ["color", "outlineColor"],
      Rr = 1 + 3 * dr.length + Zr.length + 1,
      gr = Math.ceil(8 * Rr / Math.log2(62)),
      Xr = xr.length + gr;

    function nr(rr) {
      let Wr = 90;
      for (const or of rr) Wr = 31 * Wr + or & 255;
      return Wr
    }
    const Sr = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Er = BigInt(Sr.length);

    function Br(rr, Wr) {
      let or = 0n;
      for (const xr of rr) {
        const rr = Sr.indexOf(xr);
        if (rr < 0) return null;
        or = or * Er + BigInt(rr)
      }
      if (or >> BigInt(8 * Wr) !== 0n) return null;
      const mr = [];
      for (let xr = 0; xr < Wr; xr++) mr.unshift(Number(0xffn & or)), or >>= 8n;
      return mr
    }

    function Nr(rr) {
      let Wr = "shapes" === rr.style ? 1 : 0;
      Vr.forEach(((or, mr) => {
        rr[or] && (Wr |= 1 << mr + 1)
      }));
      const or = [Wr];
      for (const xr of dr) {
        const Wr = (0, mr.i)(xr, rr[xr]);
        or.push(Wr >> 16 & 255, Wr >> 8 & 255, 255 & Wr)
      }
      for (const xr of Zr) {
        const {
          min: Wr,
          step: Vr
        } = mr.d[xr];
        or.push(Math.round(((0, mr.i)(xr, rr[xr]) - Wr) / Vr))
      }
      return or.push(nr(or)), xr + function(rr, Wr) {
        let or = 0n;
        for (const xr of rr) or = or << 8n | BigInt(xr);
        let mr = "";
        for (let xr = 0; xr < Wr; xr++) mr = Sr[Number(or % Er)] + mr, or /= Er;
        return mr
      }(or, gr)
    }

    function Ur(rr) {
      for (const Wr of rr.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${gr}})`, "gi"))) {
        const rr = zr(Br(Wr[1], Rr));
        if (rr) return rr
      }
      return null
    }

    function zr(rr) {
      if (!rr || rr.length !== Rr || nr(rr.slice(0, -1)) !== rr[rr.length - 1]) return null;
      const Wr = rr[0],
        or = {
          ...mr.h,
          style: 1 & Wr ? "shapes" : "classic"
        };
      Vr.forEach(((rr, mr) => {
        or[rr] = 0 !== (Wr & 1 << mr + 1)
      }));
      let xr = 1;
      for (const mr of dr) or[mr] = rr[xr] << 16 | rr[xr + 1] << 8 | rr[xr + 2], xr += 3;
      for (const Vr of Zr) {
        const {
          min: Wr,
          step: Zr
        } = mr.d[Vr];
        or[Vr] = (0, mr.i)(Vr, Wr + rr[xr] * Zr), xr++
      }
      return or
    }
  },
  37326: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr,
      h: () => xr,
      i: () => Vr,
      j: () => gr,
      m: () => Rr,
      o: () => Xr,
      s: () => dr,
      v: () => Zr
    });
    const mr = {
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
      xr = Object.freeze({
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

    function Vr(rr, Wr) {
      var or;
      const {
        min: Vr,
        max: Zr,
        step: dr
      } = mr[rr];
      if (!Number.isFinite(Wr)) return xr[rr];
      const Rr = (null !== (or = String(dr).split(".")[1]) && void 0 !== or ? or : "").length,
        gr = Number((Math.round(Wr / dr) * dr).toFixed(Rr));
      return Math.min(Zr, Math.max(Vr, gr))
    }

    function Zr(rr, Wr, or) {
      const mr = "number" === typeof or ? Vr(Wr, or) : or;
      return {
        ...rr,
        [Wr]: mr
      }
    }

    function dr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(xr).every((mr => or.includes(mr) || rr[mr] === Wr[mr]))
    }

    function Rr(rr) {
      return dr(rr, xr)
    }

    function gr(rr) {
      return `#${rr.toString(16).padStart(6,"0")}`
    }

    function Xr(rr) {
      const Wr = /^#?([0-9a-f]{6})$/i.exec(rr.trim());
      return Wr ? parseInt(Wr[1], 16) : null
    }
  },
  37346: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      f: () => nr,
      i: () => Sr,
      m: () => Er
    });
    var mr = or(68),
      xr = or(37),
      Vr = or(37342),
      Zr = or(37326);
    const dr = "crosshairCode";
    let Rr = null;
    const gr = new Set;

    function Xr() {
      if (null === Rr) {
        var rr;
        const Wr = xr.g.getItem(dr);
        Rr = null !== (rr = "string" === typeof Wr ? (0, Vr.g)(Wr) : null) && void 0 !== rr ? rr : Zr.h
      }
      return Rr
    }

    function nr(rr) {
      Rr = rr, (0, Zr.m)(rr) ? xr.g.removeItem(dr) : xr.g.setItem(dr, (0, Vr.j)(rr));
      for (const Wr of gr) Wr()
    }

    function Sr(rr) {
      return gr.add(rr), () => {
        gr.delete(rr)
      }
    }

    function Er() {
      const [rr, Wr] = (0, mr.useState)(Xr);
      return (0, mr.useEffect)((() => {
        const rr = () => {
          Wr(Xr())
        };
        return rr(), Sr(rr)
      }), []), rr
    }
  },
  37453: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      f: () => Zr,
      j: () => Vr
    });
    var mr = or(68);
    const xr = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(rr) {
        var Wr;
        return null !== (Wr = this.inFlight.get(rr)) && void 0 !== Wr ? Wr : 0
      }
      setInFlight(rr, Wr) {
        this.getInFlight(rr) !== Wr && (this.inFlight.set(rr, Wr), this.notify())
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      getLanding(rr) {
        var Wr, or;
        return null !== (Wr = null === (or = this.landings.get(rr)) || void 0 === or ? void 0 : or.at(-1)) && void 0 !== Wr ? Wr : null
      }
      hasLanding(rr, Wr) {
        var or, mr;
        return null !== (or = null === (mr = this.landings.get(rr)) || void 0 === mr ? void 0 : mr.includes(Wr)) && void 0 !== or && or
      }
      addLanding(rr, Wr) {
        var or;
        const mr = null !== (or = this.landings.get(rr)) && void 0 !== or ? or : [];
        return this.landings.set(rr, [...mr, Wr]), this.notify(), () => {
          this.landings.set(rr, this.landings.get(rr).filter((rr => rr !== Wr))), this.notify()
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    };

    function Vr(rr, Wr) {
      const [or, Vr] = (0, mr.useState)((() => xr.getInFlight(rr)));
      return (0, mr.useLayoutEffect)((() => {
        const Wr = () => {
          Vr(xr.getInFlight(rr))
        };
        return Wr(), xr.subscribe(Wr)
      }), [rr]), Math.max(0, Wr - or)
    }

    function Zr(rr, Wr) {
      let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, mr.useLayoutEffect)((() => {
        if (or) return xr.addLanding(rr, Wr.current)
      }), [rr, Wr, or])
    }
  },
  37360: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      d: () => Zr,
      f: () => Rr,
      i: () => gr,
      m: () => dr
    });
    var mr = or(103),
      xr = or(2106);
    const Vr = ".bloxdreplay",
      Zr = "application/octet-stream";

    function dr() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Vr}`
    }

    function Rr() {
      return !(0, mr.isMobileApp)()
    }

    function gr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dr();
      return (0, xr.d)(new Blob([rr], {
        type: Zr
      }), Wr), Wr
    }
  },
  37560: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      d: () => Vr
    });
    var mr = or(11536);
    let xr = {
      open: async () => {
        throw new Error(mr.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Vr(rr) {
      xr = rr
    }

    function Zr() {
      return xr
    }
  },
  11536: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      e: () => gr,
      g: () => Xr,
      i: () => Rr
    });
    var mr = or(25);
    const xr = 1500,
      Vr = 1e3,
      Zr = {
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
      dr = new Set(Object.values(Zr).filter((rr => "Error" === rr.type)).map((rr => rr.text)));

    function Rr(rr) {
      return rr instanceof Error && dr.has(rr.message) ? rr.message : void 0
    }

    function gr(rr) {
      mr.l.Un("hideBottomMessage", rr.text)
    }

    function Xr(rr) {
      var Wr;
      const or = null !== (Wr = rr.timeoutMs) && void 0 !== Wr ? Wr : "Error" === rr.type ? xr : Vr;
      mr.l.Un("showBottomMessage", {
        message: rr.text,
        timeoutLength: or,
        type: rr.type
      })
    }
  },
  37320: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => xr
    });
    var mr = or(20);

    function xr(rr, Wr) {
      return rr && !Wr
    }

    function Vr() {
      return xr(mr.d.get("isTouchScreen"), mr.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  37459: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      e: () => xr,
      g: () => dr,
      h: () => nr,
      k: () => gr,
      l: () => Zr,
      m: () => Br,
      n: () => Nr,
      q: () => Dr,
      s: () => Sr,
      t: () => Rr,
      u: () => Xr,
      v: () => zr
    });
    var mr = or(423);
    const xr = "bedwarsHud:",
      Vr = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Zr(rr) {
      if ("" !== rr) return {
        "--team": (0, mr.ab)(rr),
        "--teamText": (0, mr.eb)(rr)
      }
    }

    function dr(rr) {
      return `${(0,mr._)(rr)} Bed`
    }

    function Rr(rr) {
      const Wr = /^_?(\w+) Bed$/.exec(rr);
      return Wr ? (0, mr.O)(Wr[1]) : null
    }

    function gr(rr, Wr) {
      return rr(`${xr}team_${Wr}`)
    }

    function Xr(rr, Wr) {
      return [...rr.filter((rr => {
        let [or] = rr;
        return or === Wr
      })), ...rr.filter((rr => {
        let [or] = rr;
        return or !== Wr
      }))]
    }

    function nr(rr, Wr) {
      return rr(`${xr}phase_${Wr}`)
    }

    function Sr(rr) {
      switch (rr) {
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
    const Er = new Set(["armour", "damage", "generator"]);

    function Br(rr, Wr, or) {
      return Er.has(Wr) ? rr(`${xr}upgrade_${Wr}`, {
        level: (0, mr.S)(or)
      }) : rr("alarm" === Wr && or >= 2 ? `${xr}upgrade_recallAlarm` : `${xr}upgrade_${Wr}`)
    }

    function Nr(rr) {
      return rr.chest ? null : Vr.map((Wr => {
        let or = 0;
        for (const xr of rr.player) {
          var mr;
          if ((null === xr || void 0 === xr ? void 0 : xr.name) === Wr) or += null !== (mr = xr.amount) && void 0 !== mr ? mr : 1
        }
        return or
      })).join(",")
    }

    function Ur(rr) {
      return rr.split(",").map(Number)
    }

    function zr(rr, Wr) {
      const or = null === Wr ? void 0 : Ur(Wr);
      return Object.fromEntries(Vr.map(((Wr, mr) => {
        var xr;
        const Vr = rr[Wr],
          Zr = null !== (xr = null === Vr || void 0 === Vr ? void 0 : Vr.amount) && void 0 !== xr ? xr : 0,
          dr = null === Vr || void 0 === Vr ? void 0 : Vr.inventoryAmount;
        return [Wr, or && void 0 !== dr ? Math.max(0, Zr + or[mr] - dr) : Zr]
      })))
    }

    function Dr(rr, Wr) {
      const or = Ur(Wr);
      return Vr.every(((Wr, mr) => {
        var xr;
        return (null === (xr = rr[Wr]) || void 0 === xr ? void 0 : xr.inventoryAmount) === or[mr]
      }))
    }
  },
  37282: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return rr && !Wr
    }
    or.d(Wr, {
      d: () => mr
    })
  },
  37225: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Dr,
      g: () => gr,
      h: () => Nr,
      l: () => Br
    });
    var mr = or(684),
      xr = or(1398),
      Vr = or(1343),
      Zr = or(1270),
      dr = or(2078);
    const Rr = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function gr(rr) {
      return Rr[rr]
    }

    function Xr(rr) {
      return (0, dr.e)(rr) ? "outdated" : rr instanceof mr.e ? 429 === rr.httpCode ? "busy" : "server" : "offline"
    }

    function nr(rr, Wr, or) {
      return (0, Zr.postJsonWithMetricsCookiesAndJsonResponse)(`${Vr.clientSideServerUrls.indexUrl}${Wr}`, or, {
        retries: 3
      }, rr.getMetricsCookies()).catch((rr => (console.error("Bad response from the server when trying to change name:", Wr, rr), {
        outcome: "failed",
        failure: Xr(rr)
      })))
    }

    function Sr(rr) {
      return "outcome" in rr && "failed" === rr.outcome
    }

    function Er(rr) {
      return console.error("Error when trying to get with new name from DB", rr), {
        outcome: "refused",
        message: rr
      }
    }
    async function Br(rr) {
      const Wr = await nr(rr, "/index/name/random", {});
      return Sr(Wr) ? Wr : "err" in Wr ? Er(Wr.err) : (rr.setPlayerName(Wr.name), {
        outcome: "changed",
        name: Wr.name
      })
    }
    async function Nr(rr, Wr) {
      const or = await nr(rr, "/index/name/update", {
        name: Wr
      });
      return Sr(or) ? or : "err" in or ? Er(or.err) : or.nameExists ? {
        outcome: "taken"
      } : (rr.setPlayerName(Wr), {
        outcome: "changed",
        name: Wr
      })
    }

    function Ur(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const mr = 1 === Wr ? 1 : 10 ** (Wr - 1),
        Vr = String(mr + Math.floor(or() * (10 ** Wr - mr)));
      return `${rr.slice(0,xr.l-Wr)}${Vr}`
    }
    const zr = [1, 2, 3, 4];
    async function Dr(rr, Wr) {
      const or = await Nr(rr, Wr);
      if ("taken" !== or.outcome) return or;
      for (const mr of zr) {
        const or = Ur(Wr, mr),
          xr = await Nr(rr, or);
        if ("taken" !== xr.outcome) return xr
      }
      return {
        outcome: "taken"
      }
    }
  },
  37307: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      d: () => Vr,
      e: () => Zr
    });
    var mr = or(37284);
    let xr = null;

    function Vr(rr) {
      xr = null === rr ? null : {
        ...rr
      }
    }

    function Zr(rr) {
      return null === xr ? rr : {
        horizontal: Math.min(rr.horizontal, xr.horizontal),
        vertical: Math.min(rr.vertical, xr.vertical)
      }
    }

    function dr(rr) {
      const [Wr, or] = (0, mr.c)(rr);
      return null === xr ? [Wr, or] : [Math.max(rr[0], Math.min(Wr, xr.horizontal)), Math.max(rr[1], Math.min(or, xr.vertical))]
    }
  },
  37305: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      g: () => Rr
    });
    var mr = or(20);
    const xr = 24,
      Vr = "farNametags",
      Zr = 1e5;

    function dr() {
      var rr;
      return null === (rr = mr.d.get("showDistantNametags")) || void 0 === rr || rr
    }

    function Rr() {
      var rr;
      return null !== (rr = function() {
        const rr = new URLSearchParams(window.location.search).get(Vr),
          Wr = null === rr || "" === rr ? NaN : Number(rr);
        return Number.isFinite(Wr) && Wr >= 0 ? Math.min(Wr, Zr) : null
      }()) && void 0 !== rr ? rr : dr() ? 0 : xr
    }
  },
  7232: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return Zr(rr, Wr)
    }

    function xr(rr, Wr) {
      return Zr(Vr(rr), Vr(Wr))
    }

    function Vr(rr) {
      var Wr, or, mr, xr, Vr;
      return {
        textureOverrides: null !== (Wr = rr.textureOverrides) && void 0 !== Wr ? Wr : {},
        modelOverrides: null !== (or = rr.modelOverrides) && void 0 !== or ? or : {},
        skyBoxes: null !== (mr = rr.skyBoxes) && void 0 !== mr ? mr : {},
        customCss: null !== (xr = rr.customCss) && void 0 !== xr ? xr : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Vr = rr.animations) && void 0 !== Vr ? Vr : {}
      }
    }

    function Zr(rr, Wr) {
      if (rr === Wr) return !0;
      if ("object" !== typeof rr || "object" !== typeof Wr || null === rr || null === Wr || Array.isArray(rr) !== Array.isArray(Wr)) return !1;
      const or = rr,
        mr = Wr,
        xr = Object.keys(or);
      return xr.length === Object.keys(mr).length && xr.every((rr => Object.prototype.hasOwnProperty.call(mr, rr) && Zr(or[rr], mr[rr])))
    }
    or.d(Wr, {
      b: () => xr,
      c: () => mr
    })
  },
  7224: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      e: () => dr
    });
    var mr = or(2670),
      xr = or(7232);
    let Vr = null;

    function Zr(rr) {
      Vr = {
        pack: rr.metaData.id === mr.d ? null : rr
      }
    }

    function dr(rr) {
      return !(null === Vr || !(0, xr.c)(Vr.pack, rr)) && (Vr = null, !0)
    }
  },
  37311: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      f: () => nr,
      h: () => Xr
    });
    var mr = or(899),
      xr = or(103),
      Vr = or(756),
      Zr = or(991);
    const dr = new Set(["mali_bifrost"]);

    function Rr() {
      return !1
    }

    function gr() {
      if (Zr.d) return;
      const rr = (0, xr.pageOperatingSystem)();
      if ("android" !== rr && "windows" !== rr) return;
      if ("windows" === rr) {
        if ((0, Zr.b)("webgl_default")) return;
        return rr => "qualcomm" === (0, xr.normaliseGpuVendor)((0, Vr.d)(rr).vendor)
      }
      const Wr = (0, mr.q)();
      return null !== Wr && dr.has(Wr) ? (0, Zr.b)("bifrost_webgl2") ? void 0 : rr => (0, mr.n)((0, Vr.d)(rr).vendor, Wr) : (0, Zr.b)("webgl_default") ? void 0 : Rr
    }

    function Xr(rr, Wr) {
      if ("override" === rr) return () => !0;
      const or = Wr();
      return "setting" === rr && or === Rr ? void 0 : or
    }
    async function nr() {
      try {
        const rr = gr(),
          Wr = navigator.gpu;
        if (void 0 === rr || rr === Rr || void 0 === Wr) return !1;
        const or = await (0, Vr.q)(Wr, {
          seed: !1,
          compatibility: rr
        });
        return "string" !== typeof or && or.compatibility && !(0, Vr.j)(or.adapter)
      } catch (rr) {
        return console.error("WebGPU compatibility-mode adapter request failed.", rr), !1
      }
    }
  },
  37464: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      f: () => Zr
    });
    const mr = [{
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

    function xr(rr) {
      let Wr, or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof rr) {
        if (!Number.isFinite(rr)) return "0";
        if (Math.abs(rr) < 100) {
          const Wr = rr < 0 ? "-" : "",
            or = Math.abs(rr);
          return or >= 10 ? `${Wr}${or.toFixed(1).replace(/\.0$/,"")}` : `${Wr}${or.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Wr = BigInt(Math.floor(rr))
      } else Wr = rr;
      const xr = Wr < 0n ? -Wr : Wr,
        Vr = Wr < 0n ? "-" : "",
        Zr = xr.toString();
      if (Zr.length <= or) return `${Vr}${Zr}`;
      const dr = 3 * Math.floor((Zr.length - 1) / 3);
      if (dr < 3) return `${Vr}${Zr}`;
      if (dr > 3 * mr.length) {
        const rr = Zr[0],
          Wr = Zr.slice(1, 3).replace(/0+$/, "");
        return `${Vr}${Wr?`${rr}.${Wr}`:rr}e${Zr.length-1}`
      }
      const {
        threshold: Rr,
        suffix: gr
      } = mr[mr.length - dr / 3], Xr = xr / Rr, nr = Number(1000n * (xr % Rr) / Rr), Sr = Number(Xr) + nr / 1e3;
      let Er;
      return Er = Sr >= 100 ? Math.floor(Sr).toString() : Sr >= 10 ? Sr.toFixed(1).replace(/\.0$/, "") : Sr.toFixed(2).replace(/\.?0+$/, ""), `${Vr}${Er}${gr}`
    }
    const Vr = mr.map((rr => {
      let {
        threshold: Wr,
        suffix: or
      } = rr;
      return {
        threshold: Number(Wr),
        suffix: or
      }
    })).filter((rr => {
      let {
        threshold: Wr
      } = rr;
      return Number.isFinite(Wr)
    }));

    function Zr(rr) {
      const Wr = Math.abs(rr),
        or = rr < 0 ? "-" : "";
      for (const {
          threshold: mr,
          suffix: xr
        }
        of Vr)
        if (Wr >= mr) {
          const rr = Wr / mr;
          if (rr >= 1e3) return `${or}${Wr.toExponential(2).replace("e+","e")}`;
          let Vr;
          return Vr = rr >= 100 ? Math.floor(rr).toString() : rr >= 10 ? rr.toFixed(1).replace(/\.0$/, "") : rr.toFixed(2).replace(/\.?0+$/, ""), `${or}${Vr}${xr}`
        } return `${or}${Wr}`
    }
  },
  37284: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr
    });
    var mr = or(860);

    function xr(rr) {
      return [Math.max(mr.c.maxChunkHorizAddDistance, rr[0]), Math.max(mr.c.maxChunkVertAddDistance, rr[1])]
    }
  },
  37396: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => nr,
      g: () => Zr,
      i: () => gr,
      k: () => Rr
    });
    var mr = or(423);
    const xr = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Vr = {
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

    function Zr(rr) {
      var Wr;
      return null !== (Wr = Vr[rr]) && void 0 !== Wr ? Wr : {
        translationKey: ""
      }
    }
    const dr = {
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

    function Rr(rr) {
      return xr.includes(rr)
    }

    function gr(rr) {
      var Wr;
      return !0 === (null === rr || void 0 === rr || null === (Wr = rr.customAttributes) || void 0 === Wr ? void 0 : Wr.cannotEnchant)
    }

    function Xr(rr) {
      const Wr = Math.sin(rr / 80),
        or = rr => {
          if (rr <= 0) return 0;
          if (rr > 1) return 1;
          let Wr = 0;
          const or = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let mr = 0; mr < or.length; mr++) {
            Wr += (mr % 2 === 0 ? 1 : -1) * or[mr] * Math.pow(rr, 2 + mr) / (2 + mr)
          }
          return 72 * Wr
        },
        mr = .3 - .78 * Wr,
        xr = .5 - .78 * Wr,
        Vr = .6 - .7 * Wr,
        Zr = .8 - .6 * Wr;
      let dr = or(mr),
        Rr = or(xr) - dr,
        gr = or(Vr) - Rr - dr,
        Xr = or(Zr) - gr - Rr - dr;
      mr < .041 && (Rr /= 1 - dr, gr /= 1 - dr, Xr /= 1 - dr, dr = 0), xr < .041 && (dr /= 1 - Rr, gr /= 1 - Rr, Xr /= 1 - Rr, Rr = 0), Vr < .041 && (dr /= 1 - gr, Rr /= 1 - gr, Xr /= 1 - gr, gr = 0), Zr < .041 && (dr /= 1 - Xr, Rr /= 1 - Xr, gr /= 1 - Xr, Xr = 0);
      return {
        commonProb: dr,
        uncommonProb: Rr,
        rareProb: gr,
        epicProb: Xr,
        legendaryProb: 1 - (Xr + gr + Rr + dr)
      }
    }

    function nr(rr, Wr) {
      const {
        min: or,
        max: xr
      } = dr[rr][Wr], Vr = mr.c.sampleUniformIntDistribution(or, xr, "includeMax");
      return {
        ...Xr(Vr),
        level: Vr
      }
    }
  },
  37512: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    const mr = 10
  },
  37373: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      h: () => xr,
      l: () => dr,
      o: () => Vr,
      q: () => Zr
    });
    const mr = 4194304,
      xr = 16777216,
      Vr = 25,
      Zr = 4096,
      dr = 8192
  },
  37367: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      d: () => Rr,
      h: () => xr,
      j: () => dr,
      k: () => Zr,
      o: () => Xr,
      q: () => gr,
      s: () => nr
    });
    var mr = or(37373);
    const xr = "/v1/part",
      Vr = "/v1/finish",
      Zr = "/v1/release",
      dr = "/v1/relay",
      Rr = mr.e,
      gr = 6e4,
      Xr = 15e3;

    function nr(rr) {
      return Math.ceil(rr / 16384 * 1e3)
    }
  },
  37337: () => {},
  37502: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);