export const id = 137;
export const ids = [137, 260];
export const modules = {
  37210: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      EverythingMenu: () => mz
    });
    var bf = If(77),
      ef = If(88),
      Lf = If(1293),
      nf = If.n(Lf),
      Ef = If(1686),
      af = If(1379),
      df = If(2610),
      sf = If(1768),
      Df = If(1297),
      zf = If(1474);

    function uf(ff) {
      return !!ff.iconElement || !!ff.faIcon
    }

    function Xf(ff) {
      let {
        items: tf,
        link: If,
        onClick: bf,
        selectedItemId: ef,
        className: Lf,
        padStartsOnTab: Xf = !0
      } = ff;
      const {
        t: of
      } = (0, af.B)(), Cf = (0, Df.p)(), wf = [];
      for (const nf of tf) {
        var Uf;
        const ff = wf[wf.length - 1];
        var Jf;
        if (ff && ff.title === (null !== (Uf = nf.section) && void 0 !== Uf ? Uf : null)) ff.items.push(nf);
        else wf.push({
          title: null !== (Jf = nf.section) && void 0 !== Jf ? Jf : null,
          items: [nf]
        })
      }
      const rf = Cf && tf.every(uf);
      return (0, zf.jsxs)("div", {
        className: nf()("MenuSideBarBody", Lf),
        "data-pad-tabs": "2",
        children: [wf.map(((ff, tf) => {
          var If;
          return (0, zf.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ff.title && (0, zf.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: of(ff.title)
            }), ff.items.map((ff => {
              var tf;
              const If = uf(ff);
              return (0, zf.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": ef === ff.id ? "true" : void 0,
                "data-pad-default-focus": Xf && ef === ff.id || void 0,
                className: nf()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: ef === ff.id
                }),
                onClick: () => {
                  bf(ff.id)
                },
                children: [If && (0, zf.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (tf = ff.iconElement) && void 0 !== tf ? tf : (0, zf.jsx)(Ef.b, {
                    name: ff.faIcon
                  })
                }), (!Cf || !If) && (0, zf.jsx)("div", {
                  children: of(ff.title)
                }), ff.redDot && (0, zf.jsx)(df.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ff.id)
            }))]
          }, null !== (If = ff.title) && void 0 !== If ? If : tf)
        })), If && (0, zf.jsxs)("div", {
          ...(0, sf.mb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": rf ? of(If.title) : void 0,
          title: rf ? of(If.title) : void 0,
          onClick: If.onClick,
          children: [(0, zf.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, zf.jsx)(Ef.b, {
              name: If.faIcon
            })
          }), !rf && (0, zf.jsx)("div", {
            children: of(If.title)
          }), !rf && (0, zf.jsx)(Ef.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var of = If(6326);

    function Cf(ff) {
      let {
        columnRef: tf,
        shown: If = !0,
        ...ef
      } = ff;
      const Lf = (0, bf.useRef)(null),
        {
          before: af,
          after: df
        } = (0, of.i)(Lf, "y");
      return (0, bf.useLayoutEffect)((() => {
        const ff = Lf.current,
          tf = ff.querySelector(".ActiveMenuSideBarBodyTab");
        if (!tf || 0 === ff.clientHeight) return;
        const If = parseFloat(getComputedStyle(ff).scrollPaddingTop) || 0,
          bf = ff.getBoundingClientRect(),
          ef = tf.getBoundingClientRect();
        ef.top < bf.top + If ? ff.scrollTop -= bf.top + If - ef.top : ef.bottom > bf.bottom - If && (ff.scrollTop += ef.bottom - (bf.bottom - If))
      }), [ef.selectedItemId, If]), (0, zf.jsxs)("div", {
        ref: tf,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, zf.jsx)("div", {
          ref: Lf,
          className: nf()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: af,
            MenuSidebarScrollMoreBelow: df
          }),
          children: (0, zf.jsx)(Xf, {
            ...ef
          })
        }), df && (0, zf.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, zf.jsx)(Ef.b, {
            name: "angle-down"
          })
        })]
      })
    }
    var wf = If(3678),
      Uf = If(1299),
      Jf = If(6467),
      rf = If(3952),
      Tf = If(4531),
      Of = If(99),
      kf = If(2412),
      Kf = If(3876),
      lf = If(3885),
      Bf = If(2061),
      Qf = If(1776),
      Yf = If(8814),
      Af = If(22),
      Sf = If(37213);

    function Vf(ff) {
      let {
        setApplySettingsCallback: tf
      } = ff;
      const {
        clientEscMenuOptions: If
      } = (0, Af.m)(["clientEscMenuOptions"]), [ef, Lf] = (0, bf.useState)(!1), [nf, Ef] = (0, bf.useState)(!1), [af, df] = (0, bf.useState)(6400), [Df, uf] = (0, bf.useState)(3600), [Xf, of] = (0, bf.useState)(!1), [Cf, wf] = (0, bf.useState)(!1);

      function Uf(ff) {
        const tf = "screenshot" === ff ? Ef : Lf;
        tf(!0);
        const If = Xf ? "normals" : Cf ? "depth" : null;
        Sf.devTools.downloadScene(ff, {
          width: af,
          height: Df,
          colouring: If
        }).catch((ff => {
          console.error("Couldn't download the scene", ff)
        })).finally((() => {
          tf(!1)
        }))
      }
      return (0, zf.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, zf.jsx)(Yf.e, {
          label: "Disable Ambient Occlusion",
          checked: If.disableAmbientOcclusion,
          onClick: ff => {
            Af.c.setClientEscMenuOptions({
              disableAmbientOcclusion: ff
            }), tf((() => Yf.m))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Sf.devTools.supports("ambientLight") && (0, zf.jsx)(Yf.k, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: If.ambientLightIntensity,
          onChange: ff => {
            Sf.devTools.setAmbientLightIntensity(ff).then((() => {
              Af.c.setClientEscMenuOptions({
                ambientLightIntensity: ff
              })
            })).catch((ff => {
              console.error("Couldn't set the ambient light", ff)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Sf.devTools.supports("weaponRaycasts") && (0, zf.jsx)(Yf.e, {
          label: "Show Weapon Raycasts",
          checked: If.showWeaponRaycasts,
          onClick: ff => {
            Af.c.setClientEscMenuOptions({
              showWeaponRaycasts: ff
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, zf.jsx)(Yf.e, {
          label: "Hide Nametags",
          checked: If.hideNametags,
          onClick: ff => {
            Af.c.setClientEscMenuOptions({
              hideNametags: ff
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Sf.devTools.supports("sceneDownload") && (0, zf.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, zf.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, zf.jsx)(Yf.e, {
              label: "Apply normal-based coloring",
              checked: Xf,
              onClick: ff => {
                of(ff), ff && wf(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, zf.jsx)(Yf.e, {
              label: "Apply depth-based coloring",
              checked: Cf,
              onClick: ff => {
                wf(ff), ff && of(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, zf.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, zf.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, zf.jsx)(Bf.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ff, tf) => {
                  const If = parseInt(ff) || 6400;
                  df(If)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: af.toString()
              }), (0, zf.jsx)("span", {
                children: "X"
              }), (0, zf.jsx)(Bf.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ff, tf) => {
                  const If = parseInt(ff) || 3600;
                  uf(If)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: Df.toString()
              })]
            }), (0, zf.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, zf.jsxs)(sf.i, {
                onClick: () => {
                  Uf("screenshot")
                },
                disabled: nf,
                children: [nf && (0, zf.jsx)(Qf.d, {}), "Download Screenshot"]
              }), (0, zf.jsxs)(sf.i, {
                onClick: () => {
                  Uf("glb")
                },
                disabled: ef,
                children: [ef && (0, zf.jsx)(Qf.d, {}), "Download GLB"]
              })]
            })]
          }), (0, zf.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var jf = If(5135),
      Rf = If(799),
      Pf = If(1303),
      yf = If(6474),
      mf = If(37229),
      hf = If(4437),
      vf = If(4456),
      Nf = If(1845),
      Gf = If(1447),
      Zf = If(753),
      xf = If(2567),
      Mf = If(2686),
      Wf = If(1827),
      qf = If(452),
      gf = If(709),
      pf = If(3887),
      Ff = If(2513),
      Hf = If(6081),
      ft = If(1409),
      tt = If(723),
      It = If(4337),
      bt = If(1641),
      et = If(4294),
      Lt = If(4614);

    function nt(ff) {
      let {
        preview: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), bf = (0, Lt.h)(tf, "store:retiredRankRefundText"), ef = tf.premiumCurrency.toLocaleString();
      return (0, zf.jsx)(zf.Fragment, {
        children: If("store:retiredRankRefundText", {
          time: bf,
          amount: ef,
          superFriendLimit: (0, ft.b)([gf.p.rank]),
          friendLimit: (0, ft.b)([])
        })
      })
    }

    function Et(ff, tf) {
      bt.NotificationProvider.showAlertPopup({
        title: ff,
        textOpts: tf,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function dt(ff, tf, If) {
      const bf = tf instanceof tt.d ? tf.errorMessageForUser : null;
      null === bf && console.error(`Retired rank refund: ${ff} failed:`, tf), Et(null !== bf && void 0 !== bf ? bf : If)
    }

    function ct(ff) {
      let {
        className: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), [ef, Lf] = (0, bf.useState)(!1);
      return (0, zf.jsx)(sf.k, {
        className: tf,
        loading: ef,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Lf(!0), async function() {
            let ff;
            try {
              ff = await (0, It.f)()
            } catch (tf) {
              return void dt("loading the preview", tf, "store:rankCheckFailed")
            }
            if (!0 === await bt.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, zf.jsx)(nt, {
                  preview: ff
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ff = await (0, It.l)();
              (await Pf.userContextManager.getCurrentUserContext()).setRanks(ff.ranks), et.premiumCurrencyWalletStore.refresh(), Et("store:retiredRankRefunded", {
                title: {
                  amount: ff.premiumCurrency.toLocaleString()
                }
              })
            } catch (tf) {
              dt("refunding", tf, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Lf(!1)
          }))
        },
        children: If("store:retiredRankRefund")
      })
    }
    var st = If(977),
      Dt = If(1578);

    function zt(ff) {
      let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const [If, ef] = (0, bf.useState)((() => tf && !0 === (0, Dt.e)(ff)));
      return (0, bf.useEffect)((() => {
        if (!tf) return;
        let If = !0;
        return (0, Dt.j)(ff).then((ff => {
          If && null !== ff && ef(ff)
        })), () => {
          If = !1
        }
      }), [ff, tf]), tf && If
    }
    var ut = If(6073),
      Xt = If(6076);
    var ot = If(5958),
      Ct = If(4439),
      wt = If(2485),
      Ut = If(4371),
      Jt = If(2492),
      rt = If(1128),
      Tt = If(4360);
    const Ot = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function kt(ff, tf) {
      return null !== tf && void 0 !== tf ? tf : Ut.h[ff]
    }

    function Kt(ff, tf) {
      let {
        store: If,
        managementUrl: bf
      } = ff;
      if (!(0, Ut.e)(If)) return null;
      return {
        store: If,
        url: If === tf || !(0, Jt.b)(tf) ? kt(If, bf) : null
      }
    }
    async function lt() {
      try {
        return function(ff) {
          const tf = new Map;
          for (const {
              store: If,
              status: bf,
              autoRenewStatus: ef,
              managementUrl: Lf
            }
            of Object.values(ff.subscriptions)) !(0, Ut.e)(If) || (0, Ut.g)(bf) || "willNotRenew" === ef || tf.has(If) || tf.set(If, kt(If, Lf));
          return Array.from(tf, (ff => {
            let [tf, If] = ff;
            return {
              store: tf,
              managementUrl: If
            }
          }))
        }(await (0, rt.j)((0, Tt.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ff) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ff), null
      }
    }
    var Bt = If(4374),
      Qt = If(125),
      Yt = If(2674),
      At = If(1987),
      St = If(1431),
      Vt = If(4158),
      jt = If(4393);

    function Rt(ff, tf, If) {
      const bf = gf.l[(0, gf.h)(gf.l, tf)],
        ef = void 0 === bf ? void 0 : (0, Qt.c)(ff.entitlements, bf.entitlementId);
      return void 0 === ef || null === ef.expiresAt || (0, Ut.d)(ef) <= If ? null : ef.willRenew && null === ef.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(ef.expiresAt, If)
      } : {
        renews: !1,
        at: (0, Ut.d)(ef)
      }
    }
    var Pt = If(4353);
    const yt = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function mt() {
      (0, Yt.i)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function ht() {
      try {
        var ff;
        const {
          offering: tf
        } = await (0, Tt.getBillingClient)().getOfferings((0, pf.r)(gf.e.id).placementId);
        return null !== (ff = null === tf || void 0 === tf ? void 0 : tf.packages.find(Pt.isPricedPackage)) && void 0 !== ff ? ff : null
      } catch (tf) {
        return console.warn("Billing: loading the rank plan's price failed:", tf), null
      }
    }

    function vt(ff) {
      const {
        userContext: tf
      } = (0, Uf.c)(), {
        superRankInfo: If
      } = tf, ef = (0, wt.usePurchasesAllowed)(), Lf = (0, qf.Ec)(If), nf = ff && ef && (Lf || tf.ranksMayChange), [Ef, af] = (0, bf.useState)(null), [df, sf] = (0, bf.useState)(!1), [Df, zf] = (0, bf.useState)(!1), [uf, Xf] = (0, bf.useState)(null);
      (0, bf.useEffect)((() => {
        if (!nf) return;
        let ff = !1;
        const If = () => {
          Promise.all([(0, Tt.getBillingClient)().getSubscriptions(), ht()]).then((If => {
            let [bf, ef] = If;
            ff || (af({
              for: tf,
              answer: bf,
              pkg: ef
            }), sf(!1))
          }), (tf => {
            console.error("Billing: loading the player's subscriptions failed:", tf), ff || sf(!0)
          }))
        };
        If();
        const bf = At.c.addRefetchListener("billing", If);
        return () => {
          ff = !0, bf()
        }
      }), [nf, tf]);
      const of = nf && Lf && null !== Ef && Ef.for === tf ? function(ff, tf, If, bf) {
        var ef;
        const {
          customerInfo: Lf,
          actions: nf
        } = ff, Ef = gf.l[(0, gf.h)(gf.l, tf)], af = void 0 === Ef ? void 0 : (0, Qt.c)(Lf.entitlements, Ef.entitlementId), df = Rt(Lf, tf, bf);
        if (void 0 === af || null === df) return null;
        const sf = Object.entries(Lf.subscriptions).find((ff => {
          let [, tf] = ff;
          return tf.productId === af.productId && tf.store === af.store && !(0, Ut.g)(tf.status)
        }));
        if (void 0 === sf) return null;
        const [Df, zf] = sf, uf = (0, wt.getBillingStore)(), Xf = (null === If || void 0 === If ? void 0 : If.productId) === zf.productId && zf.store === uf;
        return {
          key: Df,
          tierId: tf,
          info: zf,
          actions: null !== (ef = (0, Qt.c)(nf, Df)) && void 0 !== ef ? ef : yt,
          date: df,
          pkg: Xf ? If : null,
          storePage: Kt(zf, uf)
        }
      }(Ef.answer, If.tier, Ef.pkg, Date.now()) : null;

      function Cf() {
        return !(0, wt.sessionActsForAccount)(tf) && (mt(), !0)
      }

      function wf(ff) {
        ff instanceof Bt.b && "loginRequired" === ff.code ? mt() : Xf(function(ff) {
          return ff instanceof Bt.b && "storeUnavailable" === ff.code ? (console.warn("Billing: the store didn't take a subscription change:", ff), "store:subscriptionStoreUnavailable") : ff instanceof Bt.b && "subscriptionActionUnavailable" === ff.code ? (console.warn("Billing: a subscription action billing no longer offers:", ff), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ff), "store:subscriptionChangeFailed")
        }(ff))
      }
      return {
        subscription: of,
        loadFailed: nf && Lf && df,
        busy: Df,
        errorKey: uf,
        change: async function(ff, If) {
          if (null === of || Df || Cf()) return;
          if (void 0 !== If && !await If()) return;
          zf(!0), Xf(null);
          const bf = (0, Tt.getBillingClient)();
          try {
            const If = await ("cancel" === ff ? bf.cancelSubscription(of.key) : bf.resumeSubscription(of.key));
            af({
              for: tf,
              answer: If,
              pkg: of.pkg
            }), (0, jt.f)()
          } catch (ef) {
            wf(ef)
          } finally {
            zf(!1)
          }
        },
        openManagePage: async function() {
          if (null === of || Df || Cf()) return;
          const ff = (0, Rf.isDiscordClient)() ? null : window.open("", "_blank");
          zf(!0), Xf(null);
          try {
            const tf = await (0, Tt.getBillingClient)().subscriptionManagementUrl(of.key, St.f.get().getCurrentLanguageCode());
            null === ff ? await (0, Vt.g)(tf) : (ff.opener = null, ff.location.href = tf)
          } catch (tf) {
            null === ff || void 0 === ff || ff.close(), wf(tf)
          } finally {
            zf(!1)
          }
        }
      }
    }
    var Nt = If(4541);

    function Gt(ff, tf) {
      return new Date(ff).toLocaleDateString(tf, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function Zt(ff) {
      var tf;
      let {
        showing: If,
        className: bf
      } = ff;
      const {
        t: ef,
        selectedLanguage: Lf
      } = (0, af.B)(), {
        subscription: df,
        loadFailed: Df,
        busy: uf,
        errorKey: Xf,
        change: of,
        openManagePage: Cf
      } = vt(If);
      if (Df) return (0, zf.jsx)("div", {
        className: nf()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", bf),
        children: ef("store:subscriptionLoadFailed")
      });
      if (null === df) return null;
      const {
        date: wf,
        info: Uf,
        actions: Jf,
        pkg: rf,
        storePage: Tf
      } = df, Of = wf.renews ? "store:renewsOn" : "store:endsOn", kf = Gt(wf.at, (0, af.q)(Lf.code, Of)), Kf = ef((0, pf.r)(df.tierId).nameKey), lf = null !== Uf.billingIssueDetectedAt, Bf = null === Tf ? null : ef("store:manageInStore", {
        store: Ot[Tf.store]
      }), Qf = null !== (tf = null === Tf || void 0 === Tf ? void 0 : Tf.url) && void 0 !== tf ? tf : null;
      return (0, zf.jsxs)("div", {
        className: nf()("RankSubscriptionManage", bf),
        children: [(0, zf.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [ef(Of, {
            date: kf
          }), wf.renews && null !== rf && (0, wt.subscriptionsSold)() && (0, zf.jsxs)(zf.Fragment, {
            children: [" \xb7 ", ef("store:pricePerMonth", {
              price: (0, Nt.g)(rf)
            })]
          })]
        }), lf && (0, zf.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, zf.jsx)(Ef.b, {
            name: "triangle-exclamation"
          }), " ", ef("store:paymentFailing", {
            rank: Kf
          })]
        }), null !== Bf && null === Qf && (0, zf.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Bf
        }), (0, zf.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Qf && (0, zf.jsx)(sf.k, {
            onClick: () => {
              (0, Vt.g)(Qf).catch((() => {}))
            },
            children: Bf
          }), Jf.manage && (0, zf.jsx)(sf.k, {
            disabled: uf,
            onClick: () => {
              Cf()
            },
            children: ef(lf ? "store:updatePayment" : "payments:manageSubscription")
          }), Jf.resume && (0, zf.jsx)(sf.i, {
            loading: uf,
            onClick: () => {
              of("resume")
            },
            children: ef("store:resumeSubscription")
          }), Jf.cancel && (0, zf.jsx)(sf.V, {
            loading: uf,
            onClick: () => {
              of("cancel", (() => async function(ff, tf, If) {
                const bf = Date.now() >= ff.info.currentPeriodEnd;
                return !0 === await bt.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: bf ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: tf
                    },
                    subtitle: {
                      rank: tf,
                      date: If
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(df, Kf, Gt(Uf.currentPeriodEnd, (0, af.q)(Lf.code, "store:cancelKeepsUntil")))))
            },
            children: ef("store:cancelSubscription")
          })]
        }), null !== Xf && (0, zf.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: ef(Xf)
        })]
      })
    }
    var xt = If(2939),
      it = If(4316),
      Mt = If(4300);

    function Wt(ff) {
      const {
        t: tf,
        selectedLanguage: If
      } = (0, af.B)(), {
        userContext: ef
      } = (0, Uf.c)(), {
        superRankInfo: Lf
      } = ef, nf = (0, wt.usePurchasesAllowed)(), Ef = ff && ((0, qf.Ec)(Lf) || ef.ranksMayChange) && nf, {
        accountId: df,
        data: sf
      } = (0, Mt.h)(jt.d, Ef);
      if ((0, bf.useEffect)((() => {
          if (Ef) return jt.d.watchAccount(), At.c.addRefetchListener("billing", ((ff, tf) => {
            "reconnected" === ff ? jt.d.refreshAfterReconnect(tf) : jt.d.refresh()
          }))
        }), [Ef]), !Ef || !(0, qf.Ec)(Lf) || null === sf || df !== ef.whamm) return null;
      const Df = Rt(sf, Lf.tier, Date.now());
      if (null === Df) return null;
      const zf = Df.renews ? "store:renewsOn" : "store:endsOn",
        uf = (0, af.e)(If.code, zf, Df.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Xf = (0, wt.getBillingStore)(),
        of = null !== Xf && (0, Ut.e)(Xf) ? function(ff, tf) {
          const If = Object.values(ff.subscriptions).find((ff => ff.store === tf && !(0, Ut.g)(ff.status)));
          return void 0 === If ? null : kt(tf, If.managementUrl)
        }(sf, Xf) : null;
      return {
        text: tf(zf, {
          date: uf
        }),
        manageUrl: of
      }
    }
    var qt = If(4705),
      gt = If(4761);

    function pt(ff) {
      let {
        subscribable: tf,
        days: If,
        price: ef,
        buying: Lf,
        onBuyDays: nf
      } = ff;
      const {
        t: Ef
      } = (0, af.B)(), [df, Df] = (0, bf.useState)(wt.subscriptionsSold), uf = tf && df;
      return (0, zf.jsxs)(zf.Fragment, {
        children: [tf && (0, zf.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, zf.jsx)(gt.c, {
            onOfferedChange: Df,
            source: "accountSettings"
          })
        }), uf && (0, zf.jsx)(qt.d, {
          days: If,
          price: ef,
          disabled: Lf,
          onClick: nf
        }), !uf && (0, zf.jsxs)(sf.q, {
          className: "AccountSettingsSuperRankProlong",
          loading: Lf,
          onClick: nf,
          children: [(0, zf.jsx)(pf.k, {}), Ef("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: If,
            price: ef
          })]
        })]
      })
    }
    var Ft = If(37236),
      Ht = If(1799),
      fI = If(5063),
      tI = If(3917);

    function II(ff) {
      let {
        showing: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), {
        data: bf,
        failed: ef
      } = (0, Mt.h)(fI.g, tf);
      return 0 === (null === bf || void 0 === bf ? void 0 : bf.length) || null === bf && !ef ? null : (0, zf.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, zf.jsx)("div", {
          className: "AccountSettingsLabel",
          children: If("paymentHistory:title")
        }), null === bf && ef && (0, zf.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: If("paymentHistory:loadFailed")
        }), null !== bf && (0, zf.jsx)("ul", {
          className: "PaymentHistoryList",
          children: bf.map((ff => (0, zf.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, zf.jsx)(tI.b, {
              entry: ff
            }), (0, zf.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, zf.jsx)("div", {
                children: (0, tI.g)(If, ff)
              }), (0, zf.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ff.at).toLocaleDateString(), "number" === typeof ff.orderId && ` \xb7 ${If("paymentHistory:order",{orderId:ff.orderId})}`]
              })]
            })]
          }, (0, fI.c)(ff))))
        })]
      })
    }
    var bI = If(4770),
      eI = If(1425),
      LI = If(1387),
      nI = If(1622),
      EI = If(440),
      aI = If(4116);
    const dI = {
      appStore: {
        name: Ot.appStore,
        ...EI.gc.appStore
      },
      googlePlay: {
        name: Ot.googlePlay,
        ...EI.gc.googlePlay
      },
      discord: {
        name: Ot.discord,
        ...EI.gc.discord
      }
    };

    function cI(ff) {
      let {
        warning: tf,
        subscriptions: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return null !== If && 0 === If.length ? (0, zf.jsx)(zf.Fragment, {
        children: bf(tf)
      }) : (0, zf.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [bf(tf), null === If && (0, zf.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: bf("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== If && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: bf("auth:deleteAccountStoreSubscriptions")
          }), (0, zf.jsx)(aI.e, {
            className: "DeleteAccountSubtitleLinks",
            links: If.map((ff => {
              let {
                store: tf,
                managementUrl: If
              } = ff;
              return {
                ...dI[tf],
                url: If
              }
            }))
          })]
        })]
      })
    }

    function sI(ff) {
      let {
        deletion: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, af.B)(), ef = ff => null === ff ? "" : (0, af.e)(bf.code, tf.message, ff, {
        dateStyle: "medium"
      });
      return (0, zf.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [If(tf.message, {
          date: ef(tf.erasesAt),
          until: ef(tf.keptUntil),
          reviewDate: ef(tf.reviewAt)
        }), (0, zf.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: If("auth:accountDeletionFooter")
        })]
      })
    }
    var DI = If(6504);

    function zI(ff) {
      let {
        showing: tf
      } = ff;
      const {
        userContext: If,
        isUserContextUpdating: ef
      } = (0, Uf.c)(), {
        t: Lf
      } = (0, af.B)(), [nf, Ef] = (0, bf.useState)(!1), [df, Df] = (0, bf.useState)(null), [uf, Xf] = (0, bf.useState)(null), of = (0, bf.useRef)(tf);
      (0, bf.useEffect)((() => (of.current = tf, () => {
        of.current = !1
      })), [tf]);
      const Cf = ef || nf,
        wf = nf || ef && (null === uf || void 0 === uf ? void 0 : uf.account) === If.whamm;
      return (0, zf.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, zf.jsxs)(sf.V, {
          onClick: async function() {
            if (!nf) {
              Ef(!0);
              try {
                const ff = await async function() {
                  const [ff, tf] = await Promise.all([lt(), XI(If)]);
                  if (!of.current) return eI.b.ok();
                  const bf = (0, Gf.c)(If.getPlayerName(), !Of.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await bt.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: bf
                        }
                      },
                      subtitle: (0, zf.jsx)(cI, {
                        warning: uI(If.hasLogin(), tf),
                        subscriptions: ff
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: tf ? Lf("auth:deleteAccountTypedConfirm", {
                        playerName: bf
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return eI.b.ok();
                  const ef = await (0, Pf.postJsonWithMetricsCookiesAndJsonResponse)(`${LI.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Af.c.get("gameState")
                  }, {
                    retries: 3
                  }, If.getMetricsCookies());
                  if (ef.error) return eI.b.error(ef.error);
                  const {
                    deletion: nf
                  } = ef;
                  await bt.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, zf.jsx)(sI, {
                      deletion: nf
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, Rf.isDiscordClient)() && (await nI.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return DI.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Xf({
                    account: If.whamm
                  }), (0, yf.d)(If.whamm, {
                    keepStoredGuest: !0
                  }), eI.b.ok()
                }(), tf = ff.isError() ? ff.asError().message : null;
                Df(tf)
              } catch (ff) {
                console.error("Failed to delete account:", ff), Df(Lf("auth:genericDeleteAccountError"))
              }
              Ef(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Cf,
          children: [wf && (0, zf.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, zf.jsx)(Qf.d, {})
          }), Lf("auth:deleteAccount")]
        }), df && (0, zf.jsx)("div", {
          className: "DeleteAccountError",
          children: df
        })]
      })
    }

    function uI(ff, tf) {
      return (0, Rf.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ff ? "auth:deleteAccountLossWarning" : tf ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function XI(ff) {
      try {
        const {
          accountCreatedAt: tf
        } = await (0, rt.j)(Wf.d.getPlayerProfile(ff, {
          lowerCaseName: ff.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== tf && Date.now() - tf >= 7 * qf.j
      } catch (tf) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", tf), !0
      }
    }
    var oI = If(4862),
      CI = If(5921),
      wI = If(5917);

    function UI(ff) {
      let {
        showing: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), {
        data: bf,
        failed: ef
      } = (0, Mt.h)(oI.c, tf), Lf = null === bf ? null : (0, oI.g)(bf);
      return (0, zf.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, zf.jsx)("div", {
          className: "AccountSettingsLabel",
          children: If("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Lf && !ef && (0, zf.jsx)(Qf.d, {}), null === Lf && ef && (0, zf.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [If("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, zf.jsx)(sf.i, {
            className: "SmallTextLight",
            onClick: () => {
              oI.c.refresh()
            },
            children: If("general:tryAgain")
          })]
        }), 0 === (null === Lf || void 0 === Lf ? void 0 : Lf.length) && (0, zf.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: If("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Lf && Lf.length > 0 && (0, zf.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Lf.map((ff => {
            let {
              name: tf,
              exclusion: bf
            } = ff;
            const ef = wI.f[bf];
            return (0, zf.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, zf.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: tf
              }), (0, zf.jsx)(sf.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, CI.e)(ef, tf, {
                    chatMessage: null
                  })
                },
                children: If(wI.h[ef].text)
              })]
            }, tf)
          }))
        })]
      })
    }
    const JI = (0, bf.memo)((function(ff) {
      var tf, If;
      let {
        showing: ef,
        inGame: Lf
      } = ff;
      const {
        t: df,
        selectedLanguage: Df
      } = (0, af.B)(), {
        hideSocialLocationFrom: uf
      } = (0, Af.m)(["hideSocialLocationFrom"]), Xf = (0, wt.usePurchasesAllowed)(), of = (0, bI.l)();
      (0, Ct.k)();
      const Cf = (0, wf.e)(),
        {
          userContext: Jf,
          isUserContextUpdating: rf
        } = (0, Uf.c)(),
        [Tf, kf] = (0, bf.useState)(null !== (tf = Jf.getPlayerName()) && void 0 !== tf ? tf : ""),
        [Kf, lf] = (0, bf.useState)(null),
        Sf = (0, qf.jc)((0, af.q)(Df.code, "general:timeLeft"), Jf.superRankInfo),
        Vf = null === (If = Wt(ef)) || void 0 === If ? void 0 : If.text,
        tt = Date.now(),
        It = (0, Ff.k)(tt),
        bt = (0, pf.x)(tt),
        et = (0, Ff.h)(tt),
        Lt = (0, pf.r)(It.id),
        {
          purchasing: nt,
          error: Et,
          purchase: dt
        } = (0, hf.b)(vf.b),
        Dt = et && (0, zf.jsxs)(sf.q, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, it.b)({
              productId: bt.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, zf.jsx)(pf.k, {}), df(Lt.giftKey)]
        }),
        Ut = (0, pf.o)(Jf.getPlayerRanks(), tt),
        Jt = (0, pf.t)(Jf.superRankInfo, tt),
        rt = function() {
          var ff;
          return zt(st.N, (null !== (ff = (0, Xt.e)()) && void 0 !== ff ? ff : ut.j).settingsLine)
        }(),
        Tt = (0, ot.c)(null !== Jt && void 0 !== Jt ? Jt : tt, "superRankEnds:settingsLine"),
        Ot = It.id !== gf.p.id || (0, qf.Ec)(Jf.superRankInfo),
        kt = Ot && !Ut && (0, qf.Ec)(Jf.superRankInfo) ? Jf.superRankInfo : null,
        Kt = Sf ? df("general:timeLeft", {
          time: Sf
        }) : !(Ot && Xf) && Vf,
        [lt, Bt] = (0, bf.useState)(!1),
        [Qt, Yt] = (0, bf.useState)(!1),
        At = (0, bf.useRef)(null),
        St = (0, bf.useRef)(null);
      (0, jf.d)(St, Lf);
      const Vt = (0, bf.useRef)(null),
        jt = (0, xf.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Rt = Jf !== Pf.NULL_USER_CONTEXT && !Jf.isLoggedIn(),
        Pt = Rt && 0 !== (null === jt || void 0 === jt ? void 0 : jt.length),
        yt = Rt && !Jf.hasLogin(),
        [mt, ht] = (0, bf.useState)([]),
        [vt, Nt] = (0, bf.useState)(!1),
        Gt = Jf.playerHasRank("youtuber"),
        Mt = (0, bf.useCallback)((() => Wf.d.getPlayerProfile(Jf, {
          lowerCaseName: Jf.getPlayerName().toLowerCase()
        }).then((ff => {
          ht(ff.socialLinks)
        })).catch((ff => {
          console.error("Failed to refresh social links", ff)
        }))), [Jf]);

      function qt(ff) {
        ff !== Tf && ((0, Gf.l)(ff) ? (ff = (0, Gf.o)(ff), lf(df("homePage:nameCharacters"))) : lf(null), At.current && (At.current.value = ff), kf(ff))
      }
      return (0, bf.useEffect)((() => (!0 === ef ? (clearInterval(Vt.current), Vt.current = setInterval(Cf, 1e3)) : clearInterval(Vt.current), () => {
        clearInterval(Vt.current)
      })), [ef, Cf]), (0, bf.useEffect)((() => {
        var ff;
        kf(null !== (ff = Jf.getPlayerName()) && void 0 !== ff ? ff : "")
      }), [Jf]), (0, bf.useEffect)((() => {
        if (!ef || !Gt || rf) return;
        let ff = !1;
        return Nt(!0), ht([]), Wf.d.getPlayerProfile(Jf, {
          lowerCaseName: Jf.getPlayerName().toLowerCase()
        }).then((tf => {
          ff || ht(tf.socialLinks)
        })).catch((ff => {
          console.error("Failed to load social links", ff)
        })).finally((() => {
          ff || Nt(!1)
        })), () => {
          ff = !0
        }
      }), [ef, Gt, rf, Jf]), (0, zf.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Lf && (0, zf.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: df("settingsMenu:accountSettingsInGameWarning")
        }), (0, zf.jsxs)("div", {
          ref: St,
          className: nf()("AccountSettingsLockable", {
            AccountSettingsLocked: Lf
          }),
          "data-pad-ignore": Lf || void 0,
          children: [(0, zf.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, zf.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [df("homePage:discordNamePopupTitle"), (0, zf.jsxs)(Nf.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, Zf.h)({
                  name: Jf.getPlayerName()
                }),
                onClick: () => {
                  Af.c.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, zf.jsx)(Ef.b, {
                  name: "arrow-up-right-from-square"
                }), " ", df("profileCard:viewProfile")]
              })]
            }), (0, zf.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, zf.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [Of.featureFlags.canChangeName && (0, zf.jsx)(Bf.d, {
                  className: "EnterName",
                  placeholderText: df("homePage:enterName"),
                  maxLength: Gf.h,
                  defaultValue: Tf,
                  onValueChange: ff => {
                    qt(ff)
                  },
                  forcedText: lt || !Of.featureFlags.canChangeName ? Tf : null,
                  blurOnEnter: !0,
                  domRef: At
                }), (0, zf.jsx)(sf.i, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    qt((0, Gf.d)())
                  },
                  children: (0, zf.jsx)(Ef.b, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !Of.featureFlags.canChangeName && (0, zf.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Gf.c)(Tf, !Of.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, zf.jsx)(sf.i, {
                className: "ChooseNameButton",
                disabled: lt || Tf === Jf.getPlayerName(),
                onClick: () => {
                  Tf.length < Gf.j ? lf(df("homePage:changeNameMinLengthError", {
                    length: Gf.j
                  })) : Tf.length > Gf.h ? lf(df("homePage:changeNameMaxLengthError", {
                    length: Gf.h
                  })) : (Bt(!0), lf(null), (0, mf.h)(Jf, Tf).then((ff => {
                    Bt(!1), "taken" === ff.outcome ? lf(df("homePage:nameTaken")) : "refused" === ff.outcome ? lf(ff.message) : "failed" === ff.outcome && lf(df((0, mf.f)(ff.failure)))
                  })))
                },
                children: df("general:choose")
              })]
            }), Kf && (0, zf.jsx)("div", {
              className: "ChooseAccNameError",
              children: Kf
            })]
          }), (0, zf.jsx)(Yf.e, {
            label: (() => {
              if ((0, ft.l)(uf)) {
                const ff = (0, af.q)(Df.code, "general:timeLeft"),
                  tf = (0, qf.cb)(ff, Date.now(), uf + ft.j);
                return `${df("settingsMenu:hideSocialLocation")} (${df("general:timeLeft",{time:tf})})`
              }
              return df("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ff = !(0, ft.l)(uf);
              (0, Ht.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ff ? "on" : "off"
              }), Yt(!0), Wf.d.setHideSocialLocation(Jf, ff).then((() => {
                Af.c.set({
                  hideSocialLocationFrom: ff ? Date.now() : null
                })
              })).finally((() => {
                Yt(!1)
              }))
            },
            checked: (0, ft.l)(uf),
            disabled: Qt
          }), Gt && (0, zf.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, zf.jsx)("div", {
              className: "AccountSettingsLabel",
              children: df("settingsMenu:socialLinks")
            }), vt && (0, zf.jsx)(Qf.d, {}), !vt && (0, zf.jsx)(Ft.e, {
              socialLinks: mt,
              editable: !0,
              userContext: Jf,
              onLinksUpdated: Mt
            })]
          }), (0, zf.jsxs)("div", {
            className: "SettingBox",
            children: [(0, zf.jsx)("div", {
              className: "AccountSettingsLabel",
              children: df(Pt ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, zf.jsx)(Mf.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), Of.featureFlags.useLogin && (null !== Jf.loggedInInfo || Jf.isLoggedIn()) && (0, zf.jsxs)(zf.Fragment, {
              children: [(0, zf.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, zf.jsxs)(sf.V, {
                onClick: () => {
                  (0, yf.d)(Jf.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: Jf.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, zf.jsx)(Ef.b, {
                  name: "right-from-bracket"
                }), df("auth:signOut")]
              })]
            })]
          }), null !== kt && (0, zf.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, zf.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, zf.jsx)(pf.g, {
                tierId: kt.tier
              })
            }), (0, zf.jsx)(Zt, {
              showing: ef
            })]
          }), !Ut && Xf && (0, zf.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, zf.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, zf.jsx)(pf.g, {
                tierId: It.id
              })
            }), null !== Jt && (0, zf.jsx)(Hf.d, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: Jt,
              timeLeft: rt ? Tt : void 0
            }), (0, zf.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, zf.jsxs)(sf.q, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, xt.k)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, zf.jsx)(pf.k, {}), df(null !== Jt ? "store:upgradeToHyperRank" : Lt.getKey)]
              }), null !== Jt && (0, zf.jsx)(ct, {
                className: "AccountSettingsSuperRankProlong"
              }), Dt]
            }), (0, zf.jsx)(bI.d, {
              ...of
            })]
          }), Ut && (0, zf.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, zf.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, zf.jsx)(pf.g, {
                tierId: It.id
              }), Kt && (0, zf.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", Kt, ")"]
              })]
            }), Ot && (0, zf.jsx)(Zt, {
              showing: ef
            }), Xf && et && (0, zf.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, qf.Ec)(Jf.superRankInfo) && (0, zf.jsx)(pt, {
                subscribable: It.id === gf.e.id,
                days: bt.product.days,
                price: bt.price,
                buying: nt,
                onBuyDays: () => {
                  dt(bt.id, "accountSettings")
                }
              }), Dt]
            }), Et && (0, zf.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: df(Et)
            }), (0, zf.jsx)(bI.d, {
              ...of
            })]
          }), (0, zf.jsx)(II, {
            showing: ef
          }), Of.featureFlags.useSocialFeatures && (0, zf.jsx)(UI, {
            showing: ef
          }), (0, zf.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, zf.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, zf.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: df(rI(yt, Pt))
              }), (0, Rf.isDiscordClient)() && (0, zf.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: df("auth:discordActivityKickWarning")
              }), (0, zf.jsx)(zI, {
                showing: ef
              })]
            }), (0, zf.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: df(yt ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function rI(ff, tf) {
      return ff ? tf ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var TI = If(37238),
      OI = If(5414),
      kI = If(1748),
      KI = If(2455),
      lI = If(11406),
      BI = If(37252);

    function QI() {
      const {
        t: ff
      } = (0, af.B)();
      return (0, KI.i)("localPlayerAlive") ? (0, zf.jsx)(lI.b, {
        icon: "camera-alt",
        title: ff("screenshotMode:title"),
        sub: ff("screenshotMode:entrySub"),
        onClick: BI.e
      }) : null
    }
    var YI = If(37265);
    const AI = (0, bf.memo)((function(ff) {
        let {
          inGame: tf
        } = ff;
        const {
          t: If,
          selectedLanguage: bf
        } = (0, af.B)(), {
          clientEscMenuOptions: ef,
          showDebugOverlay: Lf,
          isTouchScreen: nf
        } = (0, Af.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Ef = (0, rf.j)("hideCoordinates");
        let df = "settingsMenu:showCoordinates",
          sf = "settingsMenu:showChunkCoordinates";

        function Df(ff) {
          const tf = new Intl.DisplayNames([ff], {
            type: "language"
          }).of(ff);
          return tf.charAt(0).toUpperCase() + tf.slice(1)
        }
        return Ef && (df = "settingsMenu:showCoordinatesHidden", sf = "settingsMenu:showChunkCoordinatesHidden"), (0, zf.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [tf && Of.featureFlags.canUseInviteLinks && (0, zf.jsxs)("div", {
            className: "SettingBox",
            children: [(0, zf.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: If("settingsMenu:inviteLink")
            }), (0, zf.jsx)(TI.f, {})]
          }), (0, zf.jsxs)("div", {
            className: "SettingBox",
            children: [(0, zf.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: If("settingsMenu:language")
            }), (0, zf.jsx)(OI.d, {
              options: Object.entries(af.k).map((ff => {
                let [tf, If] = ff;
                return {
                  label: (0, zf.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, zf.jsx)("img", {
                      src: If.flagImg,
                      alt: "flag"
                    }), (0, zf.jsxs)("span", {
                      children: [Df(tf), " ", (0, zf.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", tf, ")"]
                      })]
                    })]
                  }),
                  value: tf
                }
              })),
              value: bf.code,
              onChange: ff => {
                St.f.get().setCurrentLanguage(ff.value)
              }
            })]
          }), tf && nf && (0, YI.b)() && (0, zf.jsx)(QI, {}), !(0, Of.isMobileApp)() && (0, kI.j)() && Of.featureFlags.useForceRotateForceFullscreenOverlay && (0, zf.jsx)(Yf.e, {
            label: If("settingsMenu:disableFullscreenMode"),
            checked: ef.disableFullscreen,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                disableFullscreen: ff
              })
            }
          }), (0, zf.jsx)(Yf.e, {
            label: If(df),
            checked: ef.showCoordinates,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showCoordinates: ff
              })
            },
            disabled: Ef
          }), (0, zf.jsx)(Yf.e, {
            label: If(sf),
            checked: ef.showChunkCoordinates,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showChunkCoordinates: ff
              })
            },
            disabled: Ef
          }), (0, zf.jsx)(Yf.e, {
            label: If("settingsMenu:showFps"),
            checked: ef.showFPS,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showFPS: ff
              })
            }
          }), (0, zf.jsx)(Yf.e, {
            label: If("settingsMenu:disableBunnyHopping"),
            checked: ef.disableBunnyHopping,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                disableBunnyHopping: ff
              })
            }
          }), (0, nI.y)() && (0, zf.jsx)(Yf.e, {
            label: If("settingsMenu:showChat"),
            checked: ef.showChat,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showChat: ff
              })
            }
          }), (0, zf.jsx)(Yf.e, {
            label: If("settingsMenu:showDebugOverlay"),
            checked: Lf,
            onClick: ff => {
              Af.c.set({
                showDebugOverlay: ff
              })
            }
          }), Of.featureFlags.useSocialFeatures && (0, zf.jsx)(Yf.e, {
            label: If("settingsMenu:showFriendOnlineToasts"),
            checked: ef.showFriendOnlineToasts,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showFriendOnlineToasts: ff
              })
            }
          }), (0, zf.jsx)(Yf.e, {
            label: If("settingsMenu:showNewItemIndicator"),
            checked: ef.showNewItemIndicator,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showNewItemIndicator: ff
              })
            }
          }), (0, zf.jsx)(Yf.e, {
            label: If("settingsMenu:showTeamSymbols"),
            checked: ef.showTeamSymbols,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showTeamSymbols: ff
              })
            },
            circleInfoText: If("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      SI = (0, bf.memo)((function() {
        const {
          t: ff
        } = (0, af.B)(), {
          soundVolume: tf,
          musicVolume: If,
          clientEscMenuOptions: bf
        } = (0, Af.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, zf.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, zf.jsx)(Yf.k, {
            name: ff("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: If,
            onChange: ff => {
              Af.c.set({
                musicVolume: Math.round(100 * ff) / 100
              })
            },
            format: ff => ff.toFixed(2)
          }), (0, zf.jsx)(Yf.k, {
            name: ff("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: tf,
            onChange: ff => {
              Af.c.set({
                soundVolume: Math.round(100 * ff) / 100
              })
            },
            format: ff => ff.toFixed(2)
          }), (0, zf.jsx)(Yf.e, {
            label: ff("settingsMenu:showSoundDirections"),
            checked: bf.showSoundDirections,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showSoundDirections: ff
              })
            },
            circleInfoText: ff("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var VI = If(1075),
      jI = If(1761),
      RI = If(2903),
      PI = If(2892),
      yI = If(2728);
    const mI = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function hI() {
      const {
        t: ff
      } = (0, af.B)(), tf = (0, yI.b)(), {
        mobilePushNotificationsCanAsk: If
      } = (0, Af.m)(["mobilePushNotificationsCanAsk"]), [ef, Lf] = (0, bf.useState)(null), [nf, Ef] = (0, bf.useState)(!1), [df, Df] = (0, bf.useState)(null), [uf, Xf] = (0, bf.useState)(!1), of = (0, bf.useCallback)((() => {
        (0, RI.d)().then((ff => {
          tf.current && (Lf(ff), Ef(!1))
        })).catch((ff => {
          console.error("Failed to load push notification targets:", ff), tf.current && Ef(!0)
        }))
      }), [tf]), Cf = (0, bf.useCallback)((() => {
        (0, PI.d)().then((ff => {
          tf.current && Df((() => ff))
        }))
      }), [tf]);
      (0, bf.useEffect)((() => {
        of()
      }), [of]), (0, bf.useEffect)((() => {
        Cf()
      }), [Cf, If]), (0, jI.e)(RI.h, of);
      const wf = null === ef ? [] : Object.keys(mI).filter((ff => ef[ff] > 0));
      return (0, zf.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, zf.jsx)("div", {
          className: "SliderText",
          children: ff("notificationSettings:pushNotifications")
        }), null === ef && nf && (0, zf.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ff("notificationSettings:pushTargetsLoadFailed")
        }), null !== ef && 0 === wf.length && (0, zf.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ff("notificationSettings:pushTargetsNone")
        }), wf.length > 0 && (0, zf.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: wf.map((tf => {
            var If;
            return (0, zf.jsx)("li", {
              children: ff(mI[tf], {
                count: null !== (If = null === ef || void 0 === ef ? void 0 : ef[tf]) && void 0 !== If ? If : 0
              })
            }, tf)
          }))
        }), null !== df && (0, zf.jsx)(sf.i, {
          className: "PushNotificationSettingsButton",
          loading: uf,
          onClick: () => {
            Xf(!0), df().catch((ff => {
              console.error("Failed to turn on push notifications:", ff)
            })).finally((() => {
              tf.current && (Xf(!1), Cf())
            }))
          },
          children: ff("notificationSettings:pushTurnOn")
        })]
      })
    }
    var vI = If(4209),
      NI = If(2876),
      GI = If(1990),
      ZI = If(36);
    async function xI() {
      return "dailyDropReminderAsked_" + (await Pf.userContextManager.getCurrentUserContext()).whamm
    }

    function iI(ff) {
      return async function(ff) {
        if (ff.remindersOn || (0, Af.d)(Af.c.get("gameState"))) return null;
        const tf = await xI();
        if (null !== ZI.l.getItem(tf)) return null;
        const [If, bf] = await Promise.all([(0, PI.d)().catch((ff => (console.error("Couldn't tell whether this device can take push notifications:", ff), null))), MI()]);
        if (null === If && !bf) return null;
        if (null !== If && ((0, NI.e)() || (0, PI.f)())) return null;
        return {
          askedKey: tf,
          requester: If
        }
      }(ff).catch((ff => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ff), null)))
    }

    function MI() {
      return (0, RI.d)().then((ff => ff.app + ff.browser + ff.msnPlay > 0), (ff => (console.error("Couldn't tell where push notifications reach this account:", ff), !0)))
    }
    async function WI(ff) {
      const tf = (0, vI.s)({
          remindersOn: !0
        }),
        If = null === ff ? Promise.resolve() : ff(),
        [bf, ef] = await Promise.allSettled([tf, If]);
      "rejected" === bf.status && console.error("Failed to turn on Lucky Skin Block reminders:", bf.reason), "rejected" === ef.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ef.reason), "rejected" !== bf.status && "rejected" !== ef.status || GI.j.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const qI = {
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
      gI = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function pI(ff) {
      let {
        setting: tf,
        value: If
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = (0, yI.b)(), [Ef, df] = (0, bf.useState)(null), [sf, Df] = (0, bf.useState)(!1), [uf, Xf] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        "remindersOn" === tf && (0, PI.d)().then((ff => {
          Lf.current && Xf((() => ff))
        }), (ff => {
          console.error("Couldn't tell whether this device can take push notifications:", ff)
        }))
      }), [tf, Lf]), (0, zf.jsx)(Yf.e, {
        className: nf()({
          DailyDropSettingFailed: sf
        }),
        label: ef(gI[tf].label),
        checked: null !== Ef && void 0 !== Ef ? Ef : If,
        note: sf ? ef("dailyDrop:settingFailed") : void 0,
        onClick: ff => {
          null === Ef && (df(ff), Df(!1), ff && null !== uf && uf().catch((ff => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ff)
          })), (0, vI.p)("daily_drop.setting", `${gI[tf].reportAs}_${ff?"on":"off"}`), "remindersOn" === tf && xI().then((ff => {
            ZI.l.setItem(ff, !0)
          }), (ff => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ff)
          })), (0, vI.s)("hidden" === tf ? {
            hidden: ff
          } : {
            remindersOn: ff
          }).catch((ff => {
            console.error(`Failed to save the Lucky Skin Block's ${tf} setting:`, ff), Lf.current && Df(!0)
          })).finally((() => {
            Lf.current && df(null)
          })))
        }
      })
    }
    const FI = (0, bf.memo)((function() {
      const {
        t: ff
      } = (0, af.B)(), {
        clientEscMenuOptions: tf
      } = (0, Af.m)(["clientEscMenuOptions"]), {
        userContext: If
      } = (0, Uf.c)(), bf = If.dailyDrop;
      return (0, zf.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Of.featureFlags.useSocialFeatures && (0, zf.jsx)(Yf.i, {
          label: ff("notificationSettings:friendRequests"),
          options: VI.e.map((tf => ({
            value: tf,
            label: ff(qI[tf].label)
          }))),
          value: tf.friendRequestNotifications,
          onChange: ff => {
            Af.c.setClientEscMenuOptions({
              friendRequestNotifications: ff
            })
          },
          circleInfoText: (0, zf.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: VI.e.map((tf => (0, zf.jsxs)("div", {
              children: [(0, zf.jsx)("b", {
                children: ff(qI[tf].label)
              }), ": ", ff(qI[tf].info)]
            }, tf)))
          })
        }), null !== bf && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)(pI, {
            setting: "remindersOn",
            value: bf.remindersOn
          }), (0, zf.jsx)(pI, {
            setting: "hidden",
            value: bf.hidden
          })]
        }), (0, zf.jsx)(hI, {})]
      })
    }));
    var HI = If(37274),
      fb = If(876),
      tb = If(998),
      Ib = If(1038),
      bb = If(5194),
      eb = If(5190),
      Lb = If(730),
      nb = If(28),
      Eb = If(1144),
      ab = If(1167),
      db = If(1153);

    function cb() {
      const {
        t: ff
      } = (0, af.B)(), {
        clientEscMenuOptions: tf
      } = (0, Af.m)(["clientEscMenuOptions"]), If = (0, db.k)(Eb.i), ef = (0, bf.useRef)({
        landscape: !1,
        portrait: !1
      });
      ef.current.landscape ||= (0, ab.b)(), ef.current.portrait ||= (0, ab.e)();
      const Lf = function(ff, tf, If) {
        return ff ? tf ? ["portrait", "landscape"] : ["portrait"] : If ? ["landscape", "portrait"] : ["landscape"]
      }(If, ef.current.landscape, ef.current.portrait);
      return (0, zf.jsx)(zf.Fragment, {
        children: Lf.map((If => {
          const bf = function(ff) {
              return "portrait" === ff ? "cameraFOVPortrait" : "cameraFOV"
            }(If),
            ef = "portrait" === If || Lf.length > 1,
            nf = ff("portrait" === If ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, zf.jsx)(Yf.k, {
            name: ef ? `${ff("settingsMenu:fieldOfView")} (${nf})` : ff("settingsMenu:fieldOfView"),
            min: Eb.e,
            max: Eb.d,
            step: 1,
            initValue: tf[bf],
            onChange: ff => {
              Af.c.setClientEscMenuOptions("cameraFOVPortrait" === bf ? {
                cameraFOVPortrait: ff
              } : {
                cameraFOV: ff
              })
            }
          }, If)
        }))
      })
    }
    var sb = If(37271);
    var Db = If(2364),
      zb = If(6227),
      ub = If(6123);
    const Xb = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function ob(ff) {
      return Xb.has(ff) ? kf.gameBridge.lookup("RJ", null) : null
    }

    function Cb(ff) {
      if (!(0, Lb.D)(Af.c.get("clientEscMenuOptions")[ff])) return Af.c.get("clientEscMenuOptions")[ff];
      const tf = ob(ff);
      return null !== tf ? tf[Xb.get(ff)] : ZI.l.getItem(ff)
    }

    function wb(ff, tf, If) {
      return null !== If && ff >= tf && If > ff
    }

    function Ub(ff) {
      let tf, If = null;
      const bf = {
        own(bf) {
          const ef = function(ff, tf) {
            if ((0, Lb.D)(ZI.l.getItem(ff))) return null;
            const If = "vertical" === Xb.get(ff) ? 1 : 0;
            return (0, Db.d)((0, zb.g)()[If], tf[If], (0, HI.c)(tf)[If])
          }(ff, bf);
          return void 0 !== tf && ef === tf || (If = ef), If
        },
        toSave(ff, If, ef) {
          const Lf = bf.own(ef);
          return tf = wb(ff, If, Lf) ? Lf : ff, tf
        }
      };
      return bf
    }

    function Jb(ff, tf, If) {
      return bf => {
        const ef = tf.own(If);
        return wb(bf, ff, ef) ? `\u2066${`${ef}\xa0\u2192\xa0${bf}`}\u2069` : String(bf)
      }
    }

    function rb(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tf;
      if ("useTouchControls" === ff) return void(0, ub.b)(tf);
      ff in Af.c.get("clientEscMenuOptions") && Af.c.setClientEscMenuOptions({
        [ff]: tf
      });
      const bf = ob(ff);
      null !== bf && kf.gameBridge.send("setChunkAddDistance", {
        ...bf,
        [Xb.get(ff)]: tf
      }), ZI.l.setItem(ff, If)
    }
    var Tb = If(6233),
      Ob = If(37282);

    function kb() {
      var ff;
      const {
        t: tf
      } = (0, af.B)(), {
        clientEscMenuOptions: If
      } = (0, Af.m)(["clientEscMenuOptions"]), [ef, Lf] = (0, bf.useState)(!1), [nf, Ef] = (0, bf.useState)(!1), df = () => {
        Lf((0, Ob.t)()), Ef((0, Tb.e)("pixelScale"))
      };
      (0, bf.useEffect)((() => (df(), (0, Ob.z)(df))), []), (0, jI.e)("appManagerUpdated|clientEscMenuOptions", df);
      const sf = If.pixelSmoothing && (nf || ef) ? (0, zf.jsx)(Kb, {
        on: !nf
      }) : null;
      return (0, zf.jsx)(Yf.k, {
        name: tf("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ff = If.pixelScale) && void 0 !== ff ? ff : 1,
        onChange: ff => {
          const tf = ff !== Af.c.get("clientEscMenuOptions").pixelScale || (0, Ob.q)();
          tf && (0, Tb.g)("pixelScale"), Af.c.setClientEscMenuOptions({
            pixelScale: ff
          }), tf && (0, Ob.e)()
        },
        circleInfoText: tf("settingsMenu:pixelScaleInfo"),
        note: ef ? tf("settingsMenu:pixelScaleLowered") : void 0,
        format: ff => `${ff}x`,
        labelAction: sf
      })
    }

    function Kb(ff) {
      let {
        on: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)();
      return (0, zf.jsx)(sf.db, {
        ariaLabel: If("settingsMenu:pixelScaleAutoLabel"),
        active: tf,
        pressed: tf,
        onClick: () => {
          tf ? (0, Tb.g)("pixelScale") : ((0, Tb.b)("pixelScale"), Af.c.setClientEscMenuOptions({
            pixelScale: (0, Of.getDeviceDefaultPixelScale)()
          })), (0, Ob.e)()
        },
        children: If("settingsMenu:pixelScaleAuto")
      })
    }
    var lb = If(37300),
      Bb = If(37307),
      Qb = If(37314);

    function Yb(ff) {
      var tf, ef, Lf;
      let {
        minChunkAddDist: Ef,
        getValue: df,
        onChange: sf,
        setApplySettingsCallback: Df
      } = ff;
      const {
        t: uf
      } = (0, af.B)(), {
        clientEscMenuOptions: Xf
      } = (0, Af.m)(["clientEscMenuOptions", "showDistantNametags"]), of = (0, bf.useRef)(Xf.antiAliasing), Cf = (0, bf.useRef)(Xf.useWebGpu), [wf, Uf] = (0, bf.useState)(null), [Jf, Tf] = (0, bf.useState)(!1), [kf, Kf] = (0, bf.useState)((() => (0, eb.g)(Of.featureFlags.settings.canUseShaderPacks))), [lf] = (0, bf.useState)((() => Af.c.isWebGpuDefaultOff())), [Bf] = (0, bf.useState)(tb.l), [Qf] = (0, bf.useState)(Ib.g), [Vf] = (0, bf.useState)((() => !0 === ZI.l.getItem(EI.vc)));
      (0, bf.useEffect)((() => {
        let ff = !1;
        return (0, Of.hasUsableWebGpuAdapter)().then((async tf => {
          const If = !tf && await (0, Qb.f)();
          ff || (Uf(tf || If), Tf(If))
        })), (0, eb.n)(Of.featureFlags.settings.canUseShaderPacks) && (0, bb.e)().then((async tf => {
          const bf = null !== tf && await async function(ff) {
            const [{
              isShaderPackActive: tf
            }, {
              loadPageShaderPackCompiler: bf
            }] = await Promise.all([If.e(176).then((() => If(8794))), Promise.all([If.e(104), If.e(171)]).then((() => If(8747)))]);
            return tf(ff, await bf())
          }(tf);
          ff || Kf(bf)
        })), () => {
          ff = !0
        }
      }), []);
      const jf = (!(kf && !Vf) || !Jf) && wf,
        Rf = function(ff, tf, If, bf, ef, Lf) {
          return Lf ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, sb.e)(If, bf) && !0 === tf ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== tf ? "settingsMenu:newWebGpu" : ef ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ff && !1 !== tf,
            disabled: !0 !== tf
          }
        }(Xf.useWebGpu, jf, kf, lf, Bf, Qf),
        Pf = (0, rf.j)("lightingOverride"),
        yf = !(0, Lb.D)(Pf);
      let mf = "settingsMenu:enableLighting";
      yf && (mf = Pf ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const hf = ff => {
          var tf, If;
          const bf = null !== (tf = ff.antiAliasing) && void 0 !== tf ? tf : Xf.antiAliasing,
            ef = null !== (If = ff.useWebGpu) && void 0 !== If ? If : Xf.useWebGpu,
            Lf = bf !== of.current || ef !== Cf.current;
          Df(Lf ? () => Yf.m : null)
        },
        vf = (0, rf.j)("fogChunkDistanceOverride"),
        Nf = (0, rf.j)("fogBlockDistanceOverride"),
        Gf = !(0, Lb.D)(vf) || !(0, Lb.D)(Nf),
        Zf = Gf ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [xf, Mf] = (0, HI.c)(Ef),
        [Wf, qf] = (0, Bb.d)(Ef),
        gf = uf("settingsMenu:chunkLoadDistanceDeviceLimit"),
        pf = Math.min(null !== (tf = df("chunkHorizAddDist")) && void 0 !== tf ? tf : Ef[0], Wf),
        [Ff] = (0, bf.useState)((() => Ub("chunkHorizAddDist"))),
        [Hf] = (0, bf.useState)((() => Ub("chunkVertAddDist"))),
        ft = !Gf && function(ff, tf) {
          return !0 === ff.showFog && ff.fogChunkDistance > tf
        }(Xf, pf);
      return (0, zf.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, zf.jsx)(Yf.k, {
          name: uf("settingsMenu:horizontalChunkLoadDistance"),
          min: Ef[0],
          max: xf,
          selectableMax: Wf,
          cappedNote: gf,
          cappedNoteOnPush: !0,
          formatLabel: Jb(Wf, Ff, Ef),
          step: 1,
          initValue: pf,
          onChange: ff => {
            !0 === df("showFog") && ff < df("fogChunkDistance") && sf("fogChunkDistance", ff), sf("chunkHorizAddDist", ff, Ff.toSave(ff, Wf, Ef)), nb.f.Os("updatedChunkLoadDist")
          },
          circleInfoText: uf("settingsMenu:chunkLoadDistanceInfo")
        }), (0, zf.jsx)(Yf.k, {
          name: uf("settingsMenu:verticalChunkLoadDistance"),
          min: Ef[1],
          max: Mf,
          selectableMax: qf,
          cappedNote: gf,
          cappedNoteOnPush: !0,
          formatLabel: Jb(qf, Hf, Ef),
          step: 1,
          initValue: Math.min(null !== (ef = df("chunkVertAddDist")) && void 0 !== ef ? ef : Ef[1], qf),
          onChange: ff => {
            sf("chunkVertAddDist", ff, Hf.toSave(ff, qf, Ef)), nb.f.Os("updatedChunkLoadDist")
          },
          circleInfoText: uf("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, zf.jsx)(Yf.e, {
          label: uf("settingsMenu:chunkFadeIn"),
          checked: Xf.chunkFadeIn,
          onClick: ff => {
            Af.c.setClientEscMenuOptions({
              chunkFadeIn: ff
            })
          },
          circleInfoText: uf("settingsMenu:chunkFadeInInfo")
        }), Sf.devTools.supports("chunkBorders") && (0, zf.jsx)(Yf.e, {
          label: uf("settingsMenu:showChunkBorders"),
          checked: Xf.showChunkBorders,
          onClick: ff => {
            Af.c.setClientEscMenuOptions({
              showChunkBorders: ff
            })
          },
          circleInfoText: uf("settingsMenu:showChunkBordersInfo")
        }), (0, zf.jsx)(Yf.e, {
          label: uf(mf),
          checked: Xf.enableLighting,
          onClick: ff => {
            Af.c.setClientEscMenuOptions({
              enableLighting: ff
            })
          },
          disabled: yf
        }), (0, zf.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, zf.jsx)(Yf.e, {
            label: uf(Zf),
            checked: Xf.showFog,
            onClick: ff => {
              Af.c.setClientEscMenuOptions({
                showFog: ff
              })
            },
            disabled: Gf,
            className: nf()({
              SettingBoxWarning: ft
            })
          }), (0, zf.jsx)(Yf.k, {
            name: uf("settingsMenu:fogChunkDistance"),
            min: Ef[0],
            max: fb.d.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Lf = Xf.fogChunkDistance) && void 0 !== Lf ? Lf : Ef[0],
            onChange: ff => {
              Af.c.setClientEscMenuOptions({
                fogChunkDistance: ff
              }), nb.f.Os("fogChunkDistanceChanged", ff)
            },
            circleInfoText: uf("settingsMenu:fogChunkDistanceInfo"),
            disabled: Gf || !1 === df("showFog"),
            className: nf()({
              SettingBoxWarning: ft
            })
          }), ft && (0, zf.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: uf("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, zf.jsx)(cb, {}), (0, zf.jsx)(Yf.e, {
          label: uf("settingsMenu:disableViewBobbing"),
          checked: Xf.disableBobbing,
          onClick: ff => {
            Af.c.setClientEscMenuOptions({
              disableBobbing: ff
            })
          },
          circleInfoText: uf("settingsMenu:disableViewBobbingInfo")
        }), (0, zf.jsx)(Yf.e, {
          label: uf("settingsMenu:antiAliasing"),
          checked: Xf.antiAliasing,
          onClick: ff => {
            hf({
              antiAliasing: ff
            }), (0, Tb.g)("antiAliasing"), Af.c.setClientEscMenuOptions({
              antiAliasing: ff
            })
          },
          circleInfoText: uf("settingsMenu:antiAliasingInfo")
        }), (0, zf.jsx)(kb, {}), (0, zf.jsx)(Yf.e, {
          label: uf("settingsMenu:pixelSmoothing"),
          checked: Xf.pixelSmoothing,
          onClick: ff => {
            Af.c.setClientEscMenuOptions({
              pixelSmoothing: ff
            })
          },
          circleInfoText: uf("settingsMenu:pixelSmoothingInfo")
        }), (0, zf.jsx)(Yf.e, {
          label: uf("settingsMenu:distantNametags"),
          checked: (0, lb.b)(),
          onClick: ff => {
            Af.c.set({
              showDistantNametags: ff
            })
          },
          circleInfoText: uf("settingsMenu:distantNametagsInfo")
        }), (0, zf.jsx)(Yf.e, {
          label: uf(Rf.translationKey),
          checked: Rf.checked,
          onClick: ff => {
            hf({
              useWebGpu: ff
            }), Af.c.setClientEscMenuOptions({
              useWebGpu: ff
            })
          },
          circleInfoText: uf("settingsMenu:newWebGpuInfo"),
          disabled: Rf.disabled
        })]
      })
    }
    var Ab = If(11375),
      Sb = If(37323),
      Vb = If(11387),
      jb = If(11476),
      Rb = If(37330);
    const Pb = {
        color: 16777215,
        name: "white"
      },
      yb = {
        color: 0,
        name: "black"
      },
      mb = [Pb, {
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
      }, yb],
      hb = [yb, Pb];

    function vb(ff) {
      return `${ff} px`
    }

    function Nb(ff) {
      return `${ff}%`
    }

    function Gb(ff) {
      let {
        settings: tf,
        onChange: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)(), ef = (ff, bf) => {
        If((0, Rb.s)(tf, ff, bf))
      }, Lf = function(ff, If) {
        let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vb;
        const {
          min: Lf,
          max: nf,
          step: Ef
        } = Rb.e[ff];
        return (0, zf.jsx)(Yf.k, {
          name: If,
          min: Lf,
          max: nf,
          step: Ef,
          initValue: tf[ff],
          format: bf,
          onChange: tf => {
            ef(ff, tf)
          }
        }, ff)
      }, nf = (ff, If, Lf) => (0, zf.jsx)(jb.b, {
        label: ff,
        value: (0, Rb.m)(tf[If]),
        swatches: Lf.map((ff => {
          let {
            color: tf,
            name: If
          } = ff;
          return {
            colour: (0, Rb.m)(tf),
            label: bf(`crosshairSettings:color_${If}`)
          }
        })),
        customLabel: bf("crosshairSettings:customColor"),
        onChange: ff => {
          const tf = (0, Rb.o)(ff);
          null !== tf && ef(If, tf)
        }
      }), Ef = ["lines", "dot", "circle"].filter((ff => tf[ff])), df = (ff, If, bf) => (0, zf.jsx)(Yf.e, {
        label: If,
        checked: tf[ff],
        disabled: 1 === Ef.length && Ef[0] === ff,
        circleInfoText: bf,
        onClick: tf => {
          ef(ff, tf)
        }
      }, ff), sf = "shapes" === tf.style;
      return (0, zf.jsxs)(zf.Fragment, {
        children: [(0, zf.jsx)(Yf.i, {
          label: bf("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: bf("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: bf("crosshairSettings:styleShapes")
          }],
          value: tf.style,
          onChange: ff => {
            ef("style", ff)
          }
        }), nf(bf("crosshairSettings:color"), "color", mb), Lf("opacity", bf("crosshairSettings:opacity"), Nb), !sf && Lf("size", bf("crosshairSettings:size"), Nb), sf && (0, zf.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [df("lines", bf("crosshairSettings:lines")), tf.lines && Lf("lineLength", bf("crosshairSettings:lineLength")), tf.lines && Lf("lineThickness", bf("crosshairSettings:lineThickness")), tf.lines && Lf("gap", bf("crosshairSettings:gap")), tf.lines && df("tStyle", bf("crosshairSettings:tStyle"))]
        }), sf && (0, zf.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [df("dot", bf("crosshairSettings:dot")), tf.dot && Lf("dotSize", bf("crosshairSettings:dotSize"))]
        }), sf && (0, zf.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [df("circle", bf("crosshairSettings:circle")), tf.circle && Lf("circleRadius", bf("crosshairSettings:circleRadius")), tf.circle && Lf("circleThickness", bf("crosshairSettings:circleThickness"))]
        }), (0, zf.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Lf("outline", bf("crosshairSettings:outline"), (ff => ff > 0 ? vb(ff) : bf("crosshairSettings:off"))), tf.outline > 0 && nf(bf("crosshairSettings:outlineColor"), "outlineColor", hb)]
        }), df("growOnClick", bf("crosshairSettings:growOnClick")), sf && df("forGuns", bf("crosshairSettings:forGuns"), bf("crosshairSettings:forGunsInfo"))]
      })
    }
    var Zb = If(1460),
      xb = If(6595),
      ib = If(6707),
      Mb = If(6752),
      Wb = If(6756);
    const qb = ["sky", "grass", "stone", "sand", "snow", "night"],
      gb = "4rem";

    function pb(ff) {
      return {
        backgroundImage: `url(${ff})`,
        backgroundSize: `${gb} ${gb}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Fb(ff) {
      return {
        ...(() => {
          switch (ff) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return pb(xb);
            case "stone":
              return pb(ib);
            case "sand":
              return pb(Mb);
            case "snow":
              return pb(Wb);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Hb(ff) {
      return Object.freeze({
        ...Rb.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ff
      })
    }
    const fe = [{
        id: "default",
        settings: Rb.g
      }, {
        id: "cross",
        settings: Hb({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Hb({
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
        settings: Hb({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Hb({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Hb({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Hb({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Hb({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      te = ["growOnClick", "forGuns"];
    var Ie = If(37333);

    function be(ff) {
      let {
        label: tf,
        selected: If,
        onClick: bf,
        className: ef,
        style: Lf,
        children: Ef
      } = ff;
      return (0, zf.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": If,
        title: tf,
        "aria-label": tf,
        "data-pad-focusable": !0,
        className: nf()("CrosshairBackdropSwatch", ef, {
          Selected: If
        }),
        style: Lf,
        onClick: bf,
        children: Ef
      })
    }

    function ee(ff) {
      let {
        backdrop: tf,
        onChange: If,
        game: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)();
      return (0, zf.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": ef("crosshairSettings:background"),
        children: [bf && (0, zf.jsx)(be, {
          label: ef("crosshairSettings:bg_game"),
          selected: bf.selected,
          onClick: bf.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, zf.jsx)(Ef.b, {
            name: "cube"
          })
        }), qb.map((ff => (0, zf.jsx)(be, {
          label: ef(`crosshairSettings:bg_${ff}`),
          selected: !(null !== bf && void 0 !== bf && bf.selected) && ff === tf,
          style: Fb(ff),
          onClick: () => {
            If(ff)
          }
        }, ff)))]
      })
    }

    function Le(ff) {
      let {
        settings: tf,
        touch: If,
        backdrop: bf,
        onChange: ef
      } = ff;
      const {
        t: Lf
      } = (0, af.B)(), Ef = function(ff) {
        var tf;
        return null !== (tf = fe.find((tf => (0, Rb.q)(tf.settings, ff, te)))) && void 0 !== tf ? tf : null
      }(tf);
      return (0, zf.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Lf("crosshairSettings:presets"),
        children: fe.map((ff => {
          const af = (null === Ef || void 0 === Ef ? void 0 : Ef.id) === ff.id;
          return (0, zf.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": af,
            "data-pad-focusable": !0,
            className: nf()("CrosshairPreset", {
              Selected: af
            }),
            onClick: () => {
              ef(function(ff, tf) {
                return {
                  ...tf.settings,
                  growOnClick: ff.growOnClick,
                  forGuns: ff.forGuns
                }
              }(tf, ff))
            },
            children: [(0, zf.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Fb(bf),
              children: (0, zf.jsx)(Ie.e, {
                settings: ff.settings,
                touch: If,
                inPreview: !0
              })
            }), (0, zf.jsx)("div", {
              className: "CrosshairPresetName",
              children: Lf(`crosshairSettings:preset_${ff.id}`)
            })]
          }, ff.id)
        }))
      })
    }
    var ne = If(2052);

    function Ee(ff, tf) {
      const [If, ef] = (0, bf.useState)(!1), Lf = () => {
        ef(!1)
      }, [nf, Ef] = (0, bf.useState)(!1), af = (0, bf.useRef)({
        growOnClick: ff.growOnClick,
        forGuns: ff.forGuns
      });
      (0, bf.useEffect)((() => {
        const tf = af.current;
        af.current = {
          growOnClick: ff.growOnClick,
          forGuns: ff.forGuns
        }, (ff.growOnClick && !tf.growOnClick || ff.forGuns && !tf.forGuns) && Ef(!0)
      }), [ff.growOnClick, ff.forGuns]), (0, bf.useEffect)((() => {
        if (!nf) return;
        const ff = setTimeout((() => {
          Ef(!1)
        }), 600);
        return () => {
          clearTimeout(ff)
        }
      }), [nf]);
      const df = If || nf;
      return {
        view: {
          pressed: df,
          spread: df && ff.forGuns && !ff.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ff => {
            !ff.target.closest(tf) && (0, ne.c)(ff.currentTarget, ff.pointerId) && ef(!0)
          },
          onPointerUp: Lf,
          onPointerCancel: Lf,
          onLostPointerCapture: Lf
        }
      }
    }

    function ae(ff) {
      let {
        settings: tf,
        touch: If,
        backdrop: bf,
        className: ef,
        children: Lf,
        label: Ef
      } = ff;
      const af = Ee(tf, ".CrosshairStageControls");
      return (0, zf.jsxs)("div", {
        className: nf()("CrosshairStage", ef),
        style: Fb(bf),
        ...af.handlers,
        children: [(0, zf.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Ef,
          children: (0, zf.jsx)(Ie.e, {
            settings: tf,
            touch: If,
            inPreview: !0,
            ...af.view
          })
        }), Lf]
      })
    }
    const de = "crosshairFullScreen";

    function ce(ff) {
      let {
        settings: tf,
        touch: If,
        backdrop: Lf,
        onBackdrop: df,
        inGame: Df,
        onChange: uf,
        onClose: Xf
      } = ff;
      const {
        t: of
      } = (0, af.B)(), Cf = (0, bf.useRef)(null);
      (0, Zb.r)("popup", Cf, Xf),
      function(ff) {
        const tf = (0, bf.useRef)(ff);
        tf.current = ff, (0, bf.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [de]: !0
          }, "");
          let ff = !1;
          const If = () => {
            ff = !0, tf.current()
          };
          return window.addEventListener("popstate", If), () => {
            var tf;
            window.removeEventListener("popstate", If), !ff && null !== (tf = window.history.state) && void 0 !== tf && tf[de] && window.history.back()
          }
        }), [])
      }(Xf);
      const wf = (0, bf.useRef)(Xf);
      wf.current = Xf, (0, bf.useEffect)((() => {
        function ff(ff) {
          "Escape" === ff.key && (ff.stopPropagation(), wf.current())
        }
        return window.addEventListener("keydown", ff, !0), () => {
          window.removeEventListener("keydown", ff, !0)
        }
      }), []);
      const Uf = Ee(tf, ".CrosshairFullScreenPanel"),
        [Jf, rf] = (0, bf.useState)(!0),
        Tf = Jf && Df;
      (0, bf.useEffect)((() => {
        if (Tf) return Af.c.set({
          crosshairGameView: !0
        }), () => {
          Af.c.set({
            crosshairGameView: !1
          })
        }
      }), [Tf]);
      const [Of, kf] = (0, bf.useState)(!0);
      return (0, ef.createPortal)((0, zf.jsxs)("div", {
        ref: Cf,
        className: "CrosshairFullScreen",
        style: Tf ? void 0 : Fb(Lf),
        ...Uf.handlers,
        children: [(0, zf.jsx)(Ie.e, {
          settings: tf,
          touch: If,
          inEditor: !0,
          ...Uf.view
        }), (0, zf.jsxs)("div", {
          className: nf()("CrosshairFullScreenPanel", {
            Collapsed: !Of
          }),
          children: [(0, zf.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, zf.jsx)(ee, {
              backdrop: Lf,
              onChange: ff => {
                rf(!1), df(ff)
              },
              game: Df ? {
                selected: Tf,
                onSelect: () => {
                  rf(!0)
                }
              } : void 0
            }), (0, zf.jsx)(sf.db, {
              className: "CrosshairPanelToggle",
              ariaLabel: of(Of ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                kf(!Of)
              },
              children: (0, zf.jsx)(Ef.b, {
                name: Of ? "caret-up" : "pen"
              })
            }), (0, zf.jsx)(sf.i, {
              className: "CrosshairFullScreenDone",
              onClick: Xf,
              padDefaultFocus: !0,
              children: of("crosshairSettings:done")
            })]
          }), Of && (0, zf.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, zf.jsx)(Le, {
              settings: tf,
              touch: If,
              backdrop: Lf,
              onChange: uf
            }), (0, zf.jsx)(Gb, {
              settings: tf,
              onChange: uf
            })]
          })]
        })]
      }), document.body)
    }
    var se = If(4901),
      De = If(37343);

    function ze(ff) {
      let {
        settings: tf,
        onChange: If
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = (0, De.i)(tf), [df, Df] = (0, se.g)(), [uf, Xf] = (0, bf.useState)(!1), of = (0, bf.useRef)(null), [Cf, wf] = (0, se.g)(), [Uf, Jf] = (0, bf.useState)(!1);
      return (0, zf.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, zf.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, zf.jsxs)(sf.db, {
            className: nf()("CrosshairCopy", {
              ActiveSecondaryButton: df
            }),
            onClick: () => {
              (0, se.e)(Lf, {
                useShareSheet: !1,
                onOutcome: ff => {
                  Xf("failed" === ff), "copied" === ff && Df()
                }
              })
            },
            children: [(0, zf.jsx)(Ef.b, {
              name: df ? "check" : "copy"
            }), " ", ef(df ? "general:copied" : "crosshairSettings:copy")]
          }), (0, zf.jsx)(Bf.d, {
            className: "CrosshairPaste",
            domRef: of,
            ariaLabel: ef("crosshairSettings:paste"),
            placeholderText: ef("crosshairSettings:paste"),
            onValueChange: ff => {
              const tf = (0, De.f)(ff);
              Jf(!tf && ff.trim().length >= De.b), tf && (If(tf), of.current.value = "", wf())
            }
          })]
        }), uf && (0, zf.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Lf,
          "aria-label": ef("crosshairSettings:copy"),
          onFocus: ff => {
            ff.currentTarget.select()
          }
        }), (0, zf.jsxs)("div", {
          "aria-live": "polite",
          children: [Uf && (0, zf.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: ef("crosshairSettings:pasteInvalid")
          }), Cf && !Uf && (0, zf.jsx)("div", {
            className: "CrosshairShareNote",
            children: ef("crosshairSettings:applied")
          })]
        })]
      })
    }
    var ue = If(37346);
    let Xe = "sky";

    function oe(ff) {
      let {
        showing: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), {
        isTouchScreen: ef,
        gameState: Lf,
        clientEscMenuOptions: nf
      } = (0, Af.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), df = (0, ue.l)(), [Df, uf] = (0, bf.useState)(Xe), Xf = ff => {
        Xe = ff, uf(ff)
      }, [of, Cf] = (0, bf.useState)(!1);
      return (0, bf.useEffect)((() => {
        tf || Cf(!1)
      }), [tf]), (0, zf.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, zf.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, zf.jsx)(ae, {
            className: "CrosshairPreviewStage",
            settings: df,
            touch: ef,
            backdrop: Df,
            label: If("crosshairSettings:preview"),
            children: (0, zf.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, zf.jsx)(ee, {
                backdrop: Df,
                onChange: Xf
              }), (0, zf.jsxs)(sf.db, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Cf(!0)
                },
                children: [(0, zf.jsx)(Ef.b, {
                  name: "expand"
                }), " ", If("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, zf.jsx)("div", {
          className: "SettingBox",
          children: (0, zf.jsx)(Le, {
            settings: df,
            touch: ef,
            backdrop: Df,
            onChange: ue.e
          })
        }), (0, zf.jsx)(ze, {
          settings: df,
          onChange: ue.e
        }), ef && (0, zf.jsx)(Vb.c, {
          note: (0, Sb.h)(ef, nf.touchActionButtons) ? If("crosshairSettings:touchNote") : void 0
        }), (0, zf.jsx)(Gb, {
          settings: df,
          onChange: ue.e
        }), of && (0, zf.jsx)(ce, {
          settings: df,
          touch: ef,
          backdrop: Df,
          onBackdrop: Xf,
          inGame: "inGame" === Lf,
          onChange: ue.e,
          onClose: () => {
            Cf(!1)
          }
        })]
      })
    }
    var Ce = If(11382),
      we = If(1716),
      Ue = If(7167),
      Je = If(37348),
      re = If(5946),
      Te = If(2375),
      Oe = If(37352),
      ke = If(11505),
      Ke = If(1081);
    const le = (0, bf.memo)((function() {
      const {
        clientEscMenuOptions: ff
      } = (0, Af.m)(["clientEscMenuOptions"]), {
        recording: tf,
        clipping: If,
        hasClipBuffer: ef
      } = (0, KI.i)("replayRecorder"), Lf = (0, KI.g)("connectedGame", (ff => ff.replay)), Ef = (0, re.o)(), af = !1 === (0, rf.j)("canRecordReplays"), df = !(0, Oe.h)();
      (0, bf.useEffect)((() => {
        kf.gameBridge.send("setRecorderPrefs", {
          clipping: ff.enableClipping,
          clipSeconds: ff.clipDurationSeconds
        })
      }), [ff.enableClipping, ff.clipDurationSeconds]);
      const Df = Ef || Lf,
        uf = !Df && !af && !df,
        Xf = tf || uf,
        of = uf,
        Cf = of && If && !tf;

      function wf() {
        Xf && kf.gameBridge.send("toggleRecording", null)
      }
      return (0, zf.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, zf.jsxs)("div", {
          className: "SettingBox",
          children: [(0, zf.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: tf ? (0, zf.jsxs)(zf.Fragment, {
              children: [(0, zf.jsxs)(sf.V, {
                className: "ReplayViewerCategoryButton",
                onClick: wf,
                disabled: !Xf,
                children: [(0, zf.jsx)("span", {
                  children: "Stop Recording"
                }), (0, zf.jsx)(Te.b, {
                  noaAction: "recordGame"
                })]
              }), (0, zf.jsx)(Je.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, zf.jsxs)(sf.i, {
              className: "ReplayViewerCategoryButton",
              onClick: wf,
              disabled: !Xf,
              children: [(0, zf.jsx)("span", {
                children: "Start Recording"
              }), (0, zf.jsx)(Te.b, {
                noaAction: "recordGame"
              })]
            })
          }), df && (0, zf.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: ke.c.appCantSave.text
          }), af && !df && (0, zf.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Df && !tf && !df && (0, zf.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, zf.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, zf.jsx)(Yf.e, {
            label: "Enable clipping",
            checked: ff.enableClipping,
            disabled: !of,
            onClick: function(ff) {
              of && Af.c.setClientEscMenuOptions({
                enableClipping: ff
              })
            },
            className: nf()({
              SettingBoxDisabled: !of
            })
          }), (0, zf.jsx)(Yf.k, {
            name: "Clip duration (seconds)",
            min: Ke.l,
            max: Ke.i,
            step: Ke.c,
            initValue: ff.clipDurationSeconds,
            onChange: function(ff) {
              Af.c.setClientEscMenuOptions({
                clipDurationSeconds: ff
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !of || !ff.enableClipping
          })]
        }), (0, zf.jsxs)("div", {
          className: "SettingBox",
          children: [(0, zf.jsxs)(sf.i, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Cf && kf.gameBridge.send("saveClip", null)
            },
            disabled: !Cf,
            children: [(0, zf.jsx)("span", {
              children: "Record clip"
            }), (0, zf.jsx)(Te.b, {
              noaAction: "recordClip"
            })]
          }), ff.enableClipping && !ef && of && !tf && (0, zf.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), tf && (0, zf.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, zf.jsxs)("div", {
          className: "SettingBox",
          children: [(0, zf.jsxs)(sf.i, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, re.l)(!0), Af.c.set({
                openEverythingMenuName: null
              })
            },
            disabled: Ef,
            children: [(0, zf.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, zf.jsx)(Te.b, {
              noaAction: "replayViewerOpen"
            })]
          }), Ef && (0, zf.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, zf.jsxs)("div", {
          className: "SettingBox",
          children: [(0, zf.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, zf.jsx)("iframe", {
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
    var Be = If(4625);

    function Qe() {
      return Promise.all([If.e(104), If.e(171), If.e(169), If.e(165)]).then((() => If(42426))).then((ff => ({
        default: ff.ShaderPackCategory
      })), (ff => (console.error("Failed to load the shader pack settings", ff), {
        default: Ye
      })))
    }

    function Ye() {
      const {
        t: ff
      } = (0, af.B)();
      return (0, zf.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ff("shaderPack:tabLoadFailed")
      })
    }
    var Ae = If(1708),
      Se = If(861);
    const Ve = /party\s*voice/i;
    let je = !1;

    function Re(ff) {
      return Object.keys(ff).some((ff => ff.startsWith("__reactFiber$")))
    }
    const Pe = ".MenuSideBarBody, .MenuSideBarSection";

    function ye(ff) {
      var tf;
      return (null !== (tf = ff.textContent) && void 0 !== tf ? tf : "").replace(/\s+/g, " ").trim()
    }

    function me(ff) {
      for (const tf of function(ff) {
          const tf = new Set;
          for (const If of ff.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) tf.add(If);
          for (const If of [ff, ...ff.querySelectorAll(Pe)])
            for (const ff of If.children) tf.add(ff);
          return [...tf]
        }(ff))
        if (!Re(tf) || !tf.matches(Pe) && Ve.test(ye(tf))) return tf;
      return null
    }

    function he(ff) {
      return ff.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const ve = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Ne(ff) {
      const tf = document.createTreeWalker(ff, NodeFilter.SHOW_TEXT, {
        acceptNode: ff => {
          var tf, If;
          return ve.has(null !== (tf = null === (If = ff.parentElement) || void 0 === If ? void 0 : If.tagName.toUpperCase()) && void 0 !== tf ? tf : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Lf = tf.nextNode(); null !== Lf; Lf = tf.nextNode()) {
        var If;
        const ff = (null !== (If = Lf.textContent) && void 0 !== If ? If : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ff) {
          var bf, ef;
          return (null !== (bf = null === (ef = ff.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === ef ? void 0 : ef[0]) && void 0 !== bf ? bf : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Ge(ff, tf) {
      const If = he(tf).slice(0, 40) || "blank";
      return `${(he(ff.toLowerCase())||"none").slice(0,Math.max(23,Se.Z-1-If.length))}:${If}`.slice(0, Se.Z)
    }

    function Ze(ff, tf) {
      const If = 10 ** tf;
      return Math.round(ff * If) / If
    }

    function xe(ff, tf) {
      return `${Ze(ff,1)}x${Ze(tf,1)}`
    }

    function ie(ff, tf, If, bf) {
      return `${xe(ff,tf)}+${Ze(If,1)}+${Ze(bf,1)}`
    }

    function Me() {
      var ff, tf;
      const If = [`inner ${xe(window.innerWidth,window.innerHeight)}`, `screen ${xe(window.screen.width,window.screen.height)}`],
        bf = window.visualViewport;
      bf && If.push(`visual ${ie(bf.width,bf.height,bf.offsetLeft,bf.offsetTop)}@${Ze(bf.scale,2)}`), If.push(`dpr ${Ze(window.devicePixelRatio,2)}`, "fullscreen " + ((0, kI.n)() ? "yes" : "no"));
      const ef = null === (ff = window.screen.orientation) || void 0 === ff ? void 0 : ff.type;
      ef && If.push(`orientation ${ef}`);
      const Lf = null !== (tf = document.getElementById("wasm-game-canvas")) && void 0 !== tf ? tf : document.getElementById("noa-canvas");
      if (Lf) {
        const ff = Lf.getBoundingClientRect(),
          tf = "hidden" === getComputedStyle(Lf).visibility ? " hidden" : "";
        If.push(`canvas ${ie(ff.width,ff.height,ff.left,ff.top)}${tf}`)
      } else If.push("canvas none");
      return If.join(" ")
    }
    let We = null;
    const qe = ["bug", "feedback"],
      ge = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      pe = ["idea", "balance", "like", "dislike", "other"],
      Fe = {
        bug: ge,
        feedback: pe
      },
      He = ["minor", "moderate", "urgent"];
    const fL = ["image/png", "image/jpeg", "image/webp"],
      tL = [...fL, "video/mp4", "video/webm"];
    const IL = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      bL = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var eL = If(37358),
      LL = If(1404);
    const nL = 1024 * Number.parseInt("32KB", 10),
      EL = ["recentErrors", "deviceLines"];

    function aL(ff) {
      var tf;
      return (new TextEncoder).encode(null !== (tf = JSON.stringify(ff)) && void 0 !== tf ? tf : "").length
    }

    function dL(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ff, tf;
          const If = null !== (ff = null === (tf = Pf.userContextManager.peekCurrentUserContext()) || void 0 === tf ? void 0 : tf.getMetricsCookies()) && void 0 !== ff ? ff : null;
          return nL - (null === If ? 4096 : aL(If) + 512)
        }(),
        If = ff;
      for (const bf of EL) {
        if (aL(If) <= tf) break;
        const ff = {
          ...If.context
        };
        delete ff[bf], If = {
          ...If,
          context: ff
        }
      }
      return If
    }
    var cL = If(736),
      sL = If(429),
      DL = If(1805),
      zL = If(2078),
      uL = If(5371),
      XL = If(2256),
      oL = If(1628),
      CL = If(1204);
    async function wL(ff, tf) {
      let If;
      const bf = new Promise((ff => {
        If = setTimeout((() => {
          ff(!1)
        }), tf)
      }));
      try {
        return await Promise.race([ff.then((() => !0)), bf])
      } finally {
        clearTimeout(If)
      }
    }
    var UL = If(1198),
      JL = If(1632),
      rL = If(2222);
    async function TL(ff) {
      const tf = IL,
        bf = (0, CL.f)(),
        ef = {
          build: "" === bf ? String(cL.e) : `${cL.e}+${bf}`,
          client: XL.n.client,
          site: Rf.siteUsed,
          userAgent: navigator.userAgent.slice(0, tf.userAgentLength),
          language: St.f.get().getCurrentLanguageCode()
        },
        Lf = (0, UL.peekVisitSessionId)();
      null !== Lf && (ef.visitSessionId = Lf);
      const nf = (0, DL.d)().route.slice(0, tf.routeLength);
      "" !== nf && (ef.route = nf), ef.viewport = function() {
        var ff;
        return null !== (ff = We) && void 0 !== ff ? ff : Me()
      }().slice(0, tf.stringLength);
      const Ef = (0, uL.g)();
      null !== Ef && (ef.replayRecordingId = Ef);
      const af = zL.appBridge.appHello;
      if (af) {
        ef.app = {
          platform: af.platform
        };
        const ff = [af.appVersion, "" === af.build ? "" : `(${af.build})`].filter(Boolean).join(" ");
        "" !== ff && (ef.app.version = ff.slice(0, tf.stringLength))
      }
      const df = (0, JL.i)();
      null !== df.renderBackend && (ef.renderBackend = df.renderBackend.slice(0, tf.stringLength));
      const sf = (0, oL.c)();
      if (null !== sf.gameNameWithVariation) {
        ef.game = sf.gameNameWithVariation, null !== sf.lobbyName && (ef.lobby = (0, sL.w)(sf.lobbyName) ? String(sf.lobbyName) : "private");
        const ff = function(ff) {
          if (null !== ff) try {
            return new URL(ff).host || void 0
          } catch {
            return
          }
        }(sf.websocketUrl);
        void 0 !== ff && (ef.serverId = ff.slice(0, tf.stringLength)), null !== df.fps && (ef.fps = Math.round(10 * df.fps) / 10), null !== df.pingMs && (ef.pingMs = Math.round(df.pingMs))
      } else void 0 !== ff && "" !== ff && (ef.game = ff.slice(0, tf.stringLength));
      const Df = function() {
        const ff = IL.recentErrorFieldLength;
        return (0, rL.n)().slice(-IL.recentErrors).map((tf => {
          let {
            atMs: If,
            kind: bf,
            code: ef,
            message: Lf,
            fingerprint: nf
          } = tf;
          const Ef = {
            atMs: Math.round(If),
            kind: bf.slice(0, ff),
            code: ef.slice(0, ff),
            message: Lf
          };
          return null !== nf && (Ef.fingerprint = nf), Ef
        }))
      }();
      Df.length > 0 && (ef.recentErrors = Df);
      const zf = await async function() {
        let ff;
        return await wL((async () => {
          const tf = await If.e(39).then((() => If(37085)));
          await wL(tf.clientHintsRead, 300), ff = tf.debugDeviceLines().slice(0, IL.deviceLines).map((ff => ff.slice(0, IL.deviceLineLength)))
        })().catch((ff => {
          console.warn("The player report's device lines didn't load", ff)
        })), 1500), ff
      }();
      return void 0 !== zf && (ef.deviceLines = zf), ef
    }
    let OL = null,
      kL = !1,
      KL = null,
      lL = 0;
    const BL = new Set;

    function QL() {
      return !0 === OL && !kL
    }

    function YL() {
      for (const tf of [...BL]) try {
        tf()
      } catch (ff) {
        console.warn("A player report listener threw", ff)
      }
    }

    function AL() {
      return null !== KL || null !== OL || performance.now() < lL || (KL = (0, Dt.j)(st.x).catch((ff => (console.warn("The player reports flag couldn't be read", ff), null))).then((ff => {
        if (KL = null, null === ff) return void(lL = performance.now() + 6e4);
        const tf = QL();
        OL = ff, QL() !== tf && YL()
      }))), QL()
    }

    function SL(ff) {
      const {
        maxAttachments: tf,
        contentTypes: If
      } = function(ff) {
        return ff ? {
          maxAttachments: 2,
          contentTypes: fL
        } : {
          maxAttachments: 5,
          contentTypes: tL
        }
      }(ff);
      return {
        maxFiles: tf,
        contentTypes: If,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function VL() {
      return SL(function() {
        var ff;
        const tf = null === (ff = Pf.userContextManager.peekCurrentUserContext()) || void 0 === ff ? void 0 : ff.signedInAccountId();
        return void 0 === tf || null === tf
      }())
    }

    function jL(ff, tf) {
      let {
        kind: If,
        category: bf,
        severity: ef,
        text: Lf,
        files: nf
      } = ff;
      if (!(If in Fe)) return "invalid";
      if (!Fe[If].includes(bf)) return "badCategory";
      if (! function(ff, tf) {
          return void 0 === tf || null === tf ? "bug" !== ff : He.includes(tf)
        }(If, ef)) return "badSeverity";
      if (Lf.length < tf.minTextLength) return "textTooShort";
      if (Lf.length > tf.maxTextLength) return "textTooLong";
      if (nf.length > tf.maxFiles) return "tooManyAttachments";
      for (const Ef of nf) {
        if (!tf.contentTypes.includes(Ef.type)) return "attachmentTypeNotAllowed";
        if (Ef.size < 1) return "invalid";
        if (Ef.size > tf.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function RL(ff, tf) {
      const If = new Set,
        bf = new Set;
      return await Promise.all(ff.map((async ff => {
        const ef = tf[ff.index];
        void 0 === ef || bf.has(ff.index) || (bf.add(ff.index), await async function(ff, tf) {
          try {
            const If = await fetch(ff.uploadUrl, {
                method: "PUT",
                headers: ff.headers,
                body: tf,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, LL.t)(eL.s + (0, eL.t)(tf.size))
              }),
              bf = If.ok || 412 === If.status;
            return bf || console.warn(`A player report attachment's upload was answered ${If.status}`), bf
          } catch (If) {
            return console.warn("A player report attachment didn't upload", If instanceof Error ? If.name : ""), !1
          }
        }(ff, ef) && If.add(ff.index))
      }))), tf.flatMap(((ff, tf) => If.has(tf) ? [] : [tf]))
    }

    function PL(ff) {
      if (!(ff instanceof tt.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ff.httpCode) {
        const tf = ff.responseBody,
          If = function(ff) {
            return "string" === typeof ff && bL.includes(ff)
          }(null === tf || void 0 === tf ? void 0 : tf.reason) ? tf.reason : "invalid";
        return "disabled" === If ? (function() {
          const ff = QL();
          kL = !0, ff && YL()
        }(), {
          ok: !1,
          reason: If
        }) : "rateLimited" === If ? {
          ok: !1,
          reason: If
        } : {
          ok: !1,
          reason: "refused",
          refusal: If
        }
      }
      return 429 === ff.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === ff.httpCode || 400 === ff.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function yL(ff) {
      return (0, Pf.postJsonWithMetricsCookiesAndJsonResponse)(`${LI.clientSideServerUrls.indexUrl}/index/player-report/submit`, ff, {
        retries: 0
      })
    }
    async function mL(ff) {
      try {
        if (!1 === OL || kL) return {
          ok: !1,
          reason: "disabled"
        };
        const If = {
            ...ff,
            text: ff.text.trim(),
            files: [...ff.files]
          },
          bf = jL(If, VL());
        if (null !== bf) return {
          ok: !1,
          reason: "refused",
          refusal: bf
        };
        const ef = If.files.map((ff => ({
            contentType: ff.type,
            byteLength: ff.size
          }))),
          Lf = await TL(If.game).catch((ff => (console.warn("A player report's context couldn't be read", ff), {}))),
          nf = {
            kind: If.kind,
            category: If.category,
            text: If.text,
            attachments: ef,
            context: Lf
          };
        let Ef;
        void 0 !== If.severity && (nf.severity = If.severity);
        try {
          Ef = await async function(ff) {
            const tf = dL(ff);
            try {
              return await yL(tf)
            } catch (If) {
              const bf = dL(ff, 0);
              if (!(If instanceof tt.d) || 413 !== If.httpCode || JSON.stringify(bf) === JSON.stringify(tf)) throw If;
              return await yL(bf)
            }
          }(nf)
        } catch (tf) {
          return PL(tf)
        }
        const af = !0 === Ef.attachmentsRefused,
          df = af ? [] : await RL(Array.isArray(Ef.uploads) ? Ef.uploads : [], If.files);
        return {
          ok: !0,
          reportId: String(Ef.reportId),
          attachmentsFailed: df.length,
          attachmentsRefused: af
        }
      } catch (If) {
        return console.warn("A player report couldn't be sent", If instanceof Error ? If.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var hL = If(4573);
    const vL = {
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
    let NL = vL,
      GL = null,
      ZL = 0;

    function xL() {
      var ff;
      const tf = Pf.userContextManager.peekCurrentUserContextOwner();
      return null === tf ? null : null !== (ff = tf.signedInAccountId()) && void 0 !== ff ? ff : "guest"
    }

    function iL(ff, tf) {
      return ff.kind === tf.kind && ff.categories.bug === tf.categories.bug && ff.categories.feedback === tf.categories.feedback && ff.severities.bug === tf.severities.bug && ff.severities.feedback === tf.severities.feedback && ff.text === tf.text && ff.game === tf.game
    }

    function ML() {
      const ff = xL();
      return null !== ff && null !== GL && ff !== GL && qL(), {
        opened: NL,
        owner: null !== ff && void 0 !== ff ? ff : GL,
        confirmedSends: ZL
      }
    }

    function WL(ff, tf) {
      NL = function(ff) {
        let {
          categories: tf,
          text: If,
          game: bf
        } = ff;
        return null === tf.bug && null === tf.feedback && "" === If && "" === bf
      }(ff) ? vL : ff, GL = null !== tf && void 0 !== tf ? tf : xL()
    }

    function qL() {
      NL = vL, GL = null
    }
    const gL = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      pL = {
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
      FL = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      HL = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      fn = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      tn = 1048576;

    function In(ff) {
      return ff.contentTypes.some((ff => ff.startsWith("video/")))
    }

    function bn(ff) {
      return {
        min: String(ff.minTextLength),
        max: String(ff.maxFiles),
        size: String(Math.floor(ff.maxFileBytes / tn))
      }
    }
    const en = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function Ln(ff, tf) {
      return "attachmentTypeNotAllowed" !== ff || In(tf) ? en[ff] : "feedback:fileTypeImages"
    }
    var nn = If(5427);
    const En = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function an(ff) {
      var tf;
      const If = null === (tf = /\.([a-z0-9]+)$/i.exec(ff.name)) || void 0 === tf ? void 0 : tf[1].toLowerCase(),
        bf = "" === ff.type && void 0 !== If ? En[If] : void 0;
      return void 0 === bf ? ff : new File([ff], ff.name, {
        type: bf,
        lastModified: ff.lastModified
      })
    }

    function dn(ff, tf) {
      return ff.contentTypes.some((ff => ff === tf))
    }

    function cn(ff) {
      let {
        files: tf,
        onChange: If,
        limits: ef,
        disabled: Lf
      } = ff;
      const {
        t: nf
      } = (0, af.B)(), df = (0, bf.useRef)(null), [Df, uf] = (0, bf.useState)(null), Xf = bn(ef);
      return (0, zf.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, zf.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, zf.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [In(ef) && nf("feedback:attachHintClips", Xf), !In(ef) && nf("feedback:attachHintImages", Xf)]
          }), (0, zf.jsx)("input", {
            ref: df,
            type: "file",
            accept: ef.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ff => {
              var bf;
              const Lf = Array.from(null !== (bf = ff.target.files) && void 0 !== bf ? bf : []);
              ff.target.value = "";
              const nf = function(ff, tf, If) {
                const bf = [...ff];
                let ef = null;
                for (const Lf of tf.map(an)) {
                  let ff = null;
                  dn(If, Lf.type) ? 0 === Lf.size ? ff = "invalid" : Lf.size > If.maxFileBytes ? ff = "attachmentTooLarge" : bf.length >= If.maxFiles && (ff = "tooManyAttachments") : ff = "attachmentTypeNotAllowed", null === ff ? bf.push(Lf) : ef ??= ff
                }
                return {
                  files: bf,
                  refusal: ef
                }
              }(tf, Lf, ef);
              uf(nf.refusal), If(nf.files)
            }
          }), (0, zf.jsx)(sf.i, {
            className: "PlayerFeedbackAttachButton",
            disabled: Lf || tf.length >= ef.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, nn.e)(df.current)
            },
            children: nf("feedback:attach")
          })]
        }), tf.length > 0 && (0, zf.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: tf.map(((ff, bf) => {
            return (0, zf.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, zf.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ff.name
              }), (0, zf.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (ef = ff.size, ef >= tn ? `${(ef/tn).toFixed(1)} MB` : `${Math.max(1,Math.round(ef/1024))} KB`)
              }), (0, zf.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": nf("feedback:removeFile", {
                  name: ff.name
                }),
                onClick: () => {
                  uf(null), If(tf.filter(((ff, tf) => tf !== bf)))
                },
                children: (0, zf.jsx)(Ef.b, {
                  name: "xmark"
                })
              })]
            }, `${bf}:${ff.name}`);
            var ef
          }))
        }), null !== Df && (0, zf.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: nf(Ln(Df, ef), Xf)
        })]
      })
    }

    function sn(ff, tf) {
      return ff.attachmentsRefused && tf > 0 ? "feedback:sentWithoutAttachments" : ff.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function Dn(ff) {
      let {
        shown: tf,
        onSent: If
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), {
        gameState: Lf
      } = (0, Af.m)(["gameState"]), nf = VL(), [Ef] = (0, bf.useState)(ML), {
        opened: df
      } = Ef, [Df, uf] = (0, bf.useState)(df.kind), [Xf, of] = (0, bf.useState)(df.categories), [Cf, wf] = (0, bf.useState)(df.severities), [Uf, Jf] = (0, bf.useState)(df.text), [rf, Tf] = (0, bf.useState)(df.game), [kf, Kf] = (0, bf.useState)([]), [lf, Qf] = (0, bf.useState)(!1), [Yf, Sf] = (0, bf.useState)(null), [Vf, jf] = (0, bf.useState)(0), Rf = (0, bf.useRef)(!0), Pf = (0, bf.useRef)(tf);
      Pf.current = tf;
      const yf = (0, bf.useRef)(!1),
        mf = (0, bf.useRef)(df);
      mf.current = {
        kind: Df,
        categories: Xf,
        severities: Cf,
        text: Uf,
        game: rf
      }, (0, bf.useEffect)((() => () => {
        Rf.current = !1, yf.current || function(ff, tf) {
          tf.confirmedSends !== ZL && iL(ff, tf.opened) || WL(ff, tf.owner)
        }(mf.current, Ef)
      }), [Ef]);
      const hf = "bug" === Df,
        vf = Xf[Df],
        Nf = Cf[Df],
        Gf = Uf.trim(),
        Zf = Gf.length >= nf.minTextLength,
        xf = null !== vf && Zf && !lf,
        Mf = "inGame" !== Lf,
        Wf = !(0, Of.isMobileApp)(),
        qf = bn(nf),
        gf = async () => {
          if (null === vf || !xf) return;
          Qf(!0), Sf(null);
          const ff = rf.trim(),
            tf = {
              kind: Df,
              category: vf,
              ...null === Nf ? {} : {
                severity: Nf
              },
              text: Gf,
              files: kf,
              ...Mf && "" !== ff ? {
                game: ff
              } : {}
            },
            bf = mf.current;
          let ef;
          yf.current = !0, WL(bf, Ef.owner);
          try {
            ef = await mL(tf)
          } catch (af) {
            console.warn("The feedback form's report threw", af), ef = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === ef.ok) return ZL++, iL(NL, bf) && qL(), GI.j.showMessage({
            translationKey: sn(ef, kf.length)
          }), void If();
          if (!Rf.current || !Pf.current) {
            const ff = "disabled" === ef.reason ? "feedback:disabled" : function(ff) {
              const tf = xL();
              return iL(NL, ff) && (null === tf || null === GL || tf === GL)
            }(bf) ? "feedback:failedKept" : "feedback:failed";
            GI.j.showMessage({
              translationKey: ff
            })
          }
          if (!Rf.current) return;
          const Lf = function(ff, tf) {
            switch (ff.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return Ln(ff.refusal, tf);
              default:
                return "feedback:failed"
            }
          }(ef, nf);
          yf.current = !1, Qf(!1), Sf(Lf)
        }, pf = hf ? ge.map((ff => ({
          value: ff,
          label: ef(pL[ff])
        }))) : pe.map((ff => ({
          value: ff,
          label: ef(FL[ff])
        })));
      return (0, zf.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, zf.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: lf,
          children: (0, zf.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, zf.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, zf.jsx)(hL.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: ef("feedback:title"),
                options: qe.map((ff => ({
                  value: ff,
                  label: ef(gL[ff])
                }))),
                value: Df,
                onChange: uf
              })
            }), (0, zf.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, zf.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ef("feedback:type")
              }), (0, zf.jsx)(OI.d, {
                options: pf,
                value: null !== vf && void 0 !== vf ? vf : "",
                placeholder: ef("feedback:chooseType"),
                disabled: lf,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ff => {
                  if (hf && "social" === ff.value) return jf(Vf + 1), void
                  function(ff) {
                    "inGame" === ff ? (Af.c.set({
                      openEverythingMenuName: EI.r.LOBBY_LEADERBOARD
                    }), GI.j.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Of.featureFlags.useSocialFeatures ? (Af.c.set({
                      openEverythingMenuName: EI.r.SOCIAL
                    }), GI.j.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : GI.j.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Lf);
                  of(hf ? {
                    ...Xf,
                    bug: ff.value
                  } : {
                    ...Xf,
                    feedback: ff.value
                  })
                }
              }, `${Df}-${Vf}`)]
            }), (0, zf.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, zf.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ef("feedback:howBad")
              }), (0, zf.jsx)(hL.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: ef("feedback:howBad"),
                options: He.map((ff => ({
                  value: ff,
                  label: ef(HL[ff])
                }))),
                value: Nf,
                onChange: ff => {
                  wf({
                    ...Cf,
                    [Df]: ff
                  })
                }
              })]
            }), Mf && (0, zf.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, zf.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ef("general:game")
              }), (0, zf.jsx)(Bf.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: df.game,
                placeholderText: ef("feedback:gamePlaceholder"),
                ariaLabel: ef("feedback:gamePlaceholder"),
                onValueChange: Tf
              })]
            }), (0, zf.jsx)(Bf.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: nf.maxTextLength,
              defaultValue: df.text,
              placeholderText: ef(fn[Df]),
              ariaLabel: ef(fn[Df]),
              onValueChange: Jf
            }), (0, zf.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, zf.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Zf && ef("feedback:tooShort", qf), Zf && null === vf && ef("feedback:chooseTypeToSend")]
              }), (0, zf.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Uf.length} / ${nf.maxTextLength}`
              })]
            }), Wf && (0, zf.jsx)(cn, {
              files: kf,
              onChange: Kf,
              limits: nf,
              disabled: lf
            }), hf && (0, zf.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: ef("feedback:playerReportNote")
            })]
          })
        }), null !== Yf && (0, zf.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: ef(Yf, qf)
        }), (0, zf.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, zf.jsx)(sf.i, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              gf()
            },
            disabled: !xf,
            loading: lf,
            children: ef("feedback:send")
          })
        })]
      })
    }

    function zn(ff) {
      let {
        showing: tf
      } = ff;
      const [If, ef] = (0, bf.useState)(0);
      return (0, bf.useEffect)((() => {
        tf && function() {
          try {
            We = Me()
          } catch (ff) {
            We = null, console.warn("The player report's viewport wasn't read", ff)
          }
        }()
      }), [tf]), (0, zf.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, zf.jsx)(Dn, {
          shown: tf,
          onSent: () => {
            ef((ff => ff + 1))
          }
        }, If)
      })
    }

    function un() {
      const [ff, tf] = (0, bf.useState)(AL);
      return (0, bf.useEffect)((() => {
        const ff = () => {
          tf(AL())
        };
        return ff(), If = ff, BL.add(If), () => {
          BL.delete(If)
        };
        var If
      }), []), ff
    }
    const Xn = (0, bf.lazy)((() => If.e(315).then((() => If(42415))).then((ff => ({
        default: ff.BloxdInformation
      }))))),
      Cn = (0, bf.lazy)(Qe);

    function wn(ff) {
      return ff ? "general" : "account"
    }
    const Un = new Map,
      Jn = (0, bf.memo)((function(ff) {
        let {
          show: tf,
          setBeforeResumeCallback: If
        } = ff;
        (0, Tf.b)();
        const {
          gameState: ef,
          openSettingsCategory: Lf
        } = (0, Af.m)(["gameState", "openSettingsCategory"]), {
          userContext: nf
        } = (0, Uf.c)(), {
          t: df
        } = (0, af.B)(), Df = (0, wf.e)(), uf = un(), Xf = (0, rf.j)("minChunkAddDist"), of = "inGame" === ef, [Bf, Qf] = (0, bf.useState)(wn(of)), [Yf, Sf] = (0, bf.useState)(null), [jf, Pf] = (0, bf.useState)([]), yf = (0, bf.useRef)(function() {
          const ff = new Date,
            tf = 6 * (ff.getMonth() + ff.getDate()) % EI.A.length;
          return [...EI.A, ...EI.A].slice(tf, tf + 6)
        }()), mf = (0, bf.useRef)(null), hf = (0, bf.useRef)(null), vf = (0, jI.f)(we.i, (0, we.d)()), Nf = Object.keys(Be.b).filter((ff => {
          switch (ff) {
            case "replayViewer":
              return of;
            case "developerTools":
              return (0, Jf.f)(nf);
            case "texturePack":
              return Of.featureFlags.settings.canChangeTexturePack;
            case "yD":
              return Of.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Of.featureFlags.useSocialFeatures || null !== nf.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Rf.siteUsed;
            case "controller":
              return Of.featureFlags.useControllerSupport && (vf || "controller" === Bf);
            case "feedback":
              return uf;
            default:
              return !0
          }
        }));
        (0, jI.e)("toggleFullCoordinateOverlay", (() => {
          const ff = Cb("showCoordinates") && Cb("showChunkCoordinates") && Cb("showFPS");
          rb("showCoordinates", !ff), rb("showChunkCoordinates", !ff), rb("showFPS", !ff), Df()
        })), (0, jI.e)("updatedChunkLoadDist", (() => {
          Df()
        })), (0, bf.useEffect)((() => {
          if (Sf(null), null === Af.c.get("openSettingsCategory")) {
            const ff = (0, Ae.i)() ? Un.get(of) : void 0;
            Qf(ff && Nf.includes(ff) ? ff : wn(of))
          }
        }), [tf]), (0, bf.useEffect)((() => {
          if (tf && hf.current) return function(ff) {
            if (je) return () => {};
            let tf = null,
              If = null;
            const bf = () => {
                var ff;
                null !== If && (clearTimeout(If), If = null), null === (ff = tf) || void 0 === ff || ff.disconnect(), tf = null
              },
              ef = () => {
                const tf = me(ff);
                null !== tf && (je = !0, bf(), (0, Ht.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Ge(window.location.hostname, Ne(tf))
                }))
              };
            return If = setTimeout((() => {
              If = null, ef(), je || (tf = new MutationObserver(ef), tf.observe(ff, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), bf
          }(hf.current)
        }), [tf]), (0, bf.useEffect)((() => {
          null !== Lf && (Qf(Lf), Un.set(of, Lf), Af.c.set({
            openSettingsCategory: null
          }))
        }), [Lf, of]), (0, bf.useLayoutEffect)((() => {
          mf.current && (mf.current.scrollTop = 0)
        }), [Bf, tf]), (0, bf.useEffect)((() => {
          "updateLog" === Bf && (0, lf.b)().then(Pf)
        }), [Bf]), (0, bf.useEffect)((() => {
          if ((0, Lb.D)(Xf)) return;
          const [ff, tf] = (0, zb.g)(), [If, bf] = (0, HI.c)(Xf), ef = (0, Db.d)(Xf[0], ff, If), Lf = (0, Db.d)(Xf[1], tf, bf);
          kf.gameBridge.send("setChunkAddDistance", {
            horizontal: ef,
            vertical: Lf
          })
        }), [Xf]);
        const Gf = (0, bf.useCallback)((async () => {
          Yf && (await Yf(), Sf(null))
        }), [Yf]);

        function Zf() {
          Af.c.set({
            openEverythingMenuName: null
          })
        }
        return (0, bf.useEffect)((() => {
          If((() => Gf))
        }), [Gf, If]), (0, zf.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: tf ? {} : {
            display: "none"
          },
          children: [(0, zf.jsx)(Cf, {
            columnRef: hf,
            shown: tf,
            items: Nf.map((ff => {
              const tf = Be.b[ff].icon;
              return {
                id: ff,
                faIcon: "string" === typeof tf ? tf : void 0,
                iconElement: "string" === typeof tf ? void 0 : (0, zf.jsx)(tf, {}),
                title: df(Be.b[ff].displayName),
                redDot: !1
              }
            })),
            selectedItemId: Bf,
            onClick: ff => {
              !async function(ff) {
                await Gf(), Qf(ff), Un.set(of, ff)
              }(ff)
            }
          }), (0, zf.jsxs)("div", {
            ref: mf,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Bf && (0, zf.jsx)(JI, {
              showing: tf,
              inGame: of
            }), "general" === Bf && (0, zf.jsx)(AI, {
              inGame: of
            }), "audio" === Bf && (0, zf.jsx)(SI, {}), "notifications" === Bf && (0, zf.jsx)(FI, {}), "graphics" === Bf && (0, zf.jsx)(Yb, {
              minChunkAddDist: null !== Xf && void 0 !== Xf ? Xf : [2, 2],
              getValue: Cb,
              onChange: rb,
              setApplySettingsCallback: Sf
            }), "controls" === Bf && (0, zf.jsx)(Ab.i, {}), "crosshair" === Bf && (0, zf.jsx)(oe, {
              showing: tf
            }), "controller" === Bf && Of.featureFlags.useControllerSupport && (0, zf.jsx)(Ce.b, {}), Of.featureFlags.settings.canChangeTexturePack && "texturePack" === Bf && (0, zf.jsx)(Ue.d, {}), Of.featureFlags.settings.canUseShaderPacks && "yD" === Bf && (0, zf.jsx)(bf.Suspense, {
              fallback: null,
              children: (0, zf.jsx)(Cn, {
                setApplySettingsCallback: Sf
              })
            }), "updateLog" === Bf && (0, zf.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, zf.jsx)("div", {
                className: "UpdateLogsContainer",
                children: jf.map(((ff, tf) => (0, zf.jsx)(Kf.c, {
                  updateLog: ff,
                  index: tf,
                  close: Zf
                }, tf)))
              })
            }), "information" === Bf && (0, zf.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, zf.jsx)(bf.Suspense, {
                fallback: null,
                children: (0, zf.jsx)(Xn, {})
              })
            }), "alternativeDomains" === Bf && (0, zf.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, zf.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: df("settingsMenu:unblockedDomainsDescription")
              }), (0, zf.jsx)("div", {
                className: "AlternativeDomainsList",
                children: yf.current.map((ff => (0, zf.jsxs)(sf.i, {
                  onClick: () => {
                    window.open(`https://${ff}`)
                  },
                  children: [(0, zf.jsx)(Ef.b, {
                    name: "arrow-up-right-from-square"
                  }), " ", ff]
                }, ff)))
              })]
            }), "replayViewer" === Bf && (0, zf.jsx)(le, {}), "developerTools" === Bf && (0, zf.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, zf.jsx)(Vf, {
                setApplySettingsCallback: Sf
              })
            }), "feedback" === Bf && (0, zf.jsx)(zn, {
              showing: tf
            }), null !== Yf && (0, zf.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, zf.jsx)(sf.i, {
                className: "SettingsMenuRightFooterButton",
                onClick: Gf,
                children: df("general:apply")
              })
            })]
          })]
        })
      }));
    var rn = If(4461),
      Tn = If(3013),
      On = If(4820);
    const kn = (0, bf.lazy)((() => (0, rn.d)((ff => ff.loadCharacterCustomisationUI()), (ff => ff.CharacterCustomisationUI)))),
      Kn = "openCustomisationTab";

    function Bn(ff) {
      var tf, If, ef;
      let {
        show: Lf
      } = ff;
      const {
        userContext: nf
      } = (0, Uf.c)(), Ef = (0, wt.usePurchasesAllowed)(), af = (0, bf.useRef)(null);
      var df, sf;
      nf !== Pf.NULL_USER_CONTEXT && (null === (tf = af.current) || void 0 === tf ? void 0 : tf.whamm) !== nf.whamm && (af.current = {
        whamm: nf.whamm,
        mountKey: (null !== (df = null === (sf = af.current) || void 0 === sf ? void 0 : sf.mountKey) && void 0 !== df ? df : -1) + 1
      });
      const [Df, uf] = (0, bf.useState)("characters"), [Xf, of] = (0, bf.useState)({
        tab: "characters",
        seq: 0
      }), wf = ff => {
        of((tf => ({
          tab: ff,
          seq: tf.seq + 1
        })))
      };
      (0, jI.e)(Kn, wf);
      const Jf = null !== (0, On.h)(),
        rf = nf.getOwnedCosmeticPacks(),
        Tf = EI.Wb.filter((ff => "pet" === ff || "aura" === ff || "hands" === ff || "walk" === ff ? Jf || (0, Tn.u)(ff).some((tf => tf !== `${ff}_none` && (0, Tn.M)(ff, tf, rf))) : "cape" !== ff && "nameColour" !== ff || ((0, gf.c)(nf.getPlayerRanks()) || Ef || "cape" === ff && (0, Tn.u)(ff).some((tf => !(0, Tn.B)(ff, tf) && (0, Tn.M)(ff, tf, rf)))))).join(),
        Of = (0, bf.useMemo)((() => Tf.split(",")), [Tf]);
      if (!Lf) return null;
      const kf = Of.map((ff => ({
        id: ff,
        faIcon: EI.K[ff],
        title: EI.M[ff],
        redDot: !1
      })));
      return (0, zf.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, zf.jsx)(Cf, {
          items: kf,
          selectedItemId: Df,
          onClick: ff => {
            wf(ff)
          }
        }), (0, zf.jsx)("div", {
          className: "MenuBody",
          children: (0, zf.jsx)(bf.Suspense, {
            fallback: (0, zf.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, zf.jsx)(Qf.d, {})
            }),
            children: (0, zf.jsx)(kn, {
              sections: Of,
              jump: Xf,
              onSectionShown: uf
            }, null !== (If = null === (ef = af.current) || void 0 === ef ? void 0 : ef.mountKey) && void 0 !== If ? If : 0)
          })
        })]
      })
    }
    var Qn = If(1788),
      Yn = If(1794),
      An = If(37375),
      Sn = If(6271),
      Vn = If(5727),
      jn = If(5814),
      Rn = If(11267),
      Pn = If(37384),
      yn = If(37395),
      mn = If(2535),
      hn = If(7069);

    function vn(ff) {
      let {
        item: tf,
        size: If
      } = ff;
      const {
        image: bf,
        schematicId: ef,
        imageColour: Lf
      } = tf;
      if (ef) return (0, zf.jsx)("div", {
        className: "ShopSchematic",
        style: If && {
          width: `${If.width}rem`,
          height: `${If.height}rem`
        },
        children: (0, zf.jsx)(hn.e, {
          game: {
            schematicId: ef
          }
        })
      });
      var nf, af, df;
      if ((0, mn.g)(bf)) return If ? (0, zf.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${If.width}rem`,
          height: "0",
          minHeight: `${If.height}rem`
        },
        children: (0, zf.jsx)(mn.c, {
          itemName: bf,
          amount: null !== (nf = tf.amount) && void 0 !== nf ? nf : 0,
          amountFontSize: If.height / 4 + "rem",
          enchantmentTier: null === (af = tf.enchant) || void 0 === af ? void 0 : af.tier
        })
      }) : (0, zf.jsx)(mn.c, {
        itemName: bf,
        amount: 0,
        enchantmentTier: null === (df = tf.enchant) || void 0 === df ? void 0 : df.tier
      });
      const sf = bf.slice(-4);
      return ".jpg" === sf || ".png" === sf ? (0, zf.jsx)(Nn, {
        image: bf,
        width: null === If || void 0 === If ? void 0 : If.width
      }) : (0, zf.jsx)(Ef.b, {
        name: bf,
        className: "SelectedItemImage",
        style: {
          color: Lf
        }
      })
    }

    function Nn(ff) {
      let {
        image: tf,
        width: If
      } = ff;
      const {
        gameNameWithVariation: bf
      } = (0, KI.i)("connectedGame"), ef = tf.endsWith(".jpg");
      return (0, zf.jsx)("img", {
        className: nf()({
          ShopPixelImage: !ef
        }),
        style: void 0 === If ? void 0 : {
          width: `${ef?1.6*If:If}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,qf.Tb)(bf)}/${tf}`,
        alt: tf,
        draggable: !1
      })
    }
    var Gn = If(2373),
      Zn = If(37403),
      xn = If(1440),
      Mn = If(2047),
      Wn = If(11362),
      qn = If(3968),
      gn = If(3977),
      pn = If(37405);
    const Fn = [{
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

    function Hn(ff) {
      for (const {
          threshold: tf,
          suffix: If
        }
        of Fn)
        if (ff >= tf) {
          const bf = ff / tf;
          return bf >= 100 ? `${Math.floor(bf)}${If}` : bf >= 10 ? `${bf.toFixed(1).replace(/\.0$/,"")}${If}` : `${bf.toFixed(2).replace(/\.?0+$/,"")}${If}`
        } return String(ff)
    }
    const fE = {
        normal: "0.8em",
        big: "1em"
      },
      tE = (0, bf.memo)((function(ff) {
        let {
          item: tf,
          amount: If = 0,
          size: bf = "normal",
          tier: ef = null
        } = ff;
        return (0, zf.jsx)("div", {
          className: nf()("SmpSlot", `SmpSlot-${bf}`),
          children: tf && (0, zf.jsx)(mn.c, {
            itemName: tf,
            amount: If > 1 ? If : 0,
            amountFontSize: fE[bf],
            enchantmentTier: ef
          })
        })
      }));

    function IE(ff) {
      let {
        amount: tf,
        exact: If = !1,
        className: bf
      } = ff;
      return (0, zf.jsxs)("span", {
        className: nf()("SmpGold", bf),
        children: [(0, zf.jsx)("span", {
          className: "SmpCoin",
          children: (0, zf.jsx)(mn.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), If ? tf.toLocaleString("en-US") : Hn(tf)]
      })
    }

    function bE(ff) {
      let {
        count: tf = 5,
        grid: If = !1
      } = ff;
      return (0, zf.jsx)("div", {
        className: If ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: tf
        }, ((ff, tf) => (0, zf.jsxs)("div", {
          className: nf()(If ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, zf.jsx)("div", {
            className: nf()("SmpSlot", If ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, zf.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, zf.jsx)("b", {}), (0, zf.jsx)("small", {})]
          }), (0, zf.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, tf)))
      })
    }

    function eE(ff) {
      let {
        title: tf,
        children: If
      } = ff;
      return (0, zf.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, zf.jsx)("b", {
          children: tf
        }), If && (0, zf.jsx)("small", {
          children: If
        })]
      })
    }

    function LE(ff) {
      let {
        entry: tf
      } = ff;
      return (0, zf.jsx)(eE, {
        title: (0, zf.jsx)(Gn.d, {
          text: tf.item.customTitle
        }),
        children: (0, zf.jsx)(Gn.d, {
          text: tf.item.description
        })
      })
    }

    function nE(ff) {
      return (0, zf.jsx)(hL.b, {
        ...ff,
        className: nf()("SmpChoice", ff.className),
        reselectable: !0
      })
    }

    function EE() {
      return (0, zf.jsx)("span", {
        className: "SmpLoader",
        children: (0, zf.jsx)(Qf.d, {})
      })
    }

    function aE(ff) {
      let {
        value: tf,
        onChange: If,
        min: ef = 1,
        max: Lf,
        step: nf = 1,
        label: Ef
      } = ff;
      const af = (0, bf.useRef)(null),
        df = (0, bf.useRef)(tf);
      df.current = tf;
      const [sf, Df] = (0, bf.useState)(null), uf = ff => Math.max(ef, Math.min(Lf, Math.floor(ff))), Xf = ff => {
        const tf = df.current,
          bf = "function" === typeof nf ? nf(tf, ff) : nf,
          ef = uf(tf + bf * ff);
        df.current = ef, If(ef)
      };
      (0, bf.useEffect)((() => {
        if (null === sf) return;
        let ff;
        const tf = () => {
            Df(null)
          },
          If = setTimeout((() => {
            ff = setInterval((() => {
              Xf(sf);
              const ff = df.current;
              (sf > 0 ? ff >= Lf : ff <= ef) && tf()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", tf), window.addEventListener("pointercancel", tf), window.addEventListener("blur", tf), () => {
          clearTimeout(If), clearInterval(ff), window.removeEventListener("pointerup", tf), window.removeEventListener("pointercancel", tf), window.removeEventListener("blur", tf)
        }
      }), [sf]), (0, bf.useEffect)((() => {
        const ff = af.current;
        ff && document.activeElement !== ff && ff.value !== String(tf) && (ff.value = String(tf))
      }), [tf]), (0, bf.useEffect)((() => {
        const ff = af.current;
        if (!ff) return;
        const tf = () => {
          ff.value = String(df.current)
        };
        return ff.addEventListener("blur", tf), () => {
          ff.removeEventListener("blur", tf)
        }
      }), []);
      const of = ff => (0, zf.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ff>0?"More":"Less"} ${Ef}`,
        disabled: ff > 0 ? tf >= Lf : tf <= ef,
        onPointerDown: tf => {
          0 === tf.button && (Xf(ff), Df(ff))
        },
        onKeyDown: tf => {
          "Enter" !== tf.key && " " !== tf.key || Xf(ff)
        },
        onContextMenu: ff => {
          ff.preventDefault()
        },
        children: ff > 0 ? "+" : "\u2212"
      });
      return (0, zf.jsxs)("div", {
        className: "SmpStepper",
        children: [of(-1), (0, zf.jsx)(Bf.d, {
          className: "SmpStepperInput",
          domRef: af,
          defaultValue: String(tf),
          ariaLabel: Ef,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ff => {
            const tf = ff.replace(/[^\d]/g, "");
            af.current && tf !== ff && (af.current.value = tf), "" !== tf && If(uf(Number(tf)))
          }
        }), of(1)]
      })
    }

    function dE(ff) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ff))) - 1))
    }
    var cE = If(37411),
      sE = If(755);
    const DE = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    sE.w, qf.Mc.length;
    new Map;
    var zE = If(5567);

    function uE(ff, tf) {
      var If;
      return tf && (null === (If = ff[tf]) || void 0 === If ? void 0 : If.smp) || null
    }

    function XE(ff, tf) {
      const If = [];
      for (const ef of (0, pn.n)(ff)) {
        var bf;
        const Lf = ff[ef];
        (null === (bf = Lf.smp) || void 0 === bf ? void 0 : bf.kind) === tf && If.push({
          key: ef,
          item: Lf,
          meta: Lf.smp
        })
      }
      return If
    }

    function oE(ff, tf) {
      var If;
      return null !== (If = XE(ff, tf)[0]) && void 0 !== If ? If : null
    }
    const CE = "50% 0% 50% 0%",
      wE = [{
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

    function UE(ff) {
      const tf = ff - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: If,
          suffix: bf
        }
        of wE)
        if (tf >= If) return `${Math.floor(tf/If)}${bf}`;
      return "<1s"
    }

    function JE(ff) {
      const tf = ff.map(Rn.e),
        If = [];
      return tf.forEach(((ff, bf) => {
        const ef = function(ff) {
            const tf = ff.match(/\d+/);
            return tf ? Number(tf[0]) : 0
          }(ff),
          Lf = bf === tf.length - 1;
        (Lf || 1 === ef || 10 === ef || 100 === ef) && If.push({
          label: ff,
          quantity: ef,
          isAll: Lf
        })
      })), If
    }
    let rE = null;

    function TE(ff, tf) {
      const If = tf.trim().toLowerCase();
      if (!If) return [];
      const bf = ff => {
          if (ff === If) return 0;
          if (ff.startsWith(If)) return 1;
          const tf = ff.indexOf(If);
          return -1 === tf ? -1 : 2 + tf
        },
        ef = [];
      for (const Ef of ff) {
        const ff = [bf(Ef.lowerLabel), bf(Ef.lowerName)].filter((ff => -1 !== ff));
        ff.length && ef.push({
          item: Ef,
          rank: Math.min(...ff)
        })
      }
      if (ef.length > 0) return ef.sort(((ff, tf) => ff.rank - tf.rank)).map((ff => ff.item));
      const Lf = [...If],
        nf = ff => {
          let tf = 0;
          for (const If of Lf) {
            if (tf = ff.indexOf(If, tf), -1 === tf) return !1;
            tf++
          }
          return !0
        };
      return ff.filter((ff => nf(ff.lowerLabel) || nf(ff.lowerName)))
    }

    function OE(ff, tf) {
      var If;
      return null !== (If = null === ff || void 0 === ff ? void 0 : ff[tf]) && void 0 !== If ? If : tf
    }

    function kE(ff, tf) {
      const If = ff.userInput;
      return void 0 !== tf && "dropdown" === (null === If || void 0 === If ? void 0 : If.type) && If.dropdownOptions.map(Rn.e).includes(tf) ? tf : function(ff) {
        const tf = ff.userInput;
        if ("dropdown" !== (null === tf || void 0 === tf ? void 0 : tf.type) || 0 === tf.dropdownOptions.length) return null;
        const If = tf.dropdownOptions.map(Rn.e);
        return tf.initialValue && If.includes(tf.initialValue) ? tf.initialValue : If[If.length - 1]
      }(ff)
    }

    function KE(ff) {
      return void 0 === ff ? "" : JSON.stringify(ff)
    }
    const lE = (0, bf.createContext)(null);

    function BE() {
      return (0, bf.useContext)(lE)
    }
    var QE = If(4979);
    const YE = (0, bf.memo)((function(ff) {
        let {
          name: tf,
          label: If,
          onPick: bf
        } = ff;
        return (0, zf.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: If,
          onClick: () => {
            bf(tf)
          },
          children: [(0, zf.jsx)(tE, {
            item: tf,
            size: "big"
          }), (0, zf.jsx)("span", {
            children: If
          })]
        })
      })),
      AE = (0, bf.memo)((function(ff) {
        let {
          items: tf,
          query: If,
          onPick: ef
        } = ff;
        const {
          t: Lf
        } = (0, af.B)(), [nf, Ef] = (0, bf.useState)(new Set), df = (0, bf.useMemo)((() => function(ff) {
          const tf = new Map;
          for (const If of ff) {
            let ff = tf.get(If.category);
            ff || (ff = [], tf.set(If.category, ff)), ff.push(If)
          }
          return [...DE, "other"].filter((ff => tf.has(ff))).map((ff => ({
            category: ff,
            items: tf.get(ff)
          })))
        }(tf)), [tf]), sf = (0, bf.useMemo)((() => TE(tf, If).slice(0, 60)), [tf, If]);
        return If.trim() ? 0 === sf.length ? (0, zf.jsx)(eE, {
          title: Lf("smpShop:noItemsFound", {
            query: If.trim()
          }),
          children: Lf("smpShop:tryShorterName")
        }) : (0, zf.jsx)(QE.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: CE,
          observerUpdateDeps: [If],
          children: sf.map((ff => (0, zf.jsx)(YE, {
            name: ff.name,
            label: ff.label,
            onPick: ef
          }, ff.name)))
        }) : (0, zf.jsx)(zf.Fragment, {
          children: df.map((ff => {
            let {
              category: tf,
              items: If
            } = ff;
            const bf = nf.has(tf) || If.length <= 48,
              af = bf ? If : If.slice(0, 48);
            return (0, zf.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, zf.jsxs)("h4", {
                children: [Lf("other" === tf ? "smpShop:otherItems" : `creativeInventory:${tf}`), !bf && (0, zf.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Ef(new Set([...nf, tf]))
                  },
                  children: Lf("smpShop:showAll", {
                    count: If.length
                  })
                })]
              }), (0, zf.jsx)(QE.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: CE,
                observerUpdateDeps: [bf],
                children: af.map((ff => (0, zf.jsx)(YE, {
                  name: ff.name,
                  label: ff.label,
                  onPick: ef
                }, ff.name)))
              })]
            }, tf)
          }))
        })
      }));

    function SE(ff, tf) {
      const {
        searched: If,
        shown: ef,
        searchFor: Lf,
        loading: nf
      } = function(ff, tf) {
        var If;
        const ef = BE(),
          [Lf, nf] = (0, bf.useState)(void 0),
          Ef = (0, bf.useRef)(void 0),
          af = (0, bf.useRef)(0),
          df = (0, bf.useRef)(void 0),
          sf = null !== (If = null === ff || void 0 === ff ? void 0 : ff.meta.item) && void 0 !== If ? If : null,
          Df = !!ff && ef.isPending(ff.key);
        (0, bf.useEffect)((() => {
          if (!ff || Df || !tf || void 0 === Lf || Lf === sf) return;
          const If = Lf === Ef.current && ef.gaveUpAt(ff.key) > af.current && df.current !== Lf;
          (Lf !== Ef.current || If) && ef.act(ff.key, null !== Lf && void 0 !== Lf ? Lf : "*", If) && (If && (df.current = Lf), Ef.current = Lf, af.current = Date.now())
        }), [ff, Df, tf, Lf, sf, ef]);
        const zf = (0, bf.useCallback)((ff => {
            Ef.current = void 0, df.current = void 0, nf(ff)
          }), []),
          uf = void 0 !== Lf && Lf !== sf && (Df || Ef.current !== Lf);
        return {
          searched: sf,
          shown: uf ? Lf : sf,
          searchFor: zf,
          loading: uf || Df || null !== sf && !tf
        }
      }(ff, tf), Ef = (0, bf.useMemo)((() => function() {
        var ff;
        let tf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const ef = `${(0,zE.l)()}\x1f${tf.join("\x1e")}\x1f${If.join("\x1e")}\x1f${JSON.stringify(bf)}`;
        if ((null === (ff = rE) || void 0 === ff ? void 0 : ff.key) === ef) return rE.items;
        const Lf = new Set(If),
          nf = new Set,
          Ef = [],
          af = (ff, tf) => {
            var If;
            if (!ff || nf.has(ff) || Lf.has(ff)) return;
            nf.add(ff);
            const ef = null !== (If = bf[ff]) && void 0 !== If ? If : ff;
            Ef.push({
              name: ff,
              label: ef,
              lowerLabel: ef.toLowerCase(),
              lowerName: ff.toLowerCase(),
              category: tf
            })
          };
        for (const sf of (0, cE.creativeItemIds)()) {
          var df;
          (0, cE.itemIsDisabled)(sf, !0, !0, !1) || (0, cE.showOnlyInCreativeSearch)(sf) || af((0, zE.h)(sf), null !== (df = (0, cE.creativeCategoryOf)(sf)) && void 0 !== df ? df : "other")
        }
        for (const sf of tf) af(sf, "other");
        return rE = {
          key: ef,
          items: Ef
        }, Ef
      }(null === ff || void 0 === ff ? void 0 : ff.meta.extra, null === ff || void 0 === ff ? void 0 : ff.meta.excluded, null === ff || void 0 === ff ? void 0 : ff.meta.names)), [null === ff || void 0 === ff ? void 0 : ff.meta.extra, null === ff || void 0 === ff ? void 0 : ff.meta.excluded, null === ff || void 0 === ff ? void 0 : ff.meta.names]), [af, df] = (0, bf.useState)(""), [sf, Df] = (0, bf.useState)(0), [zf, uf] = (0, bf.useState)("recent"), Xf = (0, bf.useCallback)((ff => {
        df(""), Df((ff => ff + 1)), Lf(ff)
      }), [Lf]), of = "browse" === zf || "" !== af.trim();
      return {
        searched: If,
        shown: ef,
        searchFor: Lf,
        loading: nf,
        catalogue: Ef,
        names: null === ff || void 0 === ff ? void 0 : ff.meta.names,
        query: af,
        setQuery: df,
        searchBoxKey: sf,
        pickItem: Xf,
        setView: uf,
        browsing: of
      }
    }

    function VE(ff) {
      let {
        browser: tf,
        children: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)(), ef = BE();
      return (0, zf.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, zf.jsx)("div", {
          className: "SmpSearch",
          children: (0, zf.jsx)(Bf.d, {
            className: "SmpSearchInput",
            placeholderText: bf("smpShop:searchPlaceholder"),
            defaultValue: tf.query,
            onValueChange: ff => {
              tf.setQuery(ff), tf.searched && ff.trim() && tf.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ff = TE(tf.catalogue, tf.query)[0];
              ff ? tf.pickItem(ff.name) : tf.query.trim() && ef.notify(bf("smpShop:noItemsFound", {
                query: tf.query.trim()
              }))
            }
          }, tf.searchBoxKey)
        }), If]
      })
    }

    function jE(ff) {
      let {
        browser: tf,
        recentLabel: If,
        children: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)();
      return (0, zf.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, zf.jsx)(nE, {
          options: [{
            value: "recent",
            label: If
          }, {
            value: "browse",
            label: ef("smpShop:browseItems")
          }],
          value: tf.browsing ? "browse" : "recent",
          onChange: tf.setView,
          ariaLabel: ef("smpShop:show")
        }), !tf.browsing && bf]
      })
    }

    function RE(ff) {
      let {
        item: tf,
        names: If,
        summary: bf,
        onBack: ef,
        children: Lf
      } = ff;
      const {
        t: nf
      } = (0, af.B)();
      return (0, zf.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, zf.jsx)(sf.e, {
          className: "SmpBackButton",
          onClick: ef,
          children: nf("general:back")
        }), (0, zf.jsx)(tE, {
          item: tf,
          size: "big"
        }), (0, zf.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, zf.jsx)("b", {
            children: OE(If, tf)
          }), bf && (0, zf.jsx)("small", {
            children: bf
          })]
        }), Lf]
      })
    }

    function PE(ff) {
      let {
        browser: tf,
        className: If,
        action: bf,
        above: ef,
        list: Lf,
        summary: Ef,
        recentLabel: af,
        listControls: df,
        onBack: sf
      } = ff;
      return (0, zf.jsxs)("div", {
        className: nf()("SmpScreen", If),
        children: [(0, zf.jsx)(VE, {
          browser: tf,
          children: bf
        }), tf.shown && (0, zf.jsx)(RE, {
          item: tf.shown,
          names: tf.names,
          summary: !tf.loading && Ef,
          onBack: () => {
            null === sf || void 0 === sf || sf(), tf.searchFor(null)
          },
          children: df
        }), ef, tf.shown ? Lf : (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)(jE, {
            browser: tf,
            recentLabel: af,
            children: df
          }), tf.browsing ? (0, zf.jsx)(AE, {
            items: tf.catalogue,
            query: tf.query,
            onPick: tf.pickItem
          }) : Lf]
        })]
      })
    }

    function yE(ff, tf) {
      const If = ff.map((ff => {
        let {
          meta: tf
        } = ff;
        return tf.pricePerItem
      }));
      return "min" === tf ? Math.min(...If) : Math.max(...If)
    }
    var mE = If(8710);
    const hE = (0, bf.memo)((function(ff) {
      var tf;
      const {
        t: If
      } = (0, af.B)(), bf = null === ff.seller, ef = ff.quantity * ff.pricePerItem;
      return (0, zf.jsxs)("div", {
        className: ff.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, zf.jsx)(tE, {
          item: ff.item,
          amount: ff.quantity,
          size: ff.grid ? "big" : "normal",
          tier: ff.tier
        }), (0, zf.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, zf.jsx)("b", {
            children: (0, zf.jsx)(Gn.d, {
              text: null !== (tf = ff.title) && void 0 !== tf ? tf : `${ff.quantity}x ${ff.item}`
            })
          }), (0, zf.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, zf.jsx)("span", {
              children: bf ? If("smpShop:you") : (0, zf.jsx)(Gn.d, {
                text: [{
                  entityName: ff.seller
                }]
              })
            }), (0, zf.jsx)("span", {
              children: If("smpShop:timeLeft", {
                time: UE(ff.expiresAt)
              })
            })]
          })]
        }), (0, zf.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, zf.jsx)(IE, {
            amount: ff.pricePerItem
          }), (0, zf.jsx)("small", {
            children: If("smpShop:each")
          })]
        }), (0, zf.jsx)(sf.i, {
          className: "SmpBuyButton",
          disabled: bf || !ff.canAfford && !ff.busy,
          loading: ff.busy,
          onClick: () => {
            ff.onBuy(ff.itemKey)
          },
          children: bf ? If("smpShop:yours") : (0, zf.jsx)(IE, {
            amount: ef
          })
        })]
      })
    }));

    function vE(ff) {
      let {
        view: tf,
        onChange: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return (0, zf.jsx)(hL.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: bf("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, zf.jsx)(Ef.b, {
            name: "list"
          }),
          ariaLabel: bf("smpShop:listView")
        }, {
          value: "grid",
          label: (0, zf.jsx)(Ef.b, {
            name: "grid-2"
          }),
          ariaLabel: bf("smpShop:gridView")
        }],
        value: tf,
        onChange: If
      })
    }

    function NE(ff) {
      let {
        entries: tf,
        view: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)(), ef = BE(), Lf = "grid" === If;
      return (0, zf.jsxs)(zf.Fragment, {
        children: [!Lf && (0, zf.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, zf.jsx)("span", {}), (0, zf.jsx)("span", {
            children: bf("smpShop:columnItem")
          }), (0, zf.jsx)("span", {
            children: bf("smpShop:columnPriceEach")
          }), (0, zf.jsx)("span", {
            children: bf("smpShop:columnTotal")
          })]
        }), (0, zf.jsx)(QE.e, {
          lazyLoadedClassName: Lf ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: CE,
          observerUpdateDeps: [tf.length],
          children: tf.map((ff => {
            var tf, If;
            let {
              key: bf,
              item: nf,
              meta: Ef
            } = ff;
            const af = Ef.quantity * Ef.pricePerItem;
            return (0, zf.jsx)(hE, {
              itemKey: bf,
              item: Ef.item,
              title: nf.customTitle,
              quantity: Ef.quantity,
              pricePerItem: Ef.pricePerItem,
              seller: Ef.seller,
              expiresAt: Ef.expiresAt,
              tier: null !== (tf = null === (If = nf.enchant) || void 0 === If ? void 0 : If.tier) && void 0 !== tf ? tf : null,
              busy: ef.isPending(bf) || null !== Ef.seller && !1 === nf.canBuy,
              canAfford: ef.canAfford(nf, af),
              grid: Lf,
              onBuy: ef.act
            }, bf)
          }))
        }, If)]
      })
    }
    const GE = [1, 10, 100],
      ZE = [1, 10, 100, 999];

    function xE(ff) {
      var tf, If, ef, Lf, df, Df, uf, Xf, of, Cf;
      const {
        t: wf
      } = (0, af.B)(), Uf = BE(), {
        creator: Jf,
        mode: rf
      } = ff, [Tf, Of] = (0, bf.useState)(null !== (tf = null === Jf || void 0 === Jf ? void 0 : Jf.meta.item) && void 0 !== tf ? tf : null), [kf, Kf] = (0, bf.useState)(1), [lf, Qf] = (0, bf.useState)(0), [Yf, Af] = (0, bf.useState)(""), [Sf, Vf] = (0, bf.useState)(0), jf = (0, bf.useRef)(Tf), Rf = (0, bf.useRef)(!1), [Pf, yf] = (0, bf.useState)(!1), mf = null !== (If = null === Jf || void 0 === Jf ? void 0 : Jf.meta.item) && void 0 !== If ? If : null, hf = null !== (ef = null === Jf || void 0 === Jf ? void 0 : Jf.meta.owned) && void 0 !== ef ? ef : 0;
      (0, bf.useEffect)((() => {
        ff.searching || null === mf || mf === jf.current || (jf.current = mf, Rf.current = !1, Of(mf), Qf(0), Kf("list" === rf ? Math.max(1, hf) : 1))
      }), [mf, ff.searching]);
      const vf = !!Jf && !!Tf && Jf.meta.item === Tf,
        Nf = vf ? Jf.meta.owned : null !== (Lf = null === (df = ff.inventory) || void 0 === df || null === (Df = df.find((ff => ff.item === Tf))) || void 0 === Df ? void 0 : Df.quantity) && void 0 !== Lf ? Lf : 0,
        Gf = "list" === rf ? Math.max(1, Nf) : 45954,
        Zf = null !== (uf = ff.prices[0]) && void 0 !== uf ? uf : null,
        xf = ff.prices.length ? Math.round(ff.prices.reduce(((ff, tf) => ff + tf), 0) / ff.prices.length) : null,
        Mf = null === (Xf = ff.inventory) || void 0 === Xf || null === (of = Xf.find((ff => ff.item === Tf))) || void 0 === of ? void 0 : of.sellPrice;
      (0, bf.useEffect)((() => {
        var ff;
        vf && (Kf((ff => "list" === rf ? Math.min(Math.max(1, ff), Math.max(1, Nf)) : ff)), Rf.current || Qf(null !== (ff = null !== Zf && void 0 !== Zf ? Zf : xf) && void 0 !== ff ? ff : Math.max(1, null !== Mf && void 0 !== Mf ? Mf : 1)))
      }), [vf, Nf, Tf, Zf, xf]);
      const Wf = ff => {
          Rf.current = !0, Qf(ff)
        },
        qf = tf => {
          var If, bf, ef;
          jf.current = tf, Rf.current = !1, yf(!1), Af(""), Vf((ff => ff + 1)), Of(tf), Qf(0), Kf("list" === rf && null !== (If = null === (bf = ff.inventory) || void 0 === bf || null === (ef = bf.find((ff => ff.item === tf))) || void 0 === ef ? void 0 : ef.quantity) && void 0 !== If ? If : 1), (null === Jf || void 0 === Jf ? void 0 : Jf.meta.item) !== tf && ff.onPickItem(tf)
        },
        gf = kf * lf,
        pf = "list" === rf && null !== Jf && void 0 !== Jf && Jf.meta.fee ? function(ff, tf) {
          const If = Math.max(0, tf - ff.taxFreeAllowance);
          return Math.ceil(Math.round(If * ff.rate * 1e6) / 1e6)
        }(Jf.meta.fee, gf) : 0,
        Ff = !!Jf && Uf.isPending(Jf.key),
        Hf = vf && !ff.searching && kf >= 1 && lf >= 1 && ("order" === rf || Nf >= kf) && !Ff,
        ft = !!Tf && !vf && !ff.searching && kf >= 1 && lf >= 1,
        tt = () => {
          Hf ? Uf.act(Jf.key, `${kf}|${lf}`) : ft && (ff.onPickItem(Tf), yf(!0))
        };
      (0, bf.useEffect)((() => {
        Pf && vf && !ff.searching && (yf(!1), tt())
      }), [Pf, vf, ff.searching]);
      const It = !!Tf && !vf && (ff.searching || Pf),
        bt = Tf ? OE(ff.names, Tf) : "",
        et = (0, bf.useMemo)((() => TE(ff.catalogue, Yf).slice(0, 8)), [ff.catalogue, Yf]),
        Lt = ("list" === rf ? GE.filter((ff => ff < Nf)) : ZE).map((ff => ({
          value: ff,
          label: String(ff)
        })));
      "list" === rf && Nf > 0 && Lt.push({
        value: Nf,
        label: wf("smpShop:all", {
          count: Nf
        })
      });
      const nt = [];
      return null !== Zf && (Zf > 1 && nt.push({
        value: Zf - 1,
        label: wf("smpShop:undercut", {
          price: Hn(Zf - 1)
        })
      }), nt.push({
        value: Zf,
        label: wf("smpShop:lowest", {
          price: Hn(Zf)
        })
      })), null !== xf && xf !== Zf && nt.push({
        value: xf,
        label: wf("smpShop:average", {
          price: Hn(xf)
        })
      }), (0, zf.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, zf.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, zf.jsx)("b", {
            children: wf("list" === rf ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, zf.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": wf("smpShop:close"),
            onClick: ff.onClose,
            children: (0, zf.jsx)(Ef.b, {
              name: "xmark"
            })
          })]
        }), "list" === rf && (0, zf.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Cf = ff.inventory) && void 0 !== Cf && Cf.length ? ff.inventory.map((ff => {
            let {
              item: tf,
              quantity: If
            } = ff;
            return (0, zf.jsx)("button", {
              type: "button",
              title: tf,
              className: nf()("SmpPickerSlot", {
                SmpPickerSlotOn: tf === Tf
              }),
              onClick: () => {
                qf(tf)
              },
              children: (0, zf.jsx)(tE, {
                item: tf,
                amount: If
              })
            }, tf)
          })) : (0, zf.jsx)("span", {
            className: "SmpMuted",
            children: wf("smpShop:nothingToList")
          })
        }), ("list" === rf || !Tf) && (0, zf.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, zf.jsx)(Bf.d, {
            className: "SmpSearchInput",
            placeholderText: wf("list" === rf ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Yf,
            onValueChange: Af,
            blurOnEnter: !0,
            onEnter: () => {
              et[0] && qf(et[0].name)
            }
          }, Sf), et.length > 0 && (0, zf.jsx)("div", {
            className: "SmpPicker",
            children: et.map((ff => {
              let {
                name: tf
              } = ff;
              return (0, zf.jsx)("button", {
                type: "button",
                title: tf,
                className: nf()("SmpPickerSlot", {
                  SmpPickerSlotOn: tf === Tf
                }),
                onClick: () => {
                  qf(tf)
                },
                children: (0, zf.jsx)(tE, {
                  item: tf
                })
              }, tf)
            }))
          })]
        }), Tf && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsxs)("div", {
            className: "SmpPickedName",
            children: [bt, It && (0, zf.jsx)(EE, {})]
          }), (0, zf.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, zf.jsxs)("div", {
              className: "SmpField",
              children: [(0, zf.jsxs)("span", {
                children: [wf("smpShop:quantity"), "list" === rf && vf && (0, zf.jsx)("small", {
                  children: wf("smpShop:youHave", {
                    count: Nf
                  })
                })]
              }), (0, zf.jsx)(aE, {
                value: kf,
                onChange: Kf,
                max: Gf,
                label: wf("smpShop:quantity")
              }), (0, zf.jsx)(nE, {
                options: Lt,
                value: kf,
                onChange: Kf,
                ariaLabel: wf("smpShop:quantity")
              })]
            }), (0, zf.jsxs)("div", {
              className: "SmpField",
              children: [(0, zf.jsx)("span", {
                children: wf("smpShop:pricePerItem")
              }), (0, zf.jsx)(aE, {
                value: Math.max(1, lf),
                onChange: Wf,
                max: 9999999,
                step: dE,
                label: wf("smpShop:pricePerItem")
              }), (0, zf.jsx)(nE, {
                options: nt,
                value: lf,
                onChange: Wf,
                ariaLabel: wf("smpShop:pricePerItem")
              })]
            })]
          }), "list" === rf && (0, zf.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, zf.jsxs)("span", {
              children: [wf("smpShop:youGet"), " ", (0, zf.jsx)(IE, {
                amount: Math.max(0, gf - pf),
                exact: !0
              })]
            }), (0, zf.jsx)("small", {
              children: pf > 0 ? wf("smpShop:listingFee", {
                fee: pf.toLocaleString("en-US")
              }) : wf("smpShop:listingRules")
            })]
          }), (0, zf.jsx)(sf.y, {
            className: "SmpSubmit",
            disabled: !Hf && !ft && !Ff,
            loading: Ff || It || vf && ff.searching,
            onClick: tt,
            children: "list" === rf ? wf("smpShop:listButton", {
              count: kf,
              item: bt
            }) : (0, zf.jsxs)(zf.Fragment, {
              children: [wf("smpShop:orderButton", {
                count: kf,
                item: bt
              }), " ", lf >= 1 && (0, zf.jsx)(IE, {
                amount: gf
              })]
            })
          })]
        })]
      })
    }

    function iE() {
      var ff;
      const {
        t: tf
      } = (0, af.B)(), If = BE(), ef = null === (ff = If.shopInfo[If.categoryKey]) || void 0 === ff ? void 0 : ff.items, Lf = oE(ef, "search"), nf = oE(ef, "creator"), Ef = XE(ef, "enchantedCreator"), df = XE(ef, "listing"), Df = oE(ef, "empty"), uf = SE(Lf, df.length > 0 || null !== Df), {
        searched: Xf,
        shown: of,
        loading: Cf
      } = uf, [wf, Uf] = (0, bf.useState)(!1), [Jf, rf] = function() {
        const [ff, tf] = (0, mE.d)("smpMarketView", "list");
        return ["grid" === ff ? "grid" : "list", tf]
      }(), Tf = "grid" === Jf, Of = (0, bf.useMemo)((() => df.filter((ff => {
        let {
          meta: tf
        } = ff;
        return null !== tf.seller && tf.item === Xf
      })).map((ff => {
        let {
          meta: tf
        } = ff;
        return tf.pricePerItem
      })).sort(((ff, tf) => ff - tf))), [df, Xf]), kf = (0, bf.useMemo)((() => {
        const ff = new Set(uf.catalogue.map((ff => {
          let {
            name: tf
          } = ff;
          return tf
        })));
        return function(ff) {
          for (const tf in ff)
            if ("sell" === ff[tf].smp) return XE(ff[tf].items, "sell").filter((ff => {
              let {
                item: tf
              } = ff;
              return !tf.enchant
            })).map((ff => {
              let {
                meta: tf
              } = ff;
              return {
                item: tf.item,
                quantity: tf.quantity,
                sellPrice: tf.pricePerItem
              }
            }));
          return []
        }(If.shopInfo).filter((tf => {
          let {
            item: If
          } = tf;
          return ff.has(If)
        }))
      }), [If.shopInfo, uf.catalogue]);
      return (0, zf.jsx)(PE, {
        browser: uf,
        className: "SmpMarketTab",
        recentLabel: tf("smpShop:recentlyListed"),
        action: (0, zf.jsx)(sf.y, {
          className: "SmpSellButton",
          onClick: () => {
            Uf((ff => !ff))
          },
          children: tf("smpShop:sell")
        }),
        above: wf && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)(xE, {
            mode: "list",
            creator: nf,
            inventory: kf,
            catalogue: uf.catalogue,
            names: uf.names,
            searching: Cf,
            prices: Of,
            onPickItem: uf.searchFor,
            onClose: () => {
              Uf(!1)
            }
          }), Ef.length > 0 && (0, zf.jsx)(ME, {
            entries: Ef
          })]
        }),
        listControls: (0, zf.jsx)(vE, {
          view: Jf,
          onChange: rf
        }),
        summary: of && (df.length > 0 ? tf(1 === df.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: df.length,
          price: Hn(yE(df, "min"))
        }) : tf("smpShop:noOneSelling", {
          item: OE(uf.names, of)
        })),
        list: Cf ? (0, zf.jsx)(bE, {
          grid: Tf
        }) : df.length > 0 ? (0, zf.jsx)(NE, {
          entries: df,
          view: Jf
        }) : Df ? (0, zf.jsx)(LE, {
          entry: Df
        }) : (0, zf.jsx)(bE, {
          count: 3,
          grid: Tf
        })
      })
    }

    function ME(ff) {
      let {
        entries: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), ef = BE(), [Lf, nf] = (0, bf.useState)({});
      return (0, zf.jsx)("div", {
        className: "SmpList",
        children: tf.map((ff => {
          var tf, bf, Ef;
          let {
            key: af,
            item: df,
            meta: Df
          } = ff;
          const uf = null !== (tf = Lf[af]) && void 0 !== tf ? tf : 1;
          return (0, zf.jsxs)("div", {
            className: "SmpRow",
            children: [(0, zf.jsx)(tE, {
              item: Df.item,
              amount: Df.quantity,
              tier: null !== (bf = null === (Ef = df.enchant) || void 0 === Ef ? void 0 : Ef.tier) && void 0 !== bf ? bf : null
            }), (0, zf.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, zf.jsx)("b", {
                children: (0, zf.jsx)(Gn.d, {
                  text: df.customTitle
                })
              }), (0, zf.jsx)("small", {
                children: If("smpShop:enchantedListing")
              })]
            }), (0, zf.jsx)(aE, {
              value: uf,
              onChange: ff => {
                nf({
                  ...Lf,
                  [af]: ff
                })
              },
              max: 9999999,
              step: dE,
              label: If("smpShop:pricePerItem")
            }), (0, zf.jsxs)(sf.y, {
              loading: ef.isPending(af),
              onClick: () => {
                ef.act(af, String(uf))
              },
              children: [If("smpShop:list"), " ", (0, zf.jsx)(IE, {
                amount: uf
              })]
            })]
          }, af)
        }))
      })
    }
    const WE = (0, bf.memo)((function(ff) {
      let {
        itemKey: tf,
        item: If,
        quantity: bf,
        pricePerItem: ef,
        tier: Lf,
        selected: Ef,
        onSelect: af
      } = ff;
      return (0, zf.jsxs)("button", {
        type: "button",
        className: nf()("SmpInventorySlot", {
          SmpInventorySlotOn: Ef
        }),
        title: If,
        onClick: () => {
          af(tf)
        },
        children: [(0, zf.jsx)(tE, {
          item: If,
          amount: bf,
          tier: Lf
        }), (0, zf.jsx)(IE, {
          amount: ef
        })]
      })
    }));

    function qE() {
      var ff;
      const {
        t: tf
      } = (0, af.B)(), If = BE(), ef = null === (ff = If.shopInfo[If.categoryKey]) || void 0 === ff ? void 0 : ff.items, Lf = XE(ef, "sell"), Ef = oE(ef, "empty"), [df, sf] = (0, bf.useState)(null), [Df, uf] = (0, bf.useState)({}), Xf = Lf.find((ff => {
        let {
          key: tf
        } = ff;
        return tf === df
      }));
      return 0 === Lf.length ? (0, zf.jsx)("div", {
        className: "SmpScreen",
        children: (0, zf.jsx)(eE, {
          title: Ef ? (0, zf.jsx)(Gn.d, {
            text: Ef.item.customTitle
          }) : tf("smpShop:nothingToSell"),
          children: Ef && (0, zf.jsx)(Gn.d, {
            text: Ef.item.description
          })
        })
      }) : (0, zf.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, zf.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Lf.map((ff => {
            var tf, If;
            let {
              key: bf,
              item: ef,
              meta: Lf
            } = ff;
            return (0, zf.jsx)(WE, {
              itemKey: bf,
              item: Lf.item,
              quantity: Lf.quantity,
              pricePerItem: Lf.pricePerItem,
              tier: null !== (tf = null === (If = ef.enchant) || void 0 === If ? void 0 : If.tier) && void 0 !== tf ? tf : null,
              selected: bf === df,
              onSelect: sf
            }, bf)
          }))
        }), (0, zf.jsx)("div", {
          className: nf()("SmpSellBar", {
            SmpSellBarIdle: !Xf
          }),
          children: Xf ? (0, zf.jsx)(gE, {
            entry: Xf,
            choice: kE(Xf.item, Df[Xf.key]),
            onChoose: ff => {
              uf({
                ...Df,
                [Xf.key]: ff
              })
            }
          }) : (0, zf.jsx)("span", {
            className: "SmpMuted",
            children: tf("smpShop:tapToSell")
          })
        })]
      })
    }

    function gE(ff) {
      var tf, If, bf, ef;
      let {
        entry: Lf,
        choice: nf,
        onChoose: Ef
      } = ff;
      const {
        t: df
      } = (0, af.B)(), Df = BE(), {
        key: uf,
        item: Xf,
        meta: of
      } = Lf, Cf = JE("dropdown" === (null === (tf = Xf.userInput) || void 0 === tf ? void 0 : tf.type) ? Xf.userInput.dropdownOptions : []), wf = null === nf ? 0 : -(0, Rn.d)(Xf, nf);
      return (0, zf.jsxs)(zf.Fragment, {
        children: [(0, zf.jsx)(tE, {
          item: of.item,
          amount: of.quantity,
          tier: null !== (If = null === (bf = Xf.enchant) || void 0 === bf ? void 0 : bf.tier) && void 0 !== If ? If : null
        }), (0, zf.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, zf.jsx)("b", {
            children: (0, zf.jsx)(Gn.d, {
              text: null !== (ef = Xf.customTitle) && void 0 !== ef ? ef : of.item
            })
          }), (0, zf.jsx)("small", {
            children: df("smpShop:sellEach", {
              count: of.quantity
            })
          })]
        }), (0, zf.jsx)(nE, {
          options: Cf.map((ff => {
            let {
              label: tf,
              quantity: If,
              isAll: bf
            } = ff;
            return {
              value: tf,
              label: bf ? df("smpShop:all", {
                count: If
              }) : String(If)
            }
          })),
          value: nf,
          onChange: Ef,
          ariaLabel: df("smpShop:quantity")
        }), (0, zf.jsxs)(sf.y, {
          loading: Df.isPending(uf),
          disabled: null === nf,
          onClick: () => {
            Df.act(uf, nf)
          },
          children: [df("smpShop:sellButton"), " ", (0, zf.jsx)(IE, {
            amount: wf
          })]
        })]
      })
    }
    var pE = If(3689),
      FE = If(2554),
      HE = If(2482),
      fa = If(3681);

    function ta(ff) {
      let {
        count: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), bf = (0, Uf.c)().userContext.getPlayerRanks().includes(gf.e.rank), ef = (0, HE.e)(), Lf = bf ? pE.m : pE.f;
      return (0, zf.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [If(tf > Lf ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: tf,
          limit: Lf
        }), !bf && ef && (0, zf.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, fa.s)("smpListings", "hyperLimit")
          },
          children: [(0, zf.jsx)(FE.c, {}), " ", If("smpShop:hyperRankUpTo", {
            count: pE.m
          })]
        })]
      })
    }

    function Ia() {
      var ff;
      const {
        t: tf
      } = (0, af.B)(), If = BE(), bf = null === (ff = If.shopInfo[If.categoryKey]) || void 0 === ff ? void 0 : ff.items, ef = XE(bf, "collect"), Lf = XE(bf, "myListing"), nf = (ff, tf) => If.isPending(ff) || !1 === tf.canBuy;
      return (0, zf.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, zf.jsx)("h3", {
          className: "SmpSectionTitle",
          children: tf("smpShop:readyToCollect")
        }), ef.length > 0 ? (0, zf.jsx)("div", {
          className: "SmpList",
          children: ef.map((ff => {
            var bf, ef;
            let {
              key: Lf,
              item: Ef,
              meta: af
            } = ff;
            return (0, zf.jsxs)("div", {
              className: "SmpRow",
              children: [(0, zf.jsx)(tE, {
                item: "sold" === af.type ? "Gold Coin" : af.item,
                amount: "sold" === af.type ? 0 : af.quantity,
                tier: null !== (bf = null === (ef = Ef.enchant) || void 0 === ef ? void 0 : ef.tier) && void 0 !== bf ? bf : null
              }), (0, zf.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, zf.jsx)("b", {
                  children: (0, zf.jsx)(Gn.d, {
                    text: Ef.customTitle
                  })
                }), (0, zf.jsx)("small", {
                  children: (0, zf.jsx)(Gn.d, {
                    text: Ef.description
                  })
                })]
              }), (0, zf.jsx)(sf.q, {
                loading: nf(Lf, Ef),
                onClick: () => {
                  If.act(Lf)
                },
                children: tf("smpShop:collect")
              })]
            }, Lf)
          }))
        }) : (0, zf.jsx)(eE, {
          title: tf("smpShop:nothingToCollect"),
          children: tf("smpShop:nothingToCollectHint")
        }), (0, zf.jsx)(ta, {
          count: Lf.length
        }), Lf.length > 0 ? (0, zf.jsx)("div", {
          className: "SmpList",
          children: Lf.map((ff => {
            var bf, ef;
            let {
              key: Lf,
              item: Ef,
              meta: af
            } = ff;
            return (0, zf.jsxs)("div", {
              className: "SmpRow",
              children: [(0, zf.jsx)(tE, {
                item: af.item,
                amount: af.quantity,
                tier: null !== (bf = null === (ef = Ef.enchant) || void 0 === ef ? void 0 : ef.tier) && void 0 !== bf ? bf : null
              }), (0, zf.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, zf.jsx)("b", {
                  children: (0, zf.jsx)(Gn.d, {
                    text: Ef.customTitle
                  })
                }), (0, zf.jsx)("small", {
                  children: tf("smpShop:timeLeft", {
                    time: UE(af.expiresAt)
                  })
                })]
              }), (0, zf.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, zf.jsx)(IE, {
                  amount: af.pricePerItem
                }), (0, zf.jsx)("small", {
                  children: tf("smpShop:each")
                })]
              }), (0, zf.jsx)(sf.V, {
                loading: nf(Lf, Ef),
                onClick: () => {
                  If.act(Lf)
                },
                children: tf("smpShop:cancel")
              })]
            }, Lf)
          }))
        }) : (0, zf.jsx)(eE, {
          title: tf("smpShop:noActiveListings"),
          children: tf("smpShop:noActiveListingsHint")
        })]
      })
    }

    function ba(ff) {
      let {
        done: tf,
        of: If
      } = ff;
      return (0, zf.jsx)("span", {
        className: "SmpProgress",
        children: (0, zf.jsx)("i", {
          style: {
            width: `${Math.min(100,tf/Math.max(1,If)*100)}%`
          }
        })
      })
    }

    function ea(ff) {
      var tf, If, bf;
      let {
        entry: ef,
        choice: Lf,
        onChoose: nf
      } = ff;
      const {
        t: Ef
      } = (0, af.B)(), df = BE(), {
        key: Df,
        item: uf,
        meta: Xf
      } = ef, of = "dropdown" === (null === (tf = uf.userInput) || void 0 === tf ? void 0 : tf.type) ? uf.userInput.dropdownOptions : [], Cf = !0 === Xf.processing, wf = null !== Xf.creator && (Xf.owned > 0 || Cf), Uf = wf && Xf.owned > 0 ? JE(of) : [], Jf = null === Lf ? 0 : null !== (If = null === (bf = Uf.find((ff => ff.label === Lf))) || void 0 === bf ? void 0 : bf.quantity) && void 0 !== If ? If : 0;
      return (0, zf.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, zf.jsx)(tE, {
          item: Xf.item
        }), (0, zf.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, zf.jsx)("b", {
            children: (0, zf.jsx)(Gn.d, {
              text: uf.customTitle
            })
          }), (0, zf.jsxs)("small", {
            children: [(0, zf.jsx)(IE, {
              amount: Xf.pricePerItem
            }), " ", Ef("smpShop:each"), " \xb7", " ", null === Xf.creator ? Ef("smpShop:you") : (0, zf.jsx)(Gn.d, {
              text: [{
                entityName: Xf.creator
              }]
            })]
          }), (0, zf.jsx)(ba, {
            done: Xf.delivered,
            of: Xf.wanted
          })]
        }), wf ? (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)(nE, {
            options: Uf.map((ff => {
              let {
                label: tf,
                quantity: If,
                isAll: bf
              } = ff;
              return {
                value: tf,
                label: bf ? Ef("smpShop:max", {
                  count: If
                }) : String(If)
              }
            })),
            value: Lf,
            onChange: nf,
            ariaLabel: Ef("smpShop:quantity")
          }), (0, zf.jsxs)(sf.y, {
            loading: df.isPending(Df) || Cf,
            disabled: null === Lf,
            onClick: () => {
              df.act(Df, Lf)
            },
            children: [Ef("smpShop:deliver"), " ", (0, zf.jsx)(IE, {
              amount: Jf * Xf.pricePerItem
            })]
          })]
        }) : (0, zf.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Xf.creator ? Ef("smpShop:yourOrder") : Ef("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function La() {
      var ff;
      const {
        t: tf
      } = (0, af.B)(), If = BE(), ef = null === (ff = If.shopInfo[If.categoryKey]) || void 0 === ff ? void 0 : ff.items, Lf = oE(ef, "search"), nf = oE(ef, "creator"), Ef = XE(ef, "order"), df = oE(ef, "empty"), Df = SE(Lf, Ef.length > 0 || null !== df), [uf, Xf] = (0, bf.useState)(!1), [of, Cf] = (0, bf.useState)({});
      return (0, zf.jsx)(PE, {
        browser: Df,
        recentLabel: tf("smpShop:recentOrders"),
        action: (0, zf.jsx)(sf.y, {
          onClick: () => {
            Xf((ff => !ff))
          },
          children: tf("smpShop:createOrder")
        }),
        above: uf && (0, zf.jsx)(xE, {
          mode: "order",
          creator: nf,
          catalogue: Df.catalogue,
          names: Df.names,
          searching: Df.loading,
          prices: [],
          onPickItem: Df.searchFor,
          onClose: () => {
            Xf(!1)
          }
        }),
        onBack: () => {
          Xf(!1)
        },
        summary: Ef.length > 0 && tf(1 === Ef.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Ef.length,
          price: Hn(yE(Ef, "max"))
        }),
        list: Df.loading ? (0, zf.jsx)(bE, {}) : Ef.length > 0 ? (0, zf.jsx)(QE.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: CE,
          observerUpdateDeps: [Ef.length],
          children: Ef.map((ff => (0, zf.jsx)(ea, {
            entry: ff,
            choice: kE(ff.item, of [ff.key]),
            onChoose: tf => {
              Cf({
                ...of,
                [ff.key]: tf
              })
            }
          }, ff.key)))
        }) : df ? (0, zf.jsx)(LE, {
          entry: df
        }) : (0, zf.jsx)(bE, {
          count: 3
        })
      })
    }

    function na() {
      var ff;
      const {
        t: tf
      } = (0, af.B)(), If = BE(), bf = XE(null === (ff = If.shopInfo[If.categoryKey]) || void 0 === ff ? void 0 : ff.items, "myOrder");
      return 0 === bf.length ? (0, zf.jsx)("div", {
        className: "SmpScreen",
        children: (0, zf.jsx)(eE, {
          title: tf("smpShop:noOrders"),
          children: tf("smpShop:noOrdersHint")
        })
      }) : (0, zf.jsx)("div", {
        className: "SmpScreen",
        children: (0, zf.jsx)("div", {
          className: "SmpList",
          children: bf.map((ff => {
            let {
              key: bf,
              item: ef,
              meta: Lf
            } = ff;
            const nf = If.isPending(bf) || !1 === ef.canBuy;
            return (0, zf.jsxs)("div", {
              className: "SmpRow",
              children: [(0, zf.jsx)(tE, {
                item: Lf.item,
                amount: Lf.collectable
              }), (0, zf.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, zf.jsx)("b", {
                  children: (0, zf.jsx)(Gn.d, {
                    text: ef.customTitle
                  })
                }), (0, zf.jsxs)("small", {
                  children: [(0, zf.jsx)(IE, {
                    amount: Lf.pricePerItem
                  }), " ", tf("smpShop:each"), Lf.collectable > 0 && ` \xb7 ${tf("smpShop:readyCount",{count:Lf.collectable})}`]
                }), (0, zf.jsx)(ba, {
                  done: Lf.delivered,
                  of: Lf.wanted
                })]
              }), Lf.collectable > 0 ? (0, zf.jsx)(sf.q, {
                loading: nf,
                onClick: () => {
                  If.act(bf)
                },
                children: tf("smpShop:collectCount", {
                  count: Lf.collectable
                })
              }) : (0, zf.jsx)(sf.V, {
                loading: nf,
                onClick: () => {
                  If.act(bf)
                },
                children: tf("smpShop:cancel")
              })]
            }, bf)
          }))
        })
      })
    }
    const Ea = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      aa = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function da(ff, tf) {
      let If = !1;
      const bf = {};
      for (const ef in ff) tf(ef, ff[ef]) ? bf[ef] = ff[ef] : If = !0;
      return If ? bf : ff
    }

    function ca(ff) {
      var tf, If, ef, Lf;
      const {
        show: df,
        shopInfo: sf,
        selectedCategoryKey: Df
      } = ff, {
        t: uf
      } = (0, af.B)(), Xf = null !== Df && void 0 !== Df ? Df : "", of = uE(sf, Xf), Cf = null === (tf = sf[Xf]) || void 0 === tf ? void 0 : tf.items, wf = null !== of, [Uf, Jf] = (0, bf.useState)({}), [rf, Tf] = (0, bf.useState)([]), [Of, kf] = (0, bf.useState)(!1), [Kf, lf] = (0, bf.useState)(null), [, Bf] = (0, bf.useState)(0), Qf = (0, bf.useRef)(0), Yf = (0, bf.useRef)({}), Af = (0, bf.useRef)({
        items: Cf,
        pending: Uf,
        shopInfo: sf,
        active: wf,
        show: df,
        canAfford: ff.canAfford,
        buy: ff.buy
      });
      Af.current = {
        items: Cf,
        pending: Uf,
        shopInfo: sf,
        active: wf,
        show: df,
        canAfford: ff.canAfford,
        buy: ff.buy
      };
      const Sf = (0, bf.useCallback)((ff => {
        Qf.current++;
        const tf = Qf.current;
        Tf((If => [{
          id: tf,
          text: ff
        }, ...If].slice(0, 8))), lf(tf)
      }), []);
      (0, bf.useEffect)((() => {
        if (null === Kf) return;
        const ff = setTimeout((() => {
          lf(null)
        }), pn.d);
        return () => {
          clearTimeout(ff)
        }
      }), [Kf]), (0, bf.useEffect)((() => {
        const tf = ff.message;
        if (!tf) return;
        const {
          shopInfo: If,
          active: bf,
          items: ef
        } = Af.current, Lf = null !== tf.categoryKey ? null !== uE(If, tf.categoryKey) : bf;
        (Lf || bf) && Sf(tf.text), Lf && Jf((ff => da(ff, (ff => {
          var tf, If;
          return !Ea.has(null === ef || void 0 === ef || null === (tf = ef[ff]) || void 0 === tf || null === (If = tf.smp) || void 0 === If ? void 0 : If.kind)
        }))))
      }), [ff.message, Sf]), (0, bf.useEffect)((() => {
        Jf((ff => da(ff, ((ff, tf) => KE(null === Cf || void 0 === Cf ? void 0 : Cf[ff]) === tf.snapshot))))
      }), [sf, Cf]);
      const Vf = Object.keys(Uf).length > 0;
      (0, bf.useEffect)((() => {
        if (!Vf) return;
        const ff = setInterval((() => {
          const {
            pending: ff,
            items: tf,
            show: If
          } = Af.current;
          if (!If) return;
          Bf((ff => ff + 1));
          const bf = Date.now(),
            ef = Object.keys(ff).filter((If => bf - ff[If].at >= 12e3 && KE(null === tf || void 0 === tf ? void 0 : tf[If]) === ff[If].snapshot));
          if (0 === ef.length) return;
          const Lf = ef.some((If => {
            var bf, ef;
            return "search" !== (null === tf || void 0 === tf || null === (bf = tf[If]) || void 0 === bf || null === (ef = bf.smp) || void 0 === ef ? void 0 : ef.kind) || ff[If].resend
          }));
          for (const nf of ef) Yf.current[nf] = bf;
          Jf((ff => da(ff, (ff => !ef.includes(ff))))), Lf && Sf(uf("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ff)
        }
      }), [Vf]), (0, bf.useEffect)((() => {
        Jf({})
      }), [Xf]), (0, bf.useEffect)((() => {
        df || kf(!1)
      }), [df]);
      const jf = (0, bf.useCallback)((function(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: bf,
            pending: ef,
            canAfford: Lf,
            buy: nf
          } = Af.current, Ef = null === bf || void 0 === bf ? void 0 : bf[ff];
          if (!Ef || ff in ef || !1 === Ef.canBuy) return !1;
          if (!Lf(Ef, (0, Rn.d)(Ef, tf))) return !1;
          nf(ff, Ef, tf);
          const af = {
            snapshot: KE(Ef),
            at: Date.now(),
            resend: If
          };
          return Af.current.pending = {
            ...Af.current.pending,
            [ff]: af
          }, Jf((tf => ({
            ...tf,
            [ff]: af
          }))), !0
        }), []),
        Rf = (0, bf.useMemo)((() => ({
          shopInfo: sf,
          categoryKey: Xf,
          canAfford: ff.canAfford,
          isPending: ff => ff in Uf,
          gaveUpAt: ff => {
            var tf;
            return null !== (tf = Yf.current[ff]) && void 0 !== tf ? tf : 0
          },
          act: jf,
          notify: Sf
        })), [sf, Xf, ff.canAfford, Uf, jf, Sf]),
        Pf = Math.min(...Object.values(Uf).map((ff => ff.at))),
        yf = Vf && Date.now() - Pf > 1500,
        mf = rf.length > 1,
        hf = null !== (If = null === (ef = sf[Xf]) || void 0 === ef ? void 0 : ef.customTitle) && void 0 !== If ? If : Xf,
        vf = null === (Lf = sf[Xf]) || void 0 === Lf ? void 0 : Lf.description;
      let Nf = null;
      return "market" === of ? Nf = (0, zf.jsx)(iE, {}) : "sell" === of ? Nf = (0, zf.jsx)(qE, {}) : "collect" === of ? Nf = (0, zf.jsx)(Ia, {}) : "orders" === of ? Nf = (0, zf.jsx)(La, {}) : "myOrders" === of && (Nf = (0, zf.jsx)(na, {})), (0, zf.jsx)(lE.Provider, {
        value: Rf,
        children: (0, zf.jsx)("div", {
          className: "SmpShopHost",
          hidden: !wf,
          children: (0, zf.jsxs)("div", {
            className: "SmpShop",
            children: [(0, zf.jsx)("header", {
              className: "SmpHeader",
              children: (0, zf.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, zf.jsxs)("h2", {
                  children: [of && (0, zf.jsx)(Ef.b, {
                    name: aa[of]
                  }), uf(hf)]
                }), vf && (0, zf.jsx)("p", {
                  children: (0, zf.jsx)(Gn.d, {
                    text: vf
                  })
                })]
              })
            }), (0, zf.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: df && Nf
            }), (0, zf.jsxs)("button", {
              type: "button",
              className: nf()("SmpStatus", {
                SmpStatusWaiting: Vf,
                SmpStatusFresh: !Vf && null !== Kf,
                SmpStatusHasHistory: mf
              }),
              "aria-live": "polite",
              "aria-expanded": mf ? Of : void 0,
              onClick: () => {
                mf && kf((ff => !ff))
              },
              children: [Vf ? (0, zf.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, zf.jsx)(EE, {}), uf(yf ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : rf[0] ? (0, zf.jsx)("span", {
                className: "SmpStatusText",
                children: (0, zf.jsx)(Gn.d, {
                  text: rf[0].text
                })
              }, rf[0].id) : (0, zf.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: uf("smpShop:ready")
              }), mf && (0, zf.jsx)("small", {
                children: uf("smpShop:recentMessages", {
                  count: rf.length
                })
              })]
            }), Of && mf && (0, zf.jsx)("div", {
              className: "SmpStatusHistory",
              children: rf.map((ff => (0, zf.jsx)("div", {
                children: (0, zf.jsx)(Gn.d, {
                  text: ff.text
                })
              }, ff.id)))
            })]
          })
        })
      })
    }
    var sa = If(2439),
      Da = If(37419);
    const za = "\x1floadout";

    function ua(ff) {
      const tf = [];
      for (const If in ff) {
        const bf = ff[If].loadout;
        bf && tf.push({
          categoryKey: If,
          config: bf
        })
      }
      return tf.sort(((ff, tf) => Xa(ff.config) - Xa(tf.config)))
    }

    function Xa(ff) {
      return "gun" === ff.slot ? 0 : ff.tier
    }

    function oa(ff) {
      const tf = [];
      for (const If of (0, pn.n)(ff)) ff[If].loadout ? tf.includes(za) || tf.push(za) : tf.push(If);
      return tf
    }

    function Ca(ff, tf) {
      const If = [];
      for (const bf in ff) {
        const ef = ff[bf].loadout;
        (null === ef || void 0 === ef ? void 0 : ef.kind) === tf && If.push({
          key: bf,
          item: ff[bf],
          meta: ef
        })
      }
      return If.sort(((ff, tf) => {
        const If = Ua(ff.meta) - Ua(tf.meta);
        return 0 !== If ? If : ff.meta.free !== tf.meta.free ? ff.meta.free ? -1 : 1 : ff.key.localeCompare(tf.key)
      }))
    }
    const wa = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Ua(ff) {
      return "gun" === ff.kind ? wa.indexOf(ff.gunClass) : 0
    }
    const Ja = ["damage", "fireRate", "accuracy"];

    function ra(ff, tf) {
      var If, bf, ef;
      const Lf = Da.b[ff];
      if (!Lf) return null;
      const nf = {
        ...Lf,
        ...tf
      };
      return {
        damage: nf.damage * (null !== (If = nf.shotPelletCount) && void 0 !== If ? If : 1),
        fireRate: Ta(nf.fireRate, null !== (bf = nf.burstCount) && void 0 !== bf ? bf : 1, null !== (ef = nf.burstDelay) && void 0 !== ef ? ef : 0),
        accuracy: -(nf.altInaccuracyStanding + nf.altInaccuracyFromShot),
        clipSize: nf.clipSize
      }
    }

    function Ta(ff, tf, If) {
      return 6e4 * tf / (6e4 / ff + (tf - 1) * If)
    }

    function Oa(ff, tf, If, bf) {
      if ("accuracy" !== ff) return If <= 0 ? 1 : tf / If;
      const ef = Math.sqrt(-bf) - Math.sqrt(-If);
      return ef <= 0 ? 1 : 1 - (Math.sqrt(-tf) - Math.sqrt(-If)) / ef * .94
    }

    function ka(ff) {
      let {
        iconName: tf
      } = ff;
      return kf.gameBridge.lookup("isItemName", tf) ? (0, zf.jsx)(mn.c, {
        itemName: tf,
        amount: 1
      }) : (0, zf.jsx)(Ef.b, {
        name: tf,
        className: "2x"
      })
    }

    function Ka(ff) {
      let {
        currency: tf,
        className: If,
        iconRef: bf
      } = ff;
      return (0, zf.jsx)("span", {
        ref: bf,
        className: If,
        style: {
          color: tf.iconColour
        },
        children: (0, zf.jsx)(ka, {
          iconName: tf.icon
        })
      })
    }
    const la = {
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

    function Ba(ff) {
      let {
        entry: tf,
        stats: If,
        bars: bf,
        compared: ef,
        buy: Lf,
        canAfford: df,
        currency: sf
      } = ff;
      const {
        t: Df
      } = (0, af.B)(), {
        meta: uf
      } = tf;
      return (0, zf.jsxs)("div", {
        className: nf()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: uf.equipped,
          LoadoutCardLocked: !uf.unlocked
        }),
        children: [!uf.unlocked && (0, zf.jsx)(Ef.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, zf.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, zf.jsx)(mn.c, {
            itemName: uf.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, zf.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, zf.jsx)("b", {
            children: tf.key
          }), (0, zf.jsxs)("small", {
            children: [Df(la[uf.gunClass]), If && (0, zf.jsxs)(zf.Fragment, {
              children: [" \xb7 ", Df("loadoutShop:rounds", {
                count: If.clipSize
              })]
            })]
          })]
        }), If && bf && (0, zf.jsx)("div", {
          className: "LoadoutStats",
          children: Ja.map((ff => {
            const tf = ef ? function(ff, tf) {
              const If = Math.max(Math.abs(ff), Math.abs(tf), 1);
              return Math.abs(ff - tf) / If < .05 ? null : ff > tf ? "better" : "worse"
            }(If[ff], ef[ff]) : null;
            return (0, zf.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, zf.jsx)("span", {
                children: Df(`loadoutShop:${ff}`)
              }), (0, zf.jsx)("div", {
                className: "LoadoutBar",
                children: (0, zf.jsx)("i", {
                  className: nf()({
                    LoadoutBarBetter: "better" === tf,
                    LoadoutBarWorse: "worse" === tf
                  }),
                  style: {
                    width: 100 * bf[ff] + "%"
                  }
                })
              })]
            }, ff)
          }))
        }), (0, zf.jsx)(Ya, {
          entry: tf,
          buy: Lf,
          canAfford: df,
          currency: sf
        })]
      })
    }

    function Qa(ff) {
      let {
        entry: tf,
        buy: If,
        canAfford: bf,
        currency: ef
      } = ff;
      const {
        meta: Lf
      } = tf;
      return (0, zf.jsxs)("div", {
        className: nf()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Lf.equipped,
          LoadoutCardLocked: !Lf.unlocked
        }),
        children: [!Lf.unlocked && (0, zf.jsx)(Ef.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, zf.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, zf.jsx)(Ef.b, {
            name: Lf.icon
          })
        }), (0, zf.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, zf.jsx)("b", {
            children: tf.key
          }), (0, zf.jsx)("small", {
            children: Lf.description
          })]
        }), (0, zf.jsx)(Ya, {
          entry: tf,
          buy: If,
          canAfford: bf,
          currency: ef
        })]
      })
    }

    function Ya(ff) {
      let {
        entry: tf,
        buy: If,
        canAfford: bf,
        currency: ef
      } = ff;
      const {
        t: Lf
      } = (0, af.B)(), {
        meta: df,
        item: Df
      } = tf, uf = () => {
        If(tf.key, Df)
      };
      return (0, zf.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [df.equipped && (0, zf.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, zf.jsx)(Ef.b, {
            name: "check"
          }), Lf("loadoutShop:equipped")]
        }), df.unlocked && !df.equipped && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)("span", {
            className: "LoadoutCardState",
            children: df.free ? Lf("loadoutShop:free") : Lf("loadoutShop:owned")
          }), (0, zf.jsx)(sf.i, {
            className: "LoadoutCardButton",
            disabled: !bf,
            onClick: uf,
            children: Lf("loadoutShop:equip")
          })]
        }), !df.unlocked && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsxs)("span", {
            className: nf()("LoadoutPrice", {
              LoadoutPriceShort: !bf
            }),
            children: [ef && (0, zf.jsx)(Ka, {
              currency: ef,
              className: "LoadoutPriceIcon"
            }), Df.cost]
          }), (0, zf.jsx)(sf.q, {
            className: "LoadoutCardButton",
            disabled: !bf,
            onClick: uf,
            children: Lf("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Aa(ff) {
      let {
        shopInfo: tf,
        selectedCategoryKey: If,
        selectCategory: ef,
        buy: Lf,
        canAfford: nf,
        currencyAmounts: Ef
      } = ff;
      const {
        t: df
      } = (0, af.B)(), sf = ua(tf), {
        loadout: Df,
        items: uf
      } = tf[If], Xf = ff => nf(ff, (0, Rn.d)(ff, null)), of = {
        buy: (ff, tf) => {
          Xf(tf) && Lf(ff, tf)
        },
        affordable: Xf,
        currencyAmounts: Ef
      };
      return (0, zf.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, zf.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, zf.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, zf.jsx)("h2", {
              children: df("loadoutShop:title")
            }), (0, zf.jsx)("p", {
              children: df("loadoutShop:subtitle")
            })]
          }), (0, zf.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: sf.map((ff => {
              var Lf, nf;
              const {
                config: af
              } = ff;
              return (0, zf.jsxs)(bf.Fragment, {
                children: ["perk" === af.slot && (0, zf.jsx)(Va, {
                  points: af.points,
                  reached: (null !== (Lf = null === Ef || void 0 === Ef || null === (nf = Ef[af.pointsCurrency]) || void 0 === nf ? void 0 : nf.amount) && void 0 !== Lf ? Lf : 0) >= af.points
                }), (0, zf.jsx)(ja, {
                  slot: ff,
                  items: tf[ff.categoryKey].items,
                  selected: ff.categoryKey === If,
                  onClick: () => {
                    ef(ff.categoryKey)
                  }
                })]
              }, ff.categoryKey)
            }))
          }), (0, zf.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Df || void 0 === Df ? void 0 : Df.slot) && (0, zf.jsx)(Pa, {
              items: uf,
              ...of
            }), "perk" === (null === Df || void 0 === Df ? void 0 : Df.slot) && (0, zf.jsxs)(zf.Fragment, {
              children: [(0, zf.jsx)("p", {
                className: "LoadoutPickerNote",
                children: df("loadoutShop:tierPicker", {
                  tier: Df.tier,
                  points: Df.points
                })
              }), (0, zf.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Ca(uf, "perk").map((ff => (0, zf.jsx)(Qa, {
                  entry: ff,
                  buy: of.buy,
                  canAfford: Xf(ff.item),
                  currency: Sa(Ef, ff.item)
                }, ff.key)))
              })]
            })]
          })]
        })
      })
    }

    function Sa(ff, tf) {
      return tf.currency ? null === ff || void 0 === ff ? void 0 : ff[tf.currency] : void 0
    }

    function Va(ff) {
      let {
        points: tf,
        reached: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return (0, zf.jsxs)("div", {
        className: nf()("LoadoutStep", {
          LoadoutStepReached: If
        }),
        title: bf("loadoutShop:pointsTooltip", {
          points: tf
        }),
        children: [(0, zf.jsx)(Ef.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, zf.jsxs)("span", {
          children: [If && (0, zf.jsx)(Ef.b, {
            name: "check"
          }), bf("loadoutShop:points", {
            points: tf
          })]
        })]
      })
    }

    function ja(ff) {
      let {
        slot: tf,
        items: If,
        selected: bf,
        onClick: ef
      } = ff;
      const {
        t: Lf
      } = (0, af.B)(), {
        config: df
      } = tf, sf = "gun" === df.slot ? Ra(Ca(If, "gun")) : Ra(Ca(If, "perk")), Df = "gun" === df.slot ? Lf("loadoutShop:gun") : Lf("loadoutShop:tier", {
        tier: df.tier
      });
      return (0, zf.jsxs)("button", {
        type: "button",
        className: nf()("LoadoutSlot", {
          LoadoutSlotSelected: bf,
          LoadoutSlotEmpty: !sf
        }),
        "data-pad-tab": !0,
        "data-pad-selected": bf ? "true" : void 0,
        "aria-pressed": bf,
        onClick: ef,
        children: [(0, zf.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === sf || void 0 === sf ? void 0 : sf.meta.kind) && (0, zf.jsx)(mn.c, {
            itemName: sf.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === sf || void 0 === sf ? void 0 : sf.meta.kind) && (0, zf.jsx)(Ef.b, {
            name: sf.meta.icon
          }), !sf && (0, zf.jsx)(Ef.b, {
            name: "plus"
          })]
        }), (0, zf.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, zf.jsx)("small", {
            children: Df
          }), (0, zf.jsx)("b", {
            children: sf ? sf.key : Lf("gun" === df.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Ra(ff) {
      var tf;
      return null !== (tf = ff.find((ff => ff.meta.equipped))) && void 0 !== tf ? tf : null
    }

    function Pa(ff) {
      let {
        items: tf,
        buy: If,
        affordable: bf,
        currencyAmounts: ef
      } = ff;
      const {
        t: Lf
      } = (0, af.B)(), nf = Ca(tf, "gun"), Ef = Ra(nf), df = {};
      for (const {
          meta: af
        }
        of nf) {
        const ff = sa.d.get(`${af.gun}GunStats`),
          tf = ra(af.gun, ff);
        tf && (df[af.gun] = tf)
      }
      const sf = function(ff) {
          const tf = {},
            If = {};
          for (const ef of Ja) {
            tf[ef] = -1 / 0, If[ef] = 1 / 0;
            for (const bf in ff) tf[ef] = Math.max(tf[ef], ff[bf][ef]), If[ef] = Math.min(If[ef], ff[bf][ef])
          }
          const bf = {};
          for (const ef in ff) {
            bf[ef] = {};
            for (const Lf of Ja) bf[ef][Lf] = Math.max(.06, Oa(Lf, ff[ef][Lf], tf[Lf], If[Lf]))
          }
          return bf
        }(df),
        Df = Ef ? df[Ef.meta.gun] : void 0,
        [uf, Xf] = Lf("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, zf.jsxs)(zf.Fragment, {
        children: [Ef && (0, zf.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [uf, (0, zf.jsx)("b", {
            className: "LoadoutGold",
            children: Ef.key
          }), Xf]
        }), (0, zf.jsx)("div", {
          className: "LoadoutGunGrid",
          children: nf.map((ff => (0, zf.jsx)(Ba, {
            entry: ff,
            stats: df[ff.meta.gun],
            bars: sf[ff.meta.gun],
            compared: ff.meta.equipped ? void 0 : Df,
            buy: If,
            canAfford: bf(ff.item),
            currency: Sa(ef, ff.item)
          }, ff.key)))
        })]
      })
    }
    var ya = If(2142);
    const ma = (0, bf.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var ha = If(5719),
      va = If(37421);

    function Na(ff, tf, If) {
      const bf = ff.filter((ff => ff !== tf));
      return bf.splice(If, 0, tf), bf
    }

    function Ga(ff, tf) {
      return ff.length === tf.length && ff.every(((ff, If) => ff === tf[If]))
    }
    var Za = If(37430);

    function xa(ff) {
      let {
        count: tf,
        max: If,
        canReset: ef,
        onReset: Lf,
        onDone: df
      } = ff;
      const {
        t: sf
      } = (0, af.B)(), [Df, uf] = (0, bf.useState)(!1);
      return (0, bf.useEffect)((() => {
        if (!Df) return;
        const ff = window.setTimeout((() => {
          uf(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ff)
        }
      }), [Df]), (0, zf.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, zf.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: sf("bedwarsShop:editing")
        }), (0, zf.jsxs)("span", {
          className: nf()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: tf >= If
          }),
          title: sf("bedwarsShop:pinnedCount", {
            pinned: tf,
            max: If
          }),
          children: [(0, zf.jsx)(Ef.b, {
            name: "thumbs-up"
          }), tf, "/", If]
        }), (0, zf.jsxs)("button", {
          type: "button",
          className: nf()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Df
          }),
          disabled: !ef,
          "aria-label": sf("bedwarsShop:resetQuickBuy"),
          title: sf("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Df ? (uf(!1), Lf()) : uf(!0)
          },
          children: [(0, zf.jsx)(Ef.b, {
            name: "rotate-left"
          }), Df && sf("bedwarsShop:resetConfirm")]
        }), (0, zf.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: df,
          children: [(0, zf.jsx)(Ef.b, {
            name: "check"
          }), sf("bedwarsShop:done")]
        })]
      })
    }
    var ia = If(37438);

    function Ma(ff) {
      let {
        item: tf,
        state: If,
        currency: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)();
      if ("done" === If || "lost" === If) {
        var Lf;
        const ff = null === (Lf = tf.bedwars) || void 0 === Lf ? void 0 : Lf.tiers,
          bf = void 0 !== ff && ff.owned >= ff.total;
        return (0, zf.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, zf.jsx)(Ef.b, {
            name: "done" === If ? "check" : "xmark"
          }), bf && ef("bedwarsShop:max"), !bf && tf.buyButtonText && (0, zf.jsx)(Gn.d, {
            text: tf.buyButtonText
          })]
        })
      }
      return (0, zf.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [bf && (0, zf.jsx)(Ka, {
          currency: bf,
          className: "BedwarsTilePriceIcon"
        }), (0, zf.jsx)("b", {
          children: (0, Rn.d)(tf, null)
        }), "short" === If && (0, zf.jsx)(Ef.b, {
          name: "lock"
        })]
      })
    }

    function Wa(ff) {
      var tf;
      let {
        item: If
      } = ff;
      return (0, zf.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, zf.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [If.image && (0, zf.jsx)(vn, {
            item: If
          }), (null !== (tf = If.amount) && void 0 !== tf ? tf : 0) > 1 && (0, zf.jsx)("b", {
            className: "BedwarsTileAmount",
            children: If.amount
          })]
        })
      })
    }

    function qa(ff) {
      var tf, If, ef, Lf, df;
      let {
        itemKey: sf,
        keyCode: Df,
        touch: uf,
        item: Xf,
        state: of,
        currency: Cf,
        waiting: wf,
        actions: Uf
      } = ff;
      const {
        t: Jf
      } = (0, af.B)(), rf = (0, bf.useRef)(null), Tf = (0, bf.useRef)({
        itemKey: sf,
        state: of,
        actions: Uf
      });
      Tf.current = {
        itemKey: sf,
        state: of,
        actions: Uf
      };
      const Of = (0, bf.useRef)(null),
        kf = (0, bf.useRef)(0),
        Kf = (0, bf.useRef)(0),
        lf = (0, bf.useRef)(null),
        Bf = (0, bf.useRef)(!1),
        Qf = !0 === (null === (tf = Xf.bedwars) || void 0 === tf ? void 0 : tf.stackable),
        Yf = null === (If = Xf.bedwars) || void 0 === If ? void 0 : If.board,
        Af = () => {
          var ff, tf;
          window.clearTimeout(kf.current), window.clearInterval(Kf.current), null === (ff = lf.current) || void 0 === ff || ff.abort(), lf.current = null, Of.current = null, null === (tf = rf.current) || void 0 === tf || tf.classList.remove("BedwarsTileHolding")
        };
      (0, bf.useEffect)((() => Af), []);
      return (0, zf.jsxs)("button", {
        ref: rf,
        type: "button",
        className: nf()("BedwarsTile", `BedwarsTile-${of}`),
        "data-key-code": null !== Df && void 0 !== Df ? Df : void 0,
        "aria-disabled": "done" === of || "lost" === of || void 0,
        "data-pad-repeat": null !== (ef = (0, Wn.e)(Xf)) && void 0 !== ef ? ef : void 0,
        "data-pad-repeat-wait": wf || void 0,
        onPointerDown: ff => {
          if (ff.button > 0 || (0, Mn.p)(ff.nativeEvent)) return;
          Af(), Bf.current = !1, Of.current = {
            x: ff.clientX,
            y: ff.clientY
          };
          const tf = "mouse" !== ff.pointerType;
          kf.current = window.setTimeout((() => {
            (ff => {
              const tf = rf.current;
              if (!Of.current || !tf) return;
              const If = Qf && "buy" === Tf.current.state;
              if ((If || ff) && (Bf.current = !0, ff && Tf.current.actions.showTip(Tf.current.itemKey, tf), If && Tf.current.actions.attempt(Tf.current.itemKey, tf, !1))) {
                tf.classList.add("BedwarsTileHolding");
                const ff = new AbortController;
                window.addEventListener("pointerdown", Af, {
                  capture: !0,
                  signal: ff.signal
                }), window.addEventListener("blur", Af, {
                  signal: ff.signal
                }), document.addEventListener("visibilitychange", Af, {
                  signal: ff.signal
                }), lf.current = ff;
                let If = 0;
                Kf.current = window.setInterval((() => {
                  (++If > 16 || !Tf.current.actions.attempt(Tf.current.itemKey, tf, !0)) && Af()
                }), 250)
              }
            })(tf)
          }), 380)
        },
        onPointerMove: ff => {
          const tf = Of.current;
          !tf || Bf.current || (0, Yn.b)(tf, ff) || window.clearTimeout(kf.current)
        },
        onPointerUp: Af,
        onPointerCancel: Af,
        onPointerLeave: ff => {
          Af(), "mouse" === ff.pointerType && Uf.showTip(null, null)
        },
        onPointerEnter: ff => {
          "mouse" === ff.pointerType && rf.current && Uf.showTip(sf, rf.current)
        },
        onContextMenu: ff => {
          ff.preventDefault()
        },
        onClick: ff => {
          const tf = Bf.current && ff.detail > 0;
          ff.detail > 0 && (Bf.current = !1), tf || rf.current && Uf.attempt(sf, rf.current, !1)
        },
        children: [(Df || uf || Xf.badge) && (0, zf.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Df && (0, zf.jsx)(Te.b, {
            keyCode: Df,
            padHidesKey: !0
          }), uf && (0, zf.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ff => {
              ff.stopPropagation()
            },
            onClick: ff => {
              ff.stopPropagation(), Uf.showTip(sf, rf.current)
            },
            children: (0, zf.jsx)(Ef.b, {
              name: "circle-info"
            })
          }), Xf.badge && (0, zf.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, zf.jsx)(Gn.d, {
              text: Xf.badge.text
            })
          })]
        }), (null === (Lf = Xf.bedwars) || void 0 === Lf ? void 0 : Lf.tiers) && (0, zf.jsx)(ia.b, {
          owned: Xf.bedwars.tiers.owned,
          total: Xf.bedwars.tiers.total
        }), (0, zf.jsx)(Wa, {
          item: Xf
        }), (0, zf.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Yf && Jf(`bedwarsShop:${Yf}`), !Yf && (0, zf.jsx)(Gn.d, {
            text: null !== (df = Xf.customTitle) && void 0 !== df ? df : sf
          })]
        }), Yf && (0, zf.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, zf.jsx)(Gn.d, {
            text: Xf.description
          })
        }), (0, zf.jsx)(Ma, {
          item: Xf,
          state: of,
          currency: Cf
        })]
      })
    }

    function ga(ff) {
      ff.animate([{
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

    function pa(ff) {
      var tf, If;
      let {
        itemKey: bf,
        item: ef,
        className: Lf,
        corner: Ef,
        extra: af,
        bar: df,
        ...sf
      } = ff;
      return (0, zf.jsxs)("button", {
        type: "button",
        className: nf()("BedwarsTile", "BedwarsEditTile", Lf),
        onContextMenu: ff => {
          ff.preventDefault()
        },
        ...sf,
        children: [(0, zf.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Ef
        }), af, (null === (tf = ef.bedwars) || void 0 === tf ? void 0 : tf.tiers) && (0, zf.jsx)(ia.b, {
          owned: ef.bedwars.tiers.owned,
          total: ef.bedwars.tiers.total
        }), (0, zf.jsx)(Wa, {
          item: ef
        }), (0, zf.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, zf.jsx)(Gn.d, {
            text: null !== (If = ef.customTitle) && void 0 !== If ? If : bf
          })
        }), df]
      })
    }

    function Fa(ff) {
      let {
        shopInfo: tf,
        categoryKey: If,
        editable: ef,
        draft: Lf,
        setDraft: df,
        touch: sf,
        tileStateOf: Df,
        currencyOf: uf,
        keyCodes: Xf
      } = ff;
      const {
        t: of
      } = (0, af.B)(), Cf = ef.maxPins, [wf, Uf] = (0, bf.useState)(null), Jf = null !== wf && Lf.includes(wf) ? wf : null, rf = function(ff) {
        const [tf, If] = (0, bf.useState)(null), ef = (0, bf.useRef)(null), Lf = (0, bf.useRef)(null), nf = (0, bf.useRef)(!1), Ef = (0, bf.useRef)(ff);
        return Ef.current = ff, (0, bf.useEffect)((() => () => {
          var ff;
          null === (ff = Lf.current) || void 0 === ff || ff.abort()
        }), []), {
          dragging: tf,
          ghostRef: ef,
          onPointerDown: (ff, tf) => {
            var bf;
            if (nf.current = !1, tf.button > 0 || (0, Mn.p)(tf.nativeEvent)) return;
            null === (bf = Lf.current) || void 0 === bf || bf.abort();
            const af = new AbortController;
            Lf.current = af;
            const df = {
                x: tf.clientX,
                y: tf.clientY
              },
              sf = tf.pointerId;
            let Df = !1;
            window.addEventListener("pointermove", (tf => {
              if (tf.pointerId !== sf || !Df && (0, Yn.b)(df, tf)) return;
              Df || (Df = !0, If({
                pin: ff,
                x: tf.clientX,
                y: tf.clientY
              }));
              const bf = ef.current;
              bf && (bf.style.left = `${tf.clientX}px`, bf.style.top = `${tf.clientY}px`), Ef.current(ff, tf.clientX, tf.clientY)
            }), {
              signal: af.signal
            });
            const zf = ff => {
              ff.pointerId === sf && (af.abort(), Df && (nf.current = !0, If(null)))
            };
            window.addEventListener("pointerup", zf, {
              signal: af.signal
            }), window.addEventListener("pointercancel", zf, {
              signal: af.signal
            })
          },
          endsDrag: () => {
            const ff = nf.current;
            return nf.current = !1, ff
          }
        }
      }(((ff, tf, If) => {
        var bf;
        const ef = null === (bf = document.elementFromPoint(tf, If)) || void 0 === bf ? void 0 : bf.closest("[data-qb-slot]"),
          nf = ef ? Math.min(Number(ef.dataset.qbSlot), Lf.length - 1) : -1; - 1 !== nf && Lf[nf] !== ff && df(Na(Lf, ff, nf))
      })), Tf = tf[If].items;
      if (If !== ef.categoryKey) return (0, zf.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, va.E)(Tf).map((ff => {
          var tf;
          const If = Tf[ff],
            bf = null === (tf = If.bedwars) || void 0 === tf ? void 0 : tf.pin,
            ef = void 0 !== bf && Lf.includes(bf);
          return (0, zf.jsx)(pa, {
            itemKey: ff,
            item: If,
            className: nf()({
              BedwarsEditTilePinned: ef,
              BedwarsEditTileOff: void 0 === bf || !ef && Lf.length >= Cf
            }),
            "aria-disabled": void 0 === bf || void 0,
            "aria-pressed": ef,
            corner: null,
            bar: (0, zf.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, zf.jsx)(Ef.b, {
                name: ef ? "check" : "plus"
              }), of(ef ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ff => {
              const tf = void 0 === bf ? null : function(ff, tf, If) {
                return ff.includes(tf) ? ff.filter((ff => ff !== tf)) : ff.length < If ? [...ff, tf] : null
              }(Lf, bf, Cf);
              tf ? df(tf) : ga(ff.currentTarget)
            }
          }, ff)
        }))
      });
      const Of = function(ff) {
          const tf = new Map;
          for (const {
              categoryKey: bf,
              tab: ef
            }
            of(0, va.l)(ff)) {
            if (null === ef || "quickBuy" === ef) continue;
            const Lf = ff[bf].items;
            for (const ff in Lf) {
              var If;
              const ef = null === (If = Lf[ff].bedwars) || void 0 === If ? void 0 : If.pin;
              void 0 === ef || tf.has(ef) || tf.set(ef, {
                categoryKey: bf,
                itemKey: ff
              })
            }
          }
          return tf
        }(tf),
        kf = Lf.flatMap((ff => {
          const If = Of.get(ff);
          return If ? [{
            pin: ff,
            ...If,
            item: tf[If.categoryKey].items[If.itemKey]
          }] : []
        })),
        Kf = function(ff) {
          return (0, va.E)(ff).filter((tf => {
            var If;
            return void 0 === (null === (If = ff[tf].bedwars) || void 0 === If ? void 0 : If.pin)
          }))
        }(Tf),
        lf = Math.max(0, Cf - kf.length),
        Bf = rf.dragging && Of.get(rf.dragging.pin),
        Qf = ff => {
          null !== Jf && df(Na(Lf, Jf, Math.min(ff, Lf.length - 1))), Uf(null)
        };
      return (0, zf.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [kf.map(((ff, tf) => {
          var If, bf;
          let {
            pin: ef,
            itemKey: af,
            item: Cf
          } = ff;
          const wf = sf ? null : null !== (If = Xf[tf]) && void 0 !== If ? If : null;
          return (0, zf.jsx)(pa, {
            itemKey: af,
            item: Cf,
            className: nf()("BedwarsEditTileMovable", `BedwarsTile-${Df(Cf)}`, {
              BedwarsEditTileSelected: Jf === ef,
              BedwarsEditTileDragging: (null === (bf = rf.dragging) || void 0 === bf ? void 0 : bf.pin) === ef
            }),
            "data-qb-slot": tf,
            "data-pad-key": `quickBuy-${ef}`,
            "aria-pressed": Jf === ef,
            corner: (0, zf.jsxs)(zf.Fragment, {
              children: [wf && (0, zf.jsx)(Te.b, {
                keyCode: wf,
                padHidesKey: !0
              }), sf && (0, zf.jsx)(Ef.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, zf.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": of("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ff => {
                ff.stopPropagation()
              },
              onClick: ff => {
                ff.stopPropagation(), Uf(null), df(Lf.filter((ff => ff !== ef)))
              },
              children: (0, zf.jsx)(Ef.b, {
                name: "xmark"
              })
            }),
            bar: (0, zf.jsx)(Ma, {
              item: Cf,
              state: Df(Cf),
              currency: uf(Cf)
            }),
            onPointerDown: ff => {
              rf.onPointerDown(ef, ff)
            },
            onClick: () => {
              rf.endsDrag() || (null === Jf || Jf === ef ? Uf(Jf === ef ? null : ef) : Qf(tf))
            }
          }, ef)
        })), Kf.map(((ff, tf) => {
          var If;
          const bf = Tf[ff],
            ef = sf ? null : null !== (If = Xf[kf.length + tf]) && void 0 !== If ? If : null;
          return (0, zf.jsx)(pa, {
            itemKey: ff,
            item: bf,
            className: nf()("BedwarsEditTileLocked", `BedwarsTile-${Df(bf)}`),
            "data-qb-slot": kf.length + tf,
            title: of("bedwarsShop:luckyLocked"),
            corner: (0, zf.jsxs)(zf.Fragment, {
              children: [ef && (0, zf.jsx)(Te.b, {
                keyCode: ef,
                padHidesKey: !0
              }), bf.badge && (0, zf.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, zf.jsx)(Gn.d, {
                  text: bf.badge.text
                })
              })]
            }),
            extra: (0, zf.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, zf.jsx)(Ef.b, {
                name: "lock"
              })
            }),
            bar: (0, zf.jsx)(Ma, {
              item: bf,
              state: Df(bf),
              currency: uf(bf)
            }),
            onClick: ff => {
              null === Jf ? ga(ff.currentTarget) : Qf(Lf.length - 1)
            }
          }, ff)
        })), Array.from({
          length: lf
        }, ((ff, tf) => (0, zf.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": kf.length + Kf.length + tf,
          children: (0, zf.jsx)(Ef.b, {
            name: "plus"
          })
        }, tf))), rf.dragging && Bf && (0, zf.jsx)("span", {
          ref: rf.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: rf.dragging.x,
            top: rf.dragging.y
          },
          children: (0, zf.jsx)(vn, {
            item: tf[Bf.categoryKey].items[Bf.itemKey]
          })
        })]
      })
    }
    var Ha = If(2441);
    const fd = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      td = new Map([
        [Ha.i, "shield-halved"],
        [Ha.j, "gavel"],
        [Ha.n, "hammer"]
      ]);

    function Id(ff) {
      let {
        tabs: tf,
        labels: If,
        named: bf,
        selectedCategoryKey: ef,
        selectCategory: Lf,
        quickBuyDot: sf,
        disabled: Df,
        editKey: uf,
        manageLobby: Xf
      } = ff;
      const {
        t: of
      } = (0, af.B)();
      return (0, zf.jsxs)("nav", {
        className: nf()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: bf
        }),
        "data-pad-tabs": "2",
        children: [tf.map(((ff, tf) => {
          var af;
          const {
            categoryKey: uf,
            tab: Xf
          } = ff, of = uf === ef, Cf = If[tf];
          return (0, zf.jsxs)("button", {
            type: "button",
            className: nf()("BedwarsShopTab", {
              BedwarsShopTabSelected: of
            }),
            "aria-label": bf ? void 0 : Cf,
            title: bf ? void 0 : Cf,
            "aria-pressed": of,
            disabled: Df(ff),
            "data-pad-tab": !0,
            "data-pad-selected": of ? "true" : void 0,
            "data-pad-default-focus": of && (0, Wn.h)(uf) || void 0,
            onClick: () => {
              Lf(uf)
            },
            children: [(0, zf.jsx)(Ef.b, {
              name: null === Xf ? null !== (af = td.get(uf)) && void 0 !== af ? af : "list" : fd[Xf]
            }), bf && (0, zf.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Cf
            }), "quickBuy" === Xf && !of && sf && (0, zf.jsx)(df.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, uf)
        })), uf && (0, zf.jsx)("button", {
          type: "button",
          className: nf()("BedwarsShopTab", {
            BedwarsShopTabSelected: uf.editing
          }),
          "aria-label": of(uf.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: of(uf.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": uf.editing,
          disabled: uf.disabled,
          onClick: uf.toggle,
          children: (0, zf.jsx)(Ef.b, {
            name: uf.editing ? "check" : "pen"
          })
        }), Xf && (0, zf.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": of("lobbyManageEntry:manageLobby"),
          title: of("lobbyManageEntry:manageLobby"),
          onClick: Xf,
          "data-pad-destructive": !0,
          children: (0, zf.jsx)(Ef.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function bd(ff) {
      var tf;
      const If = function(ff) {
          var tf;
          const If = (0, va.l)(ff).find((ff => {
              let {
                tab: tf
              } = ff;
              return "quickBuy" === tf
            })),
            bf = If && (null === (tf = ff[If.categoryKey].bedwars) || void 0 === tf ? void 0 : tf.quickBuy);
          return If && bf ? {
            categoryKey: If.categoryKey,
            ...bf
          } : null
        }(ff),
        [ef, Lf] = (0, bf.useState)(null),
        nf = (0, bf.useRef)(ef);
      nf.current = ef;
      const Ef = null === If || void 0 === If ? void 0 : If.pins,
        af = (0, bf.useRef)(Ef);
      af.current = Ef;
      const [df, sf] = (0, bf.useState)(null), Df = () => {
        var ff;
        const tf = nf.current;
        if (!tf) return null;
        const If = null !== (ff = af.current) && void 0 !== ff ? ff : tf.from;
        return Ga(tf.pins, tf.from) || Ga(tf.pins, If) ? null : (kf.gameBridge.send("saveBedwarsQuickBuy", {
          pins: tf.pins
        }), If)
      }, zf = () => {
        const ff = Df();
        ff && sf(ff), Lf(null)
      }, uf = null !== If;
      (0, bf.useEffect)((() => {
        !uf && nf.current && zf()
      }), [uf]), (0, bf.useEffect)((() => () => {
        Df()
      }), []);
      const Xf = null !== df && void 0 !== Ef && Ga(Ef, df);
      return df && !Xf && sf(null), {
        editable: If,
        saving: Xf,
        draft: null !== (tf = null === ef || void 0 === ef ? void 0 : ef.pins) && void 0 !== tf ? tf : null,
        setDraft: ff => {
          Lf((tf => tf && {
            from: tf.from,
            pins: ff
          }))
        },
        start: () => {
          If && Lf({
            from: If.pins,
            pins: [...If.pins]
          })
        },
        finish: zf
      }
    }

    function ed(ff) {
      let {
        scrollerRef: tf
      } = ff;
      const If = (0, bf.useRef)(null),
        ef = (0, bf.useRef)(null);
      (0, bf.useEffect)((() => {
        const ff = tf.current,
          bf = If.current,
          Lf = ef.current;
        if (!ff || !bf || !Lf) return;
        const nf = () => {
          const tf = ff.clientHeight / Math.max(1, ff.scrollHeight);
          bf.classList.toggle("BedwarsShopScrollbarIdle", ff.scrollHeight - ff.clientHeight <= 1);
          const If = Math.max(28, Math.round(bf.clientHeight * Math.min(1, tf))),
            ef = Math.max(1, ff.scrollHeight - ff.clientHeight);
          Lf.style.height = `${If}px`, Lf.style.transform = `translateY(${Math.round((bf.clientHeight-If)*ff.scrollTop/ef)}px)`
        };
        nf(), ff.addEventListener("scroll", nf, {
          passive: !0
        });
        const Ef = new ResizeObserver(nf);
        return Ef.observe(ff), ff.firstElementChild && Ef.observe(ff.firstElementChild), () => {
          ff.removeEventListener("scroll", nf), Ef.disconnect()
        }
      }), [tf]);
      return (0, zf.jsx)("div", {
        ref: If,
        className: "BedwarsShopScrollbar",
        onPointerDown: ff => {
          const If = tf.current,
            bf = ef.current;
          if (!If || !bf || ff.target !== ff.currentTarget) return;
          const Lf = ff.clientY < bf.getBoundingClientRect().top;
          If.scrollBy({
            top: (Lf ? -1 : 1) * If.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, zf.jsx)("div", {
          ref: ef,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ff => {
            const bf = tf.current,
              Lf = If.current,
              nf = ef.current;
            if (!bf || !Lf || !nf) return;
            ff.preventDefault(), ff.stopPropagation(), nf.setPointerCapture(ff.pointerId);
            const Ef = ff.clientY,
              af = bf.scrollTop,
              df = (bf.scrollHeight - bf.clientHeight) / Math.max(1, Lf.clientHeight - nf.offsetHeight),
              sf = ff => {
                bf.scrollTop = af + (ff.clientY - Ef) * df
              },
              Df = () => {
                nf.removeEventListener("pointermove", sf), nf.removeEventListener("pointerup", Df), nf.removeEventListener("pointercancel", Df)
              };
            nf.addEventListener("pointermove", sf), nf.addEventListener("pointerup", Df), nf.addEventListener("pointercancel", Df)
          }
        })
      })
    }
    var Ld = If(37455),
      nd = If(37443),
      Ed = If(37446);

    function dd(ff) {
      let {
        currencyAmounts: tf,
        fx: If,
        onFxEnd: bf
      } = ff;
      return (0, zf.jsx)("div", {
        className: "BedwarsShopWallet",
        children: tf && cd(Object.keys(tf)).map((ff => {
          const ef = tf[ff];
          return ef.hidden ? null : (0, zf.jsx)(sd, {
            currency: ff,
            info: ef,
            fx: If.filter((tf => tf.currency === ff)),
            onFxEnd: bf
          }, ff)
        }))
      })
    }

    function cd(ff) {
      const tf = ff => {
        const tf = Ed.b.indexOf(ff);
        return -1 === tf ? Ed.b.length : tf
      };
      return [...ff].sort(((ff, If) => tf(ff) - tf(If)))
    }

    function sd(ff) {
      var tf;
      let {
        currency: If,
        info: ef,
        fx: Lf,
        onFxEnd: Ef
      } = ff;
      const af = (0, bf.useRef)(null),
        df = (0, bf.useRef)(null);
      (0, nd.e)(If, df);
      const sf = (0, nd.h)(If, ef.amount),
        Df = null === (tf = Lf.findLast((ff => null === ff.amount))) || void 0 === tf ? void 0 : tf.id;
      return (0, bf.useEffect)((() => {
        var ff;
        void 0 !== Df && (null === (ff = af.current) || void 0 === ff || ff.animate([{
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
      }), [Df]), (0, zf.jsxs)("span", {
        ref: af,
        className: nf()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === sf
        }),
        title: If,
        children: [(0, zf.jsx)(Ka, {
          currency: ef,
          className: "BedwarsShopChipIcon",
          iconRef: df
        }), (0, zf.jsx)("b", {
          children: (0, Ld.b)(sf, 4)
        }), Lf.map((ff => (0, zf.jsx)("i", {
          className: null === ff.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Ef(ff.id)
          },
          children: null !== ff.amount && `-${ff.amount}`
        }, ff.id)))]
      })
    }
    const Dd = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let zd = !1;

    function ud() {
      return !zd
    }
    const Xd = ["upgrades", "luckyUpgrades"],
      od = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Cd(ff) {
      var tf, If, ef;
      const {
        shopInfo: Lf,
        selectedCategoryKey: Ef,
        selectCategory: df,
        canAfford: sf,
        currencyAmounts: uf,
        awaitingPurchase: Xf,
        message: of,
        renderCategoryRows: Cf,
        manageLobby: wf
      } = ff, {
        t: Uf
      } = (0, af.B)(), {
        isTouchScreen: Jf
      } = (0, Af.m)(["isTouchScreen"]), rf = !0 === (null === (tf = (0, Za.g)()) || void 0 === tf ? void 0 : tf.goldDot), Tf = (0, bf.useContext)(ma), Of = (0, db.k)(Df.l) ? va.e : va.i, kf = (0, va.z)(Lf, Of), Kf = kf > Of.maxRows, lf = (0, bf.useRef)(null), Bf = (0, bf.useRef)(0), [Qf, Yf] = (0, bf.useState)(null), [Sf, Vf] = (0, bf.useState)([]), [jf, Rf] = (0, bf.useState)([]), Pf = bd(Lf), yf = Pf.draft, mf = (0, va.l)(Lf), hf = (0, bf.useRef)(null), vf = mf.map((ff => {
        var tf;
        let {
          categoryKey: If,
          tab: bf
        } = ff;
        return Uf(null === bf ? null !== (tf = Lf[If].customTitle) && void 0 !== tf ? tf : If : `bedwarsShop:${bf}`)
      })), Nf = function(ff, tf) {
        const [If, ef] = (0, bf.useState)(""), [Lf, nf] = (0, bf.useState)("measureIcons"), Ef = (0, bf.useRef)(0);
        return (0, bf.useLayoutEffect)((() => {
          const tf = ff.current,
            If = null === tf || void 0 === tf ? void 0 : tf.querySelector(".BedwarsShopWallet");
          if (!tf || !If) return;
          const bf = new ResizeObserver((() => {
            ef(`${tf.offsetWidth}:${If.offsetWidth}`)
          }));
          return bf.observe(tf), bf.observe(If), () => {
            bf.disconnect()
          }
        }), [ff]), (0, bf.useLayoutEffect)((() => {
          nf("measureIcons")
        }), [If, tf]), (0, bf.useLayoutEffect)((() => {
          const tf = ff.current;
          tf && 0 !== tf.offsetWidth && ("measureIcons" === Lf ? (Ef.current = tf.offsetHeight, nf("measureNames")) : "measureNames" === Lf && nf(tf.offsetHeight > Ef.current || tf.scrollWidth > tf.clientWidth + 1 ? "icons" : "names"))
        }), [Lf, If, ff]), "names" === Lf || "measureNames" === Lf
      }(hf, [...vf, wf && "manageLobby", Pf.editable && "editQuickBuy", yf && "editing"].join()), Gf = null === (If = mf.find((ff => ff.categoryKey === Ef))) || void 0 === If ? void 0 : If.tab, Zf = null === Gf, xf = Lf[Ef].items, Mf = (0, va.p)(xf), Wf = ff => sf(ff, (0, Rn.d)(ff, null)), qf = ff => ff.currency ? null === uf || void 0 === uf ? void 0 : uf[ff.currency] : void 0, gf = (0, bf.useRef)({
        props: ff,
        items: xf,
        selectedTab: Gf
      });
      gf.current = {
        props: ff,
        items: xf,
        selectedTab: Gf
      }, (0, bf.useEffect)((() => {
        var ff;
        null === (ff = lf.current) || void 0 === ff || ff.scrollTo({
          top: 0
        }), Yf(null)
      }), [Ef]), (0, ha.d)((ff => !Jf && od.includes(ff.code) && !ff.ctrlKey && !ff.altKey && !ff.metaKey && !(0, ya.isTypingInInput)()), (ff => {
        var tf, If;
        (ff.stopPropagation(), ff.repeat) || (null === (tf = lf.current) || void 0 === tf || null === (If = tf.querySelector(`.BedwarsTile[data-key-code="${ff.code}"]`)) || void 0 === If || If.click())
      }));
      const pf = ff => {
          Vf((tf => [...tf, ff]))
        },
        Ff = {
          attempt: (ff, tf, If) => {
            const {
              props: bf,
              items: ef,
              selectedTab: Lf
            } = gf.current, nf = ef[ff];
            if (!nf) return !1;
            if (If && bf.awaitingPurchase) return !0;
            const Ef = (0, Rn.d)(nf, null),
              af = (0, va.G)(nf, bf.canAfford(nf, Ef));
            if ("buy" !== af) return tf.animate([{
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
            }), "short" === af && nf.currency && pf({
              id: Bf.current++,
              currency: nf.currency,
              amount: null
            }), !1;
            bf.buy(ff, nf), tf.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), nf.currency && Ef > 0 && pf({
              id: Bf.current++,
              currency: nf.currency,
              amount: Ef
            });
            const df = tf.querySelector(".BedwarsTileArtBox");
            if (df && Lf && !Xd.includes(Lf)) {
              const ff = df.getBoundingClientRect(),
                tf = {
                  id: Bf.current++,
                  item: nf,
                  left: ff.left,
                  top: ff.top,
                  size: ff.width,
                  drop: window.innerHeight - ff.top
                };
              Rf((ff => [...ff, tf]))
            }
            return !0
          },
          showTip: (ff, tf) => {
            if (null === ff || null === tf) return void Yf(null);
            const If = tf.getBoundingClientRect();
            Yf({
              itemKey: ff,
              left: If.left + If.width / 2,
              top: If.top,
              bottom: If.bottom
            })
          }
        },
        Hf = (ff, tf, If) => {
          var bf;
          const ef = xf[tf];
          return (0, zf.jsx)(qa, {
            itemKey: tf,
            keyCode: null !== (bf = od[If]) && void 0 !== bf ? bf : null,
            touch: Jf,
            item: ef,
            state: (0, va.G)(ef, Wf(ef)),
            currency: qf(ef),
            waiting: Xf,
            actions: Ff
          }, ff)
        },
        ft = Pf.editable,
        tt = ft && {
          editing: null !== yf,
          disabled: Pf.saving,
          toggle: () => {
            null === yf ? Pf.start() : Pf.finish(), df(ft.categoryKey)
          }
        },
        It = Qf ? xf[Qf.itemKey] : void 0;
      ! function(ff, tf) {
        const If = (0, bf.useRef)(ff);
        If.current = ff, (0, bf.useEffect)((() => {
          const ff = () => {
            zd = If.current, tf(null)
          };
          return window.addEventListener("pointerdown", ff, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", ff, {
              capture: !0
            }), zd = !1
          }
        }), [tf])
      }(void 0 !== It, Yf);
      const bt = {
        "--bwRows": Math.min(Of.maxRows, kf),
        "--bwCols": Of.columns,
        "--bwRepeat": "250ms"
      };
      return (0, zf.jsxs)("div", {
        className: nf()("BedwarsShopHost", {
          BedwarsShopTouch: Jf,
          BedwarsShopScrolls: Kf
        }),
        style: bt,
        children: [(0, zf.jsxs)("div", {
          className: nf()("BedwarsShop", {
            BedwarsShopEditing: yf
          }),
          children: [(0, zf.jsx)("div", {
            ref: Tf,
            className: "BedwarsShopClose"
          }), (0, zf.jsxs)("header", {
            ref: hf,
            className: "BedwarsShopHead",
            children: [(0, zf.jsx)(Id, {
              tabs: mf,
              labels: vf,
              named: Nf,
              selectedCategoryKey: Ef,
              selectCategory: df,
              quickBuyDot: rf,
              disabled: ff => {
                let {
                  categoryKey: tf,
                  tab: If
                } = ff;
                return null !== yf && ! function(ff, tf) {
                  return "quickBuy" === ff || Object.values(tf).some((ff => {
                    var tf;
                    return void 0 !== (null === (tf = ff.bedwars) || void 0 === tf ? void 0 : tf.pin)
                  }))
                }(If, Lf[tf].items)
              },
              editKey: tt,
              manageLobby: wf
            }), yf && ft && tt && (0, zf.jsx)(xa, {
              count: yf.length,
              max: ft.maxPins,
              canReset: !Ga(yf, ft.defaults),
              onReset: () => {
                Pf.setDraft([...ft.defaults])
              },
              onDone: tt.toggle
            }), !yf && (0, zf.jsx)(dd, {
              currencyAmounts: uf,
              fx: Sf,
              onFxEnd: ff => {
                Vf((tf => tf.filter((tf => tf.id !== ff))))
              }
            })]
          }), (0, zf.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, zf.jsx)("div", {
              ref: lf,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                Yf(null)
              },
              children: (0, zf.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [Zf && (0, zf.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Cf()
                }), Mf.length > 0 && (0, zf.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Mf.length
                  },
                  children: Mf.map(((ff, tf) => {
                    let {
                      stat: If,
                      itemKey: bf
                    } = ff;
                    return Hf(If, bf, tf)
                  }))
                }), yf && ft && !Zf && (0, zf.jsx)(Fa, {
                  shopInfo: Lf,
                  categoryKey: Ef,
                  editable: ft,
                  draft: yf,
                  setDraft: Pf.setDraft,
                  touch: Jf,
                  tileStateOf: ff => (0, va.G)(ff, Wf(ff)),
                  currencyOf: qf,
                  keyCodes: od
                }, Ef), !yf && !Zf && (0, zf.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, va.E)(xf).map(((ff, tf) => Hf(ff, ff, Mf.length + tf)))
                })]
              })
            }), (0, zf.jsx)(ed, {
              scrollerRef: lf
            })]
          }), of]
        }), Qf && It && (0, zf.jsxs)("div", {
          className: nf()("BedwarsShopTip", {
            BedwarsShopTipBelow: Qf.top < 120
          }),
          style: {
            "--bwTipX": `${Qf.left}px`,
            top: Qf.top < 120 ? Qf.bottom : Qf.top
          },
          children: [(0, zf.jsx)("b", {
            children: (0, zf.jsx)(Gn.d, {
              text: null !== (ef = It.customTitle) && void 0 !== ef ? ef : Qf.itemKey
            })
          }), (0, zf.jsx)(Gn.d, {
            text: It.description
          })]
        }), jf.map((ff => (0, zf.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ff.left,
            top: ff.top,
            width: ff.size,
            height: ff.size,
            "--bwDrop": `${ff.drop}px`
          },
          onAnimationEnd: () => {
            Rf((tf => tf.filter((tf => tf.id !== ff.id))))
          },
          children: ff.item.image && (0, zf.jsx)(vn, {
            item: ff.item
          })
        }, ff.id)))]
      })
    }

    function wd(ff) {
      let {
        currency: tf,
        info: If,
        smaller: ef,
        show: Lf
      } = ff;
      const Ef = (0, bf.useRef)(null);
      (0, nd.e)(tf, Ef, Lf);
      const af = (0, nd.h)(tf, If.amount);
      return (0, zf.jsxs)("div", {
        className: nf()("ShopCurrencyDiv", {
          SmallText: ef
        }),
        children: [(0, zf.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, zf.jsx)("div", {
            ref: Ef,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: If.iconColour
            },
            children: (0, zf.jsx)(ka, {
              iconName: If.icon
            })
          }), "\xa0", (0, Ld.b)(af, 6)]
        }), void 0 !== If.subtext && If.subtext.length > 0 && (0, zf.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, zf.jsx)(Gn.d, {
            text: If.subtext
          })
        })]
      })
    }
    class Ud {
      constructor(ff) {
        this.info = ff
      }
      static fromShopInfo(ff) {
        const tf = {};
        for (const If in ff) {
          const bf = !0 === ff[If].redDot && !0 !== ff[If].forceRemoveRedDot;
          tf[If] = {
            redDot: bf,
            items: {}
          };
          for (const ef in ff[If].items) {
            const bf = ff[If].items[ef],
              Lf = !0 === bf.redDot && !0 !== bf.forceRemoveRedDot;
            tf[If].items[ef] = {
              redDot: Lf
            }
          }
        }
        return new Ud(tf)
      }
      anyCategoryHasRedDots() {
        for (const ff in this.info)
          if (this.categoryHasRedDot(ff)) return !0;
        return !1
      }
      doesCategoryExist(ff) {
        return !(0, Lb.D)(this.info[ff])
      }
      categoryHasRedDot(ff) {
        return !0 === this.info[ff].redDot
      }
      updateCategoryRedDot(ff, tf) {
        this.info[ff].redDot = tf
      }
      doesItemExist(ff, tf) {
        return this.doesCategoryExist(ff) && !(0, Lb.D)(this.info[ff].items[tf])
      }
      itemHasRedDot(ff, tf) {
        return !0 === this.info[ff].items[tf].redDot
      }
      updateItemRedDot(ff, tf, If) {
        this.info[ff].items[tf].redDot = If
      }
      shallowCopy() {
        return new Ud(this.info)
      }
    }

    function Jd(ff, tf) {
      return `${ff}\x1f${tf}`
    }

    function rd(ff, tf, If) {
      const bf = Ud.fromShopInfo(ff);
      for (const Ef in ff) {
        var ef;
        if (If.doesCategoryExist(Ef)) {
          (null === (ef = tf[Ef]) || void 0 === ef ? void 0 : ef.redDot) === ff[Ef].redDot && bf.updateCategoryRedDot(Ef, If.categoryHasRedDot(Ef));
          for (const ef in ff[Ef].items) {
            var Lf, nf;
            If.doesItemExist(Ef, ef) && ((null === (Lf = tf[Ef]) || void 0 === Lf || null === (nf = Lf.items[ef]) || void 0 === nf ? void 0 : nf.redDot) === ff[Ef].items[ef].redDot && bf.updateItemRedDot(Ef, ef, If.itemHasRedDot(Ef, ef)))
          }
        }
      }
      return bf
    }

    function Td(ff, tf, If, bf, ef) {
      if (null !== tf && !bf) return tf;
      if (null === If || !ff[If] || ef && !bf) {
        const tf = (0, va.t)(ff);
        return tf.length > 0 ? tf[0] : null
      }
      return If
    }

    function Od(ff, tf, If) {
      if ((0, Lb.D)(ff) || 0 === Object.keys(ff).length) return {
        shopInfo: {},
        redDotInfo: Ud.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: bf,
        autoSelectCategory: ef
      } = function(ff) {
        const tf = Rf.siteUsedData[Rf.siteUsed].adConfig.showRewardedAds,
          If = {};
        let bf = null;
        for (const ef in ff) {
          const Lf = ff[ef],
            nf = {};
          let Ef = !1;
          for (const ff in Lf.items) {
            const If = Lf.items[ff];
            (0, Rn.g)(If, tf) && (nf[ff] = If, Ef = !0)
          }
          Ef && (If[ef] = {
            ...Lf,
            items: nf
          }, !0 === Lf.autoSelectCategory && (bf = ef))
        }
        return {
          shopInfo: If,
          autoSelectCategory: bf
        }
      }(ff);
      return {
        shopInfo: bf,
        redDotInfo: rd(bf, tf.shopInfo, tf.redDotInfo),
        selectedCategoryKey: Td(bf, ef, tf.selectedCategoryKey, If, (0, va.w)(bf) && !(0, va.w)(tf.shopInfo))
      }
    }

    function kd(ff, tf, If, bf, ef) {
      const Lf = {},
        nf = (ff, tf, nf, Ef) => {
          var af, df;
          const sf = Jd(ff, tf),
            Df = null !== (af = If[sf]) && void 0 !== af ? af : If[tf];
          if (null !== (df = Ef.userInput) && void 0 !== df && df.type) switch (Ef.userInput.type) {
            case "dropdown": {
              var zf;
              const ff = !Df || !Ef.userInput.dropdownOptions.some((ff => (0, Rn.e)(ff) === Df)),
                tf = Ef.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === nf || void 0 === nf || null === (zf = nf.userInput) || void 0 === zf ? void 0 : zf.type) || JSON.stringify(nf.userInput.dropdownOptions) !== JSON.stringify(Ef.userInput.dropdownOptions)),
                If = Ef.userInput,
                bf = !(0, Lb.D)(If.initialValue) && If.dropdownOptions.some((ff => (0, Rn.e)(ff) === If.initialValue));
              var uf;
              if (ff || tf)
                if (bf) Lf[sf] = null !== (uf = Ef.userInput.initialValue) && void 0 !== uf ? uf : null;
                else Ef.userInput.dropdownOptions.length > 0 ? Lf[sf] = (0, Rn.e)(Ef.userInput.dropdownOptions[0]) : Lf[sf] = null;
              else Lf[sf] = Df;
              return
            }
            case "text":
            case "number":
              var Xf, of, Cf;
              if ((null === nf || void 0 === nf ? void 0 : nf.userInput) !== Ef.userInput) Lf[sf] = null !== (Xf = null !== (of = Ef.userInput.initialValue) && void 0 !== of ? of : Df) && void 0 !== Xf ? Xf : "";
              else Lf[sf] = null !== (Cf = null !== Df && void 0 !== Df ? Df : Ef.userInput.initialValue) && void 0 !== Cf ? Cf : "";
              return;
            case "color":
              var wf, Uf, Jf;
              if ((null === nf || void 0 === nf ? void 0 : nf.userInput) !== Ef.userInput) Lf[sf] = null !== (wf = null !== (Uf = Ef.userInput.initialValue) && void 0 !== Uf ? Uf : Df) && void 0 !== wf ? wf : "#000000";
              else Lf[sf] = null !== (Jf = null !== Df && void 0 !== Df ? Df : Ef.userInput.initialValue) && void 0 !== Jf ? Jf : "#000000";
              return;
            case "player": {
              const ff = (0, Rn.f)(bf, ef, Ef.userInput);
              return void(Df && ff.includes(Df) ? Lf[sf] = Df : Lf[sf] = ff.length > 0 ? ff[0] : null)
            }
          }
        };
      for (const af in ff)
        for (const If in ff[af].items) {
          var Ef;
          const bf = ff[af].items[If];
          nf(af, If, null === (Ef = tf[af]) || void 0 === Ef ? void 0 : Ef.items[If], bf)
        }
      return Lf
    }
    const Kd = (0, bf.memo)((function(ff) {
      let {
        show: tf
      } = ff;
      const If = (0, KI.g)("players", Yd),
        ef = (0, KI.g)("players", Ad),
        Lf = (0, qn.c)(),
        [Ef, af] = (0, bf.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: Ud.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        Df = (0, bf.useRef)(""),
        uf = (0, bf.useRef)(null),
        of = (0, bf.useRef)(0),
        Cf = (0, bf.useRef)(void 0),
        wf = (0, bf.useRef)(null),
        Uf = (0, bf.useRef)(Ef),
        Jf = (0, bf.useRef)(null),
        Tf = (0, bf.useRef)(!1),
        Of = Ef.redDotInfo.anyCategoryHasRedDots(),
        [Kf, lf] = (0, bf.useState)(null),
        Bf = (0, bf.useRef)(!1);
      let Qf = !1,
        Yf = 0,
        Sf = 0;
      if (Ef.currencyAmounts) {
        for (const ff in Ef.currencyAmounts) {
          var Vf;
          const tf = Ef.currencyAmounts[ff];
          tf.hidden || (Yf++, (null === (Vf = tf.subtext) || void 0 === Vf ? void 0 : Vf.length) > 0 && Sf++)
        }
        Qf = Yf + Sf > 4
      }(0, bf.useEffect)((() => {
        nb.f.Os("showShopIconRedDot", Of, !0)
      }), [Of]), (0, bf.useEffect)((() => {
        kf.gameBridge.send("setShopOpen", tf), tf || (clearTimeout(Cf.current), af((ff => ff.awaitingPurchase ? {
          ...ff,
          awaitingPurchase: !1
        } : ff)))
      }), [tf]), (0, bf.useEffect)((() => () => {
        kf.gameBridge.send("setShopOpen", !1), clearTimeout(Cf.current)
      }), []), (0, bf.useEffect)((() => {
        var ff;
        Uf.current = Ef, (0, Za.c)((null !== (ff = Jf.current) && void 0 !== ff ? ff : Ef).shopInfo, Ef.currencyAmounts)
      }), [Ef]), (0, bf.useEffect)((() => {
        if (null === Kf) return;
        return (0, Mn.e)("pointerdown", (ff => {
          const tf = ff.target;
          null !== tf && void 0 !== tf && tf.closest(".ShopItem") || lf(null)
        }))
      }), [Kf]);
      const jf = ff => {
          af((tf => ({
            ...tf,
            ...ff
          })))
        },
        Rf = ff => {
          var tf;
          clearTimeout(null === (tf = Ef.onBoughtInfo) || void 0 === tf ? void 0 : tf.timeout);
          const If = setTimeout((() => {
            jf({
              onBoughtInfo: null
            })
          }), pn.d);
          Df.current = ff, jf({
            onBoughtInfo: {
              text: ff,
              timeout: If,
              categoryKey: uf.current
            }
          })
        },
        Pf = ff => {
          const tf = Od(ff, Ef, !0);
          return (0 === Object.keys(tf.shopInfo).length || Tf.current && !(0, va.w)(tf.shopInfo)) && Af.c.set({
            openEverythingMenuName: null
          }), {
            ...tf,
            userInputsPerItem: kd(tf.shopInfo, Ef.shopInfo, Ef.userInputsPerItem, If, ef)
          }
        },
        yf = () => {
          var ff;
          return null !== (ff = Jf.current) && void 0 !== ff ? ff : Ef
        },
        mf = ff => {
          const tf = yf(),
            If = Od(ff, tf, !1);
          Jf.current = If, (0, Za.c)(If.shopInfo, Uf.current.currencyAmounts);
          const bf = If.redDotInfo.anyCategoryHasRedDots();
          bf !== tf.redDotInfo.anyCategoryHasRedDots() && nb.f.Os("showShopIconRedDot", bf, !0)
        },
        hf = () => {
          const ff = Jf.current;
          null !== ff && (Jf.current = null, af((tf => {
            const bf = kd(ff.shopInfo, tf.shopInfo, tf.userInputsPerItem, If, ef);
            return {
              ...tf,
              ...ff,
              userInputsPerItem: bf
            }
          })))
        },
        vf = (ff, tf, If) => {
          const bf = Ef.selectedCategoryKey,
            ef = Jd(bf, ff),
            Lf = null !== If && void 0 !== If ? If : Ef.userInputsPerItem[ef],
            nf = {
              categoryKey: bf,
              itemKey: ff,
              userInput: Lf
            };
          if (uf.current = bf, tf.isRewardedAd) {
            if (Date.now() - of.current < 5e3) return;
            (0, nI.ab)((() => {
              var If, bf, Lf;
              console.log("bought rewarded ad");
              const Ef = Jf.current,
                af = (null !== Ef && void 0 !== Ef ? Ef : Uf.current).shopInfo,
                df = nf.categoryKey ? null === (If = af[nf.categoryKey]) || void 0 === If ? void 0 : If.items[ff] : null;
              if (!df || !df.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (bf = tf.userInput) || void 0 === bf ? void 0 : bf.type) === (null === df || void 0 === df || null === (Lf = df.userInput) || void 0 === Lf ? void 0 : Lf.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: sf,
                userInputsPerItem: Df
              } = Uf.current, zf = Zf.current;
              nf.userInput = (null === Ef ? Df : kd(Ef.shopInfo, sf, Df, zf.playerIds, zf.localPlayerId))[ef], kf.gameBridge.send("buyShopItem", nf), tf.onBoughtMessage && Rf(tf.onBoughtMessage)
            })), of.current = Date.now()
          } else {
            kf.gameBridge.send("buyShopItem", nf), jf({
              awaitingPurchase: !0
            }), clearTimeout(Cf.current), Cf.current = setTimeout((() => {
              wf.current = null, jf({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ff = (0, Rn.d)(tf, Lf);
            if (wf.current = null, !isNaN(ff) && (0, pn.i)(Ef.currencyAmounts, tf.currency)) {
              0 !== ff && (wf.current = {
                currency: tf.currency,
                amountBefore: Ef.currencyAmounts[tf.currency].amount
              });
              const If = {
                ...Ef.currencyAmounts
              };
              If[tf.currency].amount -= ff, jf({
                currencyAmounts: If
              })
            }
            tf.onBoughtMessage && Rf(tf.onBoughtMessage)
          }
        },
        Nf = (ff, tf) => {
          if (null === tf || !ff.shopInfo[tf]) return ff;
          let If = ff.redDotInfo;
          return If.categoryHasRedDot(tf) && (If.updateCategoryRedDot(tf, !1), If = If.shallowCopy()), {
            ...ff,
            selectedCategoryKey: tf,
            redDotInfo: If
          }
        },
        Gf = ff => {
          hf(), af((tf => Nf(tf, ff)))
        };
      (0, jI.e)(Wn.o, (() => {
        hf(), af((ff => {
          const tf = (0, Wn.q)((0, va.t)(ff.shopInfo), ff.selectedCategoryKey, (tf => (0, Wn.k)(ff.shopInfo[tf].items)));
          return tf === ff.selectedCategoryKey ? ff : Nf(ff, tf)
        }))
      })), (0, jI.e)("showShopFromServer", (ff => {
        let {
          toggle: If,
          hf: bf
        } = ff;
        const ef = 0 !== Object.keys(yf().shopInfo).length;
        bf && Gf(bf), !ef || If && tf ? Af.c.set({
          openEverythingMenuName: null
        }) : Af.c.set({
          openEverythingMenuName: EI.r.SHOP
        })
      })), (0, jI.e)(pn.j, (ff => {
        Gf(ff), Af.c.set({
          openEverythingMenuName: EI.r.SHOP
        })
      })), (0, jI.e)("closeShopOnDamaged", (() => {
        tf && Af.c.set({
          openEverythingMenuName: null
        })
      })), (0, jI.e)("overShopInfo", (ff => {
        Rf(ff)
      })), (0, rf.i)("currencyAmounts", (ff => {
        var tf;
        const If = wf.current;
        If && (null === ff || void 0 === ff || null === (tf = ff[If.currency]) || void 0 === tf ? void 0 : tf.amount) === If.amountBefore ? jf({
          currencyAmounts: ff
        }) : (wf.current = null, jf({
          currencyAmounts: ff,
          awaitingPurchase: !1
        }))
      })), (0, rf.i)("shopInfo", (ff => {
        tf ? jf({
          ...Pf(ff),
          awaitingPurchase: !1
        }) : mf(ff)
      })), (0, bf.useLayoutEffect)((() => {
        tf && (Tf.current = (0, va.w)(yf().shopInfo), hf())
      }), [tf]);
      const Zf = (0, bf.useRef)({
        playerIds: If,
        localPlayerId: ef
      });
      (0, bf.useEffect)((() => {
        Zf.current.playerIds === If && Zf.current.localPlayerId === ef || (Zf.current = {
          playerIds: If,
          localPlayerId: ef
        }, tf ? af((ff => {
          const tf = Pf(ff.shopInfo);
          return {
            ...ff,
            ...tf
          }
        })) : mf(yf().shopInfo))
      }), [If, ef]);
      const xf = Ef.selectedCategoryKey,
        Mf = (0, HE.e)(),
        Wf = (ff, tf) => (0, pn.f)(Ef.currencyAmounts, ff, tf),
        gf = (ff, tf) => {
          var If, bf, ef;
          const Lf = Jd(xf, ff),
            af = Ef.shopInfo[xf].items[ff],
            Df = Mf ? af : function(ff) {
              var tf, If, bf, ef, Lf;
              const nf = ff.ifHyperRankUnsold;
              if (!nf) return ff;
              return {
                ...ff,
                canBuy: null !== (tf = nf.canBuy) && void 0 !== tf ? tf : ff.canBuy,
                buyButtonText: null !== (If = nf.buyButtonText) && void 0 !== If ? If : ff.buyButtonText,
                customTitle: null !== (bf = nf.customTitle) && void 0 !== bf ? bf : ff.customTitle,
                description: null !== (ef = nf.description) && void 0 !== ef ? ef : ff.description,
                hidden: null !== (Lf = nf.hidden) && void 0 !== Lf ? Lf : ff.hidden
              }
            }(af);
          if (Df.hidden) return null;
          const uf = Ef.userInputsPerItem[Lf],
            Xf = (0, Rn.d)(Df, uf),
            of = Wf(Df, Xf),
            Cf = Df.enchant,
            wf = Cf ? (0, qf.wb)(null !== (If = Df.customTitle) && void 0 !== If ? If : ff, {
              colour: qf.nb[Cf.tier]
            }) : null !== (bf = Df.customTitle) && void 0 !== bf ? bf : ff,
            Uf = tf => {
              const If = null !== tf && void 0 !== tf ? tf : uf,
                bf = void 0 !== tf ? (0, Rn.d)(Df, tf) : Xf;
              Wf(Df, bf) && null !== If && vf(ff, Df, tf);
              let ef = Ef.redDotInfo;
              ef.itemHasRedDot(xf, ff) && (ef.updateItemRedDot(xf, ff, !1), ef = ef.shallowCopy()), jf({
                redDotInfo: ef
              })
            };
          return Df.hyperRankOffer && !Df.userInput ? (0, zf.jsx)(Zn.e, {
            title: wf,
            buttonText: Df.buyButtonText,
            onClick: () => {
              Uf()
            }
          }, Lf) : (0, zf.jsxs)("div", {
            className: nf()("ShopItem", {
              ShopItemNoInput: !Df.userInput,
              ShopItemNoInputCanBuy: !Df.userInput && of,
              ShopItemNoInputSelected: Df.isSelected,
              ShopItemEnchant: !!Cf
            }),
            "data-pad-focusable": !Df.userInput || void 0,
            "data-pad-unavailable": !Df.userInput && !of || void 0,
            "data-pad-repeat": null !== (ef = (0, Wn.e)(Df)) && void 0 !== ef ? ef : void 0,
            "data-pad-repeat-wait": Ef.awaitingPurchase || void 0,
            onClick: () => {
              if (Cf && Bf.current) {
                if (Kf !== Lf) return void lf(Lf);
                lf(null)
              }
              Df.userInput || Uf()
            },
            onPointerDown: ff => {
              Cf && (Bf.current = (0, yn.r)(ff))
            },
            onPointerEnter: ff => {
              Cf && !(0, yn.r)(ff) && lf(Lf)
            },
            onPointerLeave: ff => {
              Cf && !(0, yn.r)(ff) && lf((ff => ff === Lf ? null : ff))
            },
            style: {
              zIndex: Object.keys(Ef.shopInfo[xf].items).length - tf
            },
            children: [Ef.redDotInfo.itemHasRedDot(xf, ff) && (0, zf.jsx)(df.d, {
              top: "-6px",
              right: "-6px"
            }), Df.badge && (0, zf.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, zf.jsx)("div", {
                className: nf()("ShopBadgeMain", Df.badge.type),
                children: (0, zf.jsx)(Gn.d, {
                  text: Df.badge.text
                })
              })
            }), (0, zf.jsx)("div", {
              className: "ShopItemLeft",
              children: Df.image && (0, zf.jsx)(vn, {
                item: Df,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, zf.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, zf.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, zf.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, zf.jsx)(Gn.d, {
                    text: wf
                  })
                }), (0, zf.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, zf.jsx)(Gn.d, {
                    text: Df.description
                  })
                })]
              }), Df.userInput && (0, zf.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ff => {
                  ff.stopPropagation()
                },
                children: [(0, zf.jsx)(Bd, {
                  item: Df,
                  currInput: uf,
                  updateInput: tf => {
                    ((ff, tf, If) => {
                      const bf = Jd(ff, tf),
                        ef = {
                          ...Ef.userInputsPerItem
                        };
                      ef[bf] = If, jf({
                        userInputsPerItem: ef
                      })
                    })(xf, ff, tf)
                  },
                  onSubmit: ff => {
                    Uf(ff)
                  }
                }), ("dropdown" !== Df.userInput.type || !Df.userInput.autoSubmit) && (0, zf.jsx)(sf.i, {
                  className: "ItemCostButton",
                  disabled: !of && null !== uf,
                  onClick: () => {
                    Uf()
                  },
                  children: (0, zf.jsx)(ld, {
                    item: Df,
                    cost: Xf,
                    currencyAmounts: Ef.currencyAmounts
                  })
                })]
              })]
            }), !Df.userInput && (0, zf.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, zf.jsx)(ld, {
                item: Df,
                cost: Xf,
                currencyAmounts: Ef.currencyAmounts
              })
            }), Cf && Kf === Lf && (0, zf.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, zf.jsx)(Gn.d, {
                text: wf
              }), (0, zf.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, zf.jsx)(Gn.d, {
                  text: (0, Pn.b)("", Cf.enchantments, Cf.enchantmentData)
                })
              })]
            })]
          }, Lf)
        },
        pf = function(ff) {
          for (const tf in ff)
            if (ff[tf].smp) return !0;
          return !1
        }(Ef.shopInfo),
        Ff = uE(Ef.shopInfo, xf),
        Hf = function(ff, tf) {
          var If;
          return !!tf && !(null === (If = ff[tf]) || void 0 === If || !If.loadout)
        }(Ef.shopInfo, xf),
        ft = () => {
          (0, gn.h)({
            page: (0, gn.d)(),
            source: "shop"
          })
        },
        tt = (0, va.w)(Ef.shopInfo),
        It = tt && tf,
        bt = () => {
          var ff, If;
          return (0, zf.jsxs)(zf.Fragment, {
            children: [(null === (ff = Ef.shopInfo[xf]) || void 0 === ff ? void 0 : ff.description) && (0, zf.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, zf.jsx)(Gn.d, {
                text: Ef.shopInfo[xf].description
              })
            }), tf && (0, zf.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, pn.n)(null === (If = Ef.shopInfo[xf]) || void 0 === If ? void 0 : If.items).map(((ff, tf) => gf(ff, tf)))
            })]
          })
        },
        et = (0, zf.jsx)("div", {
          className: nf()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Ef.onBoughtInfo
          }),
          children: (0, zf.jsx)(Gn.d, {
            text: Df.current
          })
        });
      return (0, zf.jsxs)(Vn.e, {
        className: nf()("Menu ShopBody", {
          ShopBodyBedwars: It
        }),
        show: tf,
        children: [It && Ef.shopInfo[xf] && (0, zf.jsx)(Cd, {
          shopInfo: Ef.shopInfo,
          selectedCategoryKey: xf,
          selectCategory: Gf,
          buy: vf,
          canAfford: Wf,
          currencyAmounts: Ef.currencyAmounts,
          awaitingPurchase: Ef.awaitingPurchase,
          message: et,
          renderCategoryRows: bt,
          manageLobby: Lf ? ft : null
        }), 0 !== Object.keys(Ef.shopInfo).length && !tt && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, zf.jsx)(Xf, {
              items: oa(Ef.shopInfo).map((ff => {
                var tf;
                return ff === za ? {
                  id: ff,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: ff,
                  title: null !== (tf = Ef.shopInfo[ff].customTitle) && void 0 !== tf ? tf : ff,
                  redDot: Ef.redDotInfo.categoryHasRedDot(ff)
                }
              })),
              link: Lf ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: ft
              } : void 0,
              selectedItemId: Hf ? za : xf,
              onClick: ff => {
                ff !== za ? Gf(ff) : Hf || Gf(ua(Ef.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, Wn.h)(xf)
            }), (0, zf.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Ef.currencyAmounts && Object.keys(Ef.currencyAmounts).map((ff => {
                const If = Ef.currencyAmounts[ff];
                return If.hidden ? null : (0, zf.jsx)(wd, {
                  currency: ff,
                  info: If,
                  smaller: Qf,
                  show: tf
                }, ff)
              }))
            })]
          }), (0, zf.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [pf && (0, zf.jsx)(ca, {
              show: tf,
              shopInfo: Ef.shopInfo,
              selectedCategoryKey: xf,
              buy: (ff, tf, If) => {
                vf(ff, tf, If)
              },
              canAfford: Wf,
              message: Ef.onBoughtInfo
            }), Hf && tf && (0, zf.jsxs)(zf.Fragment, {
              children: [et, (0, zf.jsx)(Aa, {
                shopInfo: Ef.shopInfo,
                selectedCategoryKey: xf,
                selectCategory: Gf,
                buy: vf,
                canAfford: Wf,
                currencyAmounts: Ef.currencyAmounts
              })]
            }), null === Ff && !Hf && (0, zf.jsxs)(zf.Fragment, {
              children: [et, (0, zf.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, zf.jsx)("div", {
                  className: "ShopItemsInner",
                  children: bt()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function ld(ff) {
      let {
        item: tf,
        cost: If,
        currencyAmounts: bf
      } = ff;
      const ef = !isNaN(If) && 0 !== If && (0, pn.i)(bf, tf.currency);
      let Lf = null;
      return tf.buyButtonText ? Lf = tf.buyButtonText : ef ? (Lf = If, tf.sell && (Lf = -1 * If), Lf = Lf.toString()) : 0 === If ? Lf = "Free" : tf.isRewardedAd && (Lf = "Watch ad"), (0, Lb.D)(Lf) || " " === Lf ? null : (0, zf.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [ef && (0, zf.jsx)("div", {
          style: {
            color: bf[tf.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, zf.jsx)(ka, {
            iconName: bf[tf.currency].icon
          })
        }), (0, zf.jsx)("div", {
          className: "BuyItemCost",
          children: (0, zf.jsx)(Gn.d, {
            text: Lf
          })
        })]
      })
    }

    function Bd(ff) {
      let {
        item: tf,
        currInput: If,
        updateInput: ef,
        onSubmit: Lf
      } = ff;
      const {
        t: nf
      } = (0, af.B)(), Ef = (0, bf.useRef)(null);
      if ((0, bf.useEffect)((() => {
          const ff = Ef.current;
          ff && ff.value !== If && document.activeElement !== ff && (ff.value = null !== If && void 0 !== If ? If : "")
        }), [If]), !tf.userInput) return null;
      let df = tf.userInput;
      if (Of.featureFlags.sanitizeShopInput && "text" === tf.userInput.type && (df = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === df.type || "number" === df.type) {
        var sf, Df;
        console.assert(void 0 !== If, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(tf)}`);
        const ff = "text" === df.type && df.wordCharsOnly;
        return (0, zf.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, zf.jsx)(Bf.d, {
            className: "ShopItemUserInputText",
            placeholderText: nf(df.placeholderText),
            defaultValue: If,
            domRef: Ef,
            onValueChange: (tf, If) => {
              !0 === ff && (tf = (0, sL.S)(tf)), Ef.current.value = tf, ef(tf)
            },
            onEnter: Lf,
            type: df.type
          }, (null !== (sf = df.initialValue) && void 0 !== sf ? sf : "") + (null !== (Df = df.placeholderText) && void 0 !== Df ? Df : ""))
        })
      }
      if ("dropdown" === df.type) {
        console.assert(void 0 !== If, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(tf)}`);
        const ff = df.autoSubmit;
        return (0, zf.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, zf.jsx)(OI.d, {
            revealOnOpen: !0,
            options: df.dropdownOptions.map((ff => (0, Rn.e)(ff))),
            value: If,
            onChange: tf => {
              let {
                value: If
              } = tf;
              ef(If), ff && Lf(If)
            }
          })
        })
      }
      return "player" === df.type ? (0, zf.jsx)(Qd, {
        userInput: df,
        currInput: If,
        updateInput: ef
      }) : "color" === df.type ? (0, zf.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, zf.jsx)("input", {
          type: "color",
          value: If,
          onChange: ff => {
            ef(ff.target.value)
          }
        })
      }) : null
    }

    function Qd(ff) {
      let {
        userInput: tf,
        currInput: If,
        updateInput: bf
      } = ff;
      const ef = (0, KI.i)("players"),
        Lf = (0, KI.i)("hiddenPlayerNames"),
        nf = (0, Rn.f)(ef.ids, ef.localId, tf);
      return (0, zf.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, zf.jsx)(OI.d, {
          revealOnOpen: !0,
          options: nf.map((ff => {
            const {
              name: tf
            } = ef.byId[ff];
            return {
              value: ff,
              label: null === tf ? "" : (0, xn.f)(tf, Lf)
            }
          })),
          value: If,
          onChange: ff => {
            let {
              value: tf
            } = ff;
            bf(tf)
          }
        })
      })
    }

    function Yd(ff) {
      let {
        ids: tf
      } = ff;
      return tf
    }

    function Ad(ff) {
      let {
        localId: tf
      } = ff;
      return tf
    }
    var Sd = If(1975);
    const Vd = (0, If(1720).g)((ff => ff.PadLobbyShortcuts)),
      jd = (0, bf.lazy)((() => Promise.resolve().then((() => If(6483))).then((ff => ff.inGameUiLoaded().then((() => ({
        default: ff.Lobbyleaderboard
      }))))))),
      Rd = (0, bf.lazy)((() => Promise.all([If.e(291), If.e(317)]).then((() => If(42432))).then((ff => ({
        default: ff.LobbyManageView
      })))));

    function Pd(ff) {
      let {
        show: tf
      } = ff;
      return tf ? (0, zf.jsx)(yd, {}) : null
    }

    function yd() {
      const ff = (0, qn.c)();
      return (0, zf.jsxs)(zf.Fragment, {
        children: [(0, zf.jsx)(Vd, {}), (0, zf.jsxs)(bf.Suspense, {
          fallback: (0, zf.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, zf.jsx)(Qf.d, {})
          }),
          children: [ff && (0, zf.jsx)(Rd, {
            leaderboard: (0, zf.jsx)(jd, {})
          }), !ff && (0, zf.jsx)(jd, {})]
        })]
      })
    }
    If(4318);
    var md = If(1894),
      hd = If(3889),
      vd = If(4339),
      Nd = If(1773),
      Gd = If(4429),
      Zd = If(4348),
      xd = If(4582),
      Md = If(3039),
      Wd = If(4728),
      qd = If(3031),
      gd = If(6490),
      pd = If(912),
      Fd = If(2838);
    const Hd = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var fc = If(2945),
      tc = If(4716),
      Ic = If(4741),
      bc = If(4694),
      ec = If(1912),
      Lc = If(5907),
      nc = If(5395),
      Ec = If(5072);

    function ac(ff) {
      let {
        wearer: tf
      } = ff;
      return (0, zf.jsx)(Ec.e, {
        className: "HyperRankShowcase",
        wearer: tf,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var dc = If(4671),
      cc = If(2970);
    const sc = If.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Dc() {
      (0, cc.e)(sc, {
        lowPriority: !1
      })
    }

    function zc() {
      const {
        t: ff
      } = (0, af.B)(), [tf, If] = (0, bf.useState)("starting"), ef = (0, bf.useRef)(null), Lf = (0, yI.b)(), nf = (0, bf.useRef)(null), df = (0, bf.useCallback)((() => {
        const ff = ef.current;
        null !== ff.error && ff.load();
        const tf = ff.play();
        nf.current = tf, tf.catch((ff => {
          (0, Lc.c)("Failed to play Super Rank video", ff), Lf.current && nf.current === tf && If("failed")
        }))
      }), [Lf]);
      return (0, bf.useEffect)((() => {
        const ff = ef.current;
        let tf;

        function If() {
          clearTimeout(tf), tf = setTimeout(df, 3e3)
        }
        return df(), ff.addEventListener("ended", If), () => {
          clearTimeout(tf), ff.removeEventListener("ended", If)
        }
      }), [df]), (0, zf.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, zf.jsx)("video", {
          ref: ef,
          src: `${LI.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: sc,
          muted: !0,
          playsInline: !0,
          controls: "playing" === tf,
          onPlaying: () => {
            If("playing")
          },
          onError: () => {
            If("failed")
          }
        }), ("failed" === tf || "loading" === tf) && (0, zf.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, zf.jsx)(sf.i, {
            ariaLabel: ff("general:play"),
            loading: "loading" === tf,
            onClick: () => {
              If("loading"), df()
            },
            touchPressOn: "pointerup",
            children: (0, zf.jsx)(Ef.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function uc(ff) {
      let {
        tierId: tf,
        wearer: If,
        onBack: bf,
        cta: ef,
        recipient: Lf,
        afterCta: Ef
      } = ff;
      const {
        t: df
      } = (0, af.B)(), Df = "hyper" === (0, pf.r)(tf).look;
      return (0, zf.jsxs)("div", {
        className: nf()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Df
        }),
        children: [(0, zf.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, zf.jsx)(sf.e, {
            className: "StoreDetailBackButton",
            onClick: bf,
            padBack: !0,
            showPress: !0,
            children: df("general:back")
          }), (0, zf.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, zf.jsx)(pf.g, {
              tierId: tf
            })
          }), Lf]
        }), (0, zf.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Df && (0, zf.jsx)(ac, {
            wearer: If
          }), !Df && (0, zf.jsx)(zc, {}), (0, zf.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Df && (0, zf.jsx)(dc.e, {}), !Df && (0, zf.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, zf.jsx)(nc.d, {
                tierId: tf
              })
            }), (0, zf.jsxs)("div", {
              className: "StoreTileActions",
              children: [ef, Ef]
            })]
          })]
        })]
      })
    }
    const Xc = (0, bf.createContext)(!1);

    function oc() {
      const {
        t: ff
      } = (0, af.B)();
      return (0, zf.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, zf.jsxs)("li", {
          children: [(0, zf.jsx)(Ef.b, {
            name: "check"
          }), (0, zf.jsx)(bc.g, {
            text: ff("store:colourfulNames")
          })]
        }), (0, zf.jsxs)("li", {
          children: [(0, zf.jsx)(Ef.b, {
            name: "check"
          }), ff("store:perkCapes")]
        }), (0, zf.jsxs)("li", {
          children: [(0, zf.jsx)(Ef.b, {
            name: "check"
          }), ff("store:perkNoAdverts")]
        }), (0, zf.jsxs)("li", {
          children: [(0, zf.jsx)(Ef.b, {
            name: "check"
          }), ff("store:perkFriends", {
            count: (0, ft.b)(["super"])
          })]
        })]
      })
    }

    function Cc(ff, tf) {
      return 1 === tf ? ff("store:oneDayLeft") : ff("store:daysLeft", {
        days: tf
      })
    }

    function wc(ff) {
      let {
        daysLeft: tf,
        totalDays: If,
        urgent: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = If > 0 ? Math.min(1, Math.max(.03, tf / If)) : 1;
      return (0, zf.jsxs)("div", {
        className: nf()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: bf
        }),
        children: [(0, zf.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Cc(ef, tf)
        }), (0, zf.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, zf.jsx)("i", {
            style: {
              width: 100 * Lf + "%"
            }
          })
        })]
      })
    }

    function Uc(ff) {
      var tf;
      let {
        state: If,
        urgent: ef,
        daysLeft: Lf,
        totalDays: Ef,
        recipientHasSuperRank: df,
        busy: sf,
        highlight: Df,
        onOpen: uf,
        onAct: Xf,
        onNeedRecipient: of,
        wearer: Cf,
        live: wf,
        portrait: Uf
      } = ff;
      const {
        t: Jf
      } = (0, af.B)(), rf = Date.now(), Tf = (0, pf.v)(rf), kf = "hyper" === Tf.look, Kf = kf ? void 0 : Dc, lf = (0, bc.o)(If), Bf = (0, pf.x)(rf), {
        days: Qf
      } = Bf.product, Yf = Jf("store:recipientHasSuperRank", {
        giftDays: Qf
      }), Af = null === (tf = Wt("subscribed" === If)) || void 0 === tf ? void 0 : tf.text, Sf = kf && !lf && "subscribed" !== If && "pending" !== If && (0, wt.subscriptionsSold)() && !(0, Of.isMobileApp)(), [Vf, jf] = (0, bf.useState)(!0), Rf = (0, bf.useContext)(Xc);
      return (0, zf.jsxs)("div", {
        className: nf()("StoreTile StoreSuperRankTile", {
          StoreTileGift: lf,
          StoreSuperRankTileUrgent: "recharge" === If && ef,
          StoreSuperRankTileWithChip: df,
          StoreSuperRankTileGiftReady: "gift" === If,
          StoreHyperRankTile: kf
        }),
        ...(0, bc.n)(Jf(Tf.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Kf,
        onFocus: Kf,
        onClick: uf,
        children: [kf && (0, zf.jsx)(Ec.e, {
          className: "StoreHyperRankTileStage",
          wearer: Cf,
          active: wf && !Rf,
          turnable: !0
        }), !kf && (0, zf.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Tf.artUrl})`
          }
        }), lf && (0, zf.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, zf.jsxs)("div", {
          className: "StoreTileContent",
          children: [df && (0, zf.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: Yf,
            children: Yf
          }), (0, zf.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, zf.jsx)(pf.g, {
              tierId: (0, Ff.k)(rf).id
            })
          }), lf && (0, zf.jsx)("div", {
            className: "StoreTilePitch",
            children: Jf("store:giftPitch", {
              days: Qf
            })
          }), "recharge" === If && (0, zf.jsx)(wc, {
            daysLeft: Lf,
            totalDays: Ef,
            urgent: ef
          }), Af && (0, zf.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, zf.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Af
            })
          }), kf && (0, zf.jsx)(dc.g, {
            portrait: Uf
          }), !kf && (0, zf.jsx)(oc, {}), (0, zf.jsxs)("div", {
            className: "StoreTileActions",
            children: [Sf && (0, zf.jsx)(gt.c, {
              onOfferedChange: jf
            }), (0, ec.f)(Bf.product.tierId, rf) && (0, zf.jsx)(bc.j, {
              state: If,
              item: "superRank",
              price: Bf.price,
              busy: sf,
              highlight: Df,
              quiet: Sf && Vf,
              onAct: Xf,
              onNeedRecipient: of
            }), "needsRecipient" === If && (0, zf.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: Jf("store:pickRecipientFirst")
            }), "recharge" === If && ef && (0, zf.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Lf ? Jf("store:endsInOneDay") : Jf("store:endsInDays", {
                days: Lf
              })
            })]
          })]
        })]
      })
    }
    var Jc = If(1885),
      rc = If(1784),
      Tc = If(4633);

    function Oc() {
      return (0, zf.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var kc = If(1782),
      Kc = If(1903),
      lc = If(37459),
      Bc = If(4458);

    function Qc(ff) {
      let {
        character: tf,
        drawn: If,
        onDrawn: ef
      } = ff;
      const Lf = (0, bf.useRef)(null);
      if ((0, bf.useContext)(Xc)) return null;
      const Ef = (0, lc.b)(tf);
      return (0, zf.jsx)("div", {
        className: nf()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: If
        }),
        children: (0, zf.jsx)(bf.Suspense, {
          fallback: null,
          children: (0, zf.jsx)(Bc.e, {
            ref: Lf,
            framing: "store",
            turntableFromYaw: If ? Ef.yaw : null,
            onReady: () => {
              var ff, If;
              null === (ff = Lf.current) || void 0 === ff || ff.setOrbit(Ef), null === (If = Lf.current) || void 0 === If || If.setAllCosmetics(Kc.b[tf].cosmetics)
            },
            onDrawn: ef
          })
        })
      })
    }
    var Yc = If(4508),
      Ac = If(4511),
      Sc = If(4517),
      Vc = If(4657);
    const jc = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Rc = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Pc(ff) {
      var tf;
      let {
        tile: If,
        seasonPass: ef,
        canGoLive: Lf,
        live: df,
        busy: sf,
        highlight: Df,
        onLiveStart: uf,
        onLiveEnd: Xf,
        onOpen: of,
        onAct: Cf,
        onNeedRecipient: wf
      } = ff;
      const {
        t: Uf
      } = (0, af.B)(), {
        pack: Jf,
        state: rf
      } = If, Tf = md.c[Jf], Of = (0, md.f)(Jf), kf = (0, fc.q)(Jf), Kf = Gd.j[kf], lf = Rc.has(kf), {
        tier: Bf
      } = Tf, Qf = (0, Sc.e)(Jf), Yf = "legendary" === Bf || "mythic" === Bf || "ultra" === Bf, Af = (0, bf.useRef)(null);
      (0, kc.b)(Af, "epic" === Bf || Yf || lf);
      const [Sf, Vf] = (0, bf.useState)(!1);
      return !df && Sf && Vf(!1), (0, zf.jsxs)("div", {
        ref: Af,
        className: nf()("StoreCharacterCard", jc[Bf], {
          StoreCharacterCardOwned: "owned" === rf || "recipientOwns" === rf,
          StoreCharacterCardGift: (0, bc.o)(rf),
          StoreCharacterCardItem: void 0 === Of
        }),
        onPointerMove: ff => {
          "mouse" !== ff.pointerType || 0 === ff.movementX && 0 === ff.movementY || !Lf || df || void 0 === Of || uf()
        },
        onPointerLeave: Xf,
        children: [(0, zf.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: Kf && (0, zf.jsx)(Kf, {
            simple: !0
          })
        }), Yf && (0, zf.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, zf.jsxs)(Nf.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Jc.f)({
            kind: "pack",
            pack: Jf
          }, Date.now()),
          "data-store-item": Jf,
          onClick: ff => {
            (0, rc.d)(ff) && (ff.preventDefault(), of())
          },
          children: [(0, zf.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, zf.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, zf.jsx)("div", {
              className: nf()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Sf
              }),
              style: {
                backgroundImage: `url(${(0,fc.z)(Jf)})`
              }
            }), df && void 0 !== Of && (0, zf.jsx)(Qc, {
              character: Of,
              drawn: Sf,
              onDrawn: () => {
                Vf(!0)
              }
            })]
          }), (0, zf.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (tf = Tf.displayName) && void 0 !== tf ? tf : Jf
          }), (0, zf.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, zf.jsx)(Yc.c, {
              tier: Bf
            }), Qf && (0, zf.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, zf.jsx)(Ef.b, {
                name: "film"
              }), Uf("packPerks:badgeAnimated")]
            }), null !== ef && (0, Tc.N)(ef, Jf) && (0, zf.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: Uf("store:inBlockPass", {
                emoji: ef.emoji
              })
            })]
          })]
        }), (0, zf.jsx)("div", {
          className: "StoreCharacterScrim"
        }), lf && (0, zf.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, zf.jsx)(Oc, {})
        }), (0, zf.jsx)(Ac.c, {
          pack: Jf,
          iconOnly: !0,
          className: nf()({
            PackAnimatedBadgeBelowOwned: "owned" === rf
          })
        }), "owned" === rf && (0, zf.jsx)("span", {
          className: "StoreCharacterOwned",
          title: Uf("general:owned"),
          "aria-label": Uf("general:owned"),
          children: (0, zf.jsx)(Ef.b, {
            name: "check"
          })
        }), (0, zf.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, zf.jsx)(bc.j, {
            state: rf,
            item: Jf,
            price: (0, hd.d)(Jf),
            busy: sf,
            highlight: Df,
            onAct: Cf,
            onNeedRecipient: wf
          })
        })]
      })
    }

    function yc(ff) {
      let {
        tiles: tf,
        busy: If,
        highlightItem: ef,
        onOpen: Lf,
        onAct: nf,
        onNeedRecipient: Ef,
        livePack: af,
        setLivePack: df
      } = ff;
      const [sf] = (0, bf.useState)(Fd.f), Df = (0, Vc.d)();
      return (0, zf.jsx)("div", {
        className: "StoreCharacterGrid",
        children: tf.map((ff => (0, zf.jsx)(Pc, {
          tile: ff,
          seasonPass: Df,
          canGoLive: !sf,
          live: af === ff.pack,
          busy: If,
          highlight: ef === ff.pack,
          onLiveStart: () => {
            df(ff.pack)
          },
          onLiveEnd: () => {
            df((tf => tf === ff.pack ? null : tf))
          },
          onOpen: () => {
            Lf(ff.pack)
          },
          onAct: () => {
            nf(ff.pack)
          },
          onNeedRecipient: Ef
        }, ff.pack)))
      })
    }
    var mc = If(37479);

    function hc(ff) {
      let {
        title: tf
      } = ff;
      return (0, zf.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, zf.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: tf
        })
      })
    }

    function vc(ff) {
      let {
        mountAtOnce: tf,
        children: If
      } = ff;
      const ef = (0, bf.useRef)(null),
        [Lf, nf] = (0, bf.useState)(tf),
        Ef = (0, mc.c)();
      return (0, bf.useLayoutEffect)((() => {
        const ff = ef.current;
        ff && ff.getBoundingClientRect().top < ff.parentElement.getBoundingClientRect().bottom && nf(!0)
      }), []), Lf || Ef ? (0, zf.jsx)(zf.Fragment, {
        children: If
      }) : (0, zf.jsx)("div", {
        ref: ef
      })
    }

    function Nc(ff) {
      const [tf, If] = (0, bf.useState)(null), [ef, Lf] = (0, bf.useState)(ff.hidden);
      return ef !== ff.hidden && (Lf(ff.hidden), ff.hidden || If(null)), (0, zf.jsx)(Xc.Provider, {
        value: ff.hidden,
        children: (0, zf.jsx)(Gc, {
          ...ff,
          livePack: tf,
          setLivePack: If
        })
      })
    }
    const Gc = (0, bf.memo)(Zc, ((ff, tf) => tf.hidden));

    function Zc(ff) {
      let {
        layout: tf,
        livePack: If,
        setLivePack: bf,
        mountAtOnce: ef,
        bundleGift: Lf,
        superRankTotalDays: nf,
        busy: Ef,
        highlightItem: df,
        onOpen: sf,
        onAct: Df,
        onNeedRecipient: uf,
        dailyDropTile: Xf,
        dealBanner: of,
        rankWearer: Cf,
        portrait: wf
      } = ff;
      const {
        t: Uf
      } = (0, af.B)(), Jf = tf.packs.filter((ff => void 0 === (0, md.f)(ff.pack) && !(0, md.j)(ff.pack))), rf = tf.packs.filter((ff => void 0 !== (0, md.f)(ff.pack))), Tf = tf.packs.filter((ff => (0, md.j)(ff.pack))), Of = null === If;
      return (0, zf.jsxs)(zf.Fragment, {
        children: [(0, zf.jsx)(Nt.d, {
          className: "StoreSuperGems",
          gift: Lf,
          highlightSku: df,
          leadingTile: Xf,
          afterLeadingTile: of
        }), null !== tf.superRank && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)(hc, {
            title: Uf("store:rank")
          }), (0, zf.jsx)(Uc, {
            state: tf.superRank.state,
            urgent: tf.superRank.urgent,
            daysLeft: tf.superRankDaysLeft,
            totalDays: nf,
            recipientHasSuperRank: tf.recipientHasSuperRank,
            wearer: Cf,
            live: Of,
            portrait: wf,
            busy: Ef,
            highlight: "superRank" === df,
            onOpen: () => {
              sf("superRank")
            },
            onAct: () => {
              Df("superRank")
            },
            onNeedRecipient: uf
          })]
        }), (0, zf.jsxs)(vc, {
          mountAtOnce: ef,
          children: [Jf.length > 0 && (0, zf.jsxs)(zf.Fragment, {
            children: [(0, zf.jsx)(hc, {
              title: Uf("store:bundles")
            }), (0, zf.jsx)("div", {
              className: "StorePackGrid",
              children: Jf.map((ff => (0, zf.jsx)(bc.c, {
                pack: ff.pack,
                state: ff.state,
                busy: Ef,
                onOpen: () => {
                  sf(ff.pack)
                },
                onAct: () => {
                  Df(ff.pack)
                },
                onNeedRecipient: uf
              }, ff.pack)))
            })]
          }), (0, zf.jsxs)(vc, {
            mountAtOnce: ef,
            children: [(0, zf.jsx)(hc, {
              title: Uf("store:characters")
            }), (0, zf.jsx)(yc, {
              tiles: rf,
              busy: Ef,
              highlightItem: df,
              onOpen: sf,
              onAct: Df,
              onNeedRecipient: uf,
              livePack: If,
              setLivePack: bf
            }), Tf.length > 0 && (0, zf.jsxs)(zf.Fragment, {
              children: [(0, zf.jsx)(hc, {
                title: Uf("store:premiumItems")
              }), (0, zf.jsx)(yc, {
                tiles: Tf,
                busy: Ef,
                highlightItem: df,
                onOpen: sf,
                onAct: Df,
                onNeedRecipient: uf,
                livePack: If,
                setLivePack: bf
              })]
            })]
          })]
        })]
      })
    }

    function xc(ff) {
      let {
        giftName: tf,
        onChooseRecipient: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return tf ? (0, zf.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: bf("store:giftFor", {
          name: tf
        }),
        children: [Md.b, " ", bf("store:giftFor", {
          name: tf
        })]
      }) : (0, zf.jsxs)("div", {
        ...(0, sf.mb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: If,
        children: [Md.b, " ", bf("store:chooseRecipient")]
      })
    }

    function ic(ff) {
      return (0, Ff.e)(Date.now()) ? (0, zf.jsx)(Wc, {
        ...ff
      }) : (0, zf.jsx)(Mc, {
        ...ff
      })
    }

    function Mc(ff) {
      let {
        state: tf,
        wearer: If,
        mode: bf,
        giftName: ef,
        busy: Lf,
        highlight: nf,
        purchaseError: Ef,
        onBack: df,
        onChooseRecipient: sf,
        onAct: Df
      } = ff;
      const {
        t: uf
      } = (0, af.B)(), Xf = Wt("gift" !== bf);
      return (0, zf.jsx)(uc, {
        tierId: gf.p.id,
        wearer: If,
        onBack: df,
        recipient: "gift" === bf && (0, zf.jsx)(xc, {
          giftName: ef,
          onChooseRecipient: sf
        }),
        cta: (0, zf.jsx)(bc.j, {
          state: tf,
          item: "superRank",
          price: (0, pf.x)(Date.now()).price,
          busy: Lf,
          highlight: nf,
          onAct: Df,
          onNeedRecipient: sf
        }),
        afterCta: (0, zf.jsxs)(zf.Fragment, {
          children: [Xf && (0, zf.jsx)("span", {
            className: "StoreTileNote",
            children: Xf.text
          }), (null === Xf || void 0 === Xf ? void 0 : Xf.manageUrl) && (0, zf.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Xf.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: ff => {
              (0, Vt.f)(ff, Xf.manageUrl)
            },
            children: uf("payments:manageSubscription")
          }), Ef && (0, zf.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: uf(Ef)
          })]
        })
      })
    }

    function Wc(ff) {
      let {
        state: tf,
        daysLeft: If,
        wearer: ef,
        mode: Lf,
        giftName: nf,
        busy: Ef,
        highlight: df,
        purchaseError: sf,
        onBack: Df,
        onChooseRecipient: uf,
        onAct: Xf
      } = ff;
      const {
        t: of
      } = (0, af.B)(), Cf = Date.now(), wf = "gift" !== Lf, Uf = wf && "subscribed" === tf, Jf = wf && !Uf && "pending" !== tf && (0, wt.subscriptionsSold)(), [rf, Tf] = (0, bf.useState)(!0);
      return (0, zf.jsx)(uc, {
        tierId: gf.e.id,
        wearer: ef,
        onBack: Df,
        recipient: !wf && (0, zf.jsx)(xc, {
          giftName: nf,
          onChooseRecipient: uf
        }),
        cta: (0, zf.jsxs)(zf.Fragment, {
          children: ["recharge" === tf && If > 0 && (0, zf.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Cc(of, If)
          }), Jf && (0, zf.jsx)(gt.c, {
            onOfferedChange: Tf
          }), wf && (0, zf.jsx)(Zt, {
            showing: !0
          }), !Uf && (0, ec.f)(gf.e.id, Cf) && (0, zf.jsx)(bc.j, {
            state: tf,
            item: "superRank",
            price: (0, pf.x)(Cf).price,
            busy: Ef,
            highlight: df,
            quiet: Jf && rf,
            onAct: Xf,
            onNeedRecipient: uf
          })]
        }),
        afterCta: sf && (0, zf.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: of(sf)
        })
      })
    }
    var qc = If(4447);
    var gc = If(4243);

    function pc(ff) {
      let {
        state: tf,
        view: If,
        claiming: ef,
        onOpen: Lf
      } = ff;
      const {
        t: Ef
      } = (0, af.B)(), Df = (0, bf.useRef)(null), uf = "ready" === If.kind;
      return (0, kc.b)(Df, uf), (0, zf.jsxs)("div", {
        ref: Df,
        className: nf()("DailyDropTile", {
          DailyDropTileReady: uf
        }),
        children: [uf && (0, zf.jsx)(df.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, zf.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Ef("dailyDrop:name")
        }), (0, zf.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, zf.jsx)(gc.b, {
            className: "DailyDropTileBlock"
          }), (0, zf.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, zf.jsx)("span", {
              children: Ef("dailyDrop:basicItems")
            }), " ", (0, zf.jsx)("span", {
              children: Ef("dailyDrop:collected", {
                count: tf.collected.length,
                total: tf.total
              })
            })]
          })]
        }), "ready" === If.kind && (0, zf.jsx)(sf.q, {
          className: "DailyDropTileOpen",
          onClick: Lf,
          loading: ef,
          children: Ef("dailyDrop:open")
        }), "waiting" === If.kind && (0, zf.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Ef("dailyDrop:nextIn", {
            count: If.hours
          })
        })]
      })
    }
    var Fc = If(3019),
      Hc = If(2695);
    const fs = Math.PI / 180;

    function ts(ff) {
      return ff / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Is(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const bf = (ff / (2 * Math.PI / If) % If + If) % If;
      let ef = null,
        Lf = 1 / 0;
      for (let nf = 0; nf < If; nf++) {
        if (!tf[nf]) continue;
        const ff = Math.abs(nf - bf),
          Ef = Math.min(ff, If - ff);
        Ef < Lf && (ef = nf, Lf = Ef)
      }
      return ef
    }

    function bs(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const bf = Is(ff, tf, If);
      if (null === bf) return ff;
      const ef = ts(bf, If) - ff;
      return ff + ef - 2 * Math.PI * Math.round(ef / (2 * Math.PI))
    }
    const es = 32;

    function Ls(ff) {
      if (0 === ff.width || 0 === ff.height) return !0;
      const tf = document.createElement("canvas");
      tf.width = es, tf.height = es;
      const If = tf.getContext("2d", {
        willReadFrequently: !0
      });
      if (!If) return !0;
      If.drawImage(ff, 0, 0, es, es);
      const {
        data: bf
      } = If.getImageData(0, 0, es, es);
      for (let ef = 3; ef < bf.length; ef += 4)
        if (bf[ef] > 0) return !1;
      return !0
    }

    function ns(ff) {
      ff.width = 0, ff.height = 0
    }

    function Es() {
      return "hidden" === document.visibilityState
    }
    async function as(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Es() ? new Promise((ff => {
          const tf = () => {
            Es() || (document.removeEventListener("visibilitychange", tf), ff())
          };
          document.addEventListener("visibilitychange", tf)
        })) : Promise.resolve());
        const If = Math.min(tf(), 1e3);
        if (If <= 0) return null;
        const bf = await ff.captureFrame(If);
        if (null !== bf || !Es()) return null !== bf && Ls(bf) ? (ns(bf), null) : bf
      }
    }
    async function ds(ff, tf) {
      const If = performance.now();
      let bf = 0,
        ef = Es() ? If : null;
      const Lf = () => {
          Es() ? ef ??= performance.now() : null !== ef && (bf += performance.now() - ef, ef = null)
        },
        nf = () => {
          const ff = performance.now();
          return 3e3 - (ff - If - bf - (null === ef ? 0 : ff - ef))
        };
      document.addEventListener("visibilitychange", Lf);
      try {
        let If = await as(ff);
        for (; null === If && tf() && nf() > 0;) If = await as(ff, nf);
        return If
      } finally {
        document.removeEventListener("visibilitychange", Lf)
      }
    }
    var cs = If(3914);

    function ss(ff) {
      let {
        cosmetics: tf
      } = ff;
      return (0, zf.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, zf.jsx)(cs.b, {
          cosmetics: tf
        })
      })
    }

    function Ds(ff) {
      let {
        worn: tf,
        JL: If,
        rL: ef,
        prompting: Lf,
        className: df
      } = ff;
      const {
        t: sf
      } = (0, af.B)(), Df = (0, bf.useRef)(null), [uf, Xf] = (0, bf.useState)(null), [of, Cf] = (0, bf.useState)(!1), wf = (0, bf.useRef)([]), Uf = (0, bf.useRef)(null), Jf = (0, bf.useRef)(0), rf = (0, bf.useRef)(null), Tf = (0, bf.useRef)(!0), Of = (0, bf.useCallback)((() => {
        const ff = Uf.current,
          tf = wf.current,
          If = Is(Jf.current, tf),
          bf = null === If ? null : tf[If],
          ef = null === ff || void 0 === ff ? void 0 : ff.getContext("2d");
        ff && bf && ef && (ff.width === bf.width && ff.height === bf.height || (ff.width = bf.width, ff.height = bf.height), ef.clearRect(0, 0, ff.width, ff.height), ef.drawImage(bf, 0, 0))
      }), []);
      async function kf(ff, tf) {
        const If = performance.now(),
          bf = () => Df.current === ff;
        let ef = 0;
        for (const Lf of function() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const tf = [],
              If = new Set;
            for (let bf = ff / 2; bf >= 1 && Number.isInteger(bf); bf /= 2)
              for (let ef = 0; ef < ff; ef += bf) If.has(ef) || (If.add(ef), tf.push(ef));
            for (let bf = 0; bf < ff; bf++) If.has(bf) || tf.push(bf);
            return tf
          }()) {
          if (!bf()) break;
          ff.turnCamera(ts(Lf));
          const If = 0 === Lf ? await ds(tf, bf) : await as(tf);
          if (!bf()) {
            null !== If && ns(If);
            break
          }
          if (null !== If) wf.current[Lf] = If, ef++, 0 === Lf && Xf("stills");
          else if (0 === Lf) break
        }
        ef > 0 && console.info(`Lucky Skin Block's Before: ${ef} stills in ${Math.round(performance.now()-If)} ms`)
      }

      function Kf(ff) {
        var tf, If;
        (null === (tf = rf.current) || void 0 === tf ? void 0 : tf.pointerId) === ff.pointerId && (rf.current = null, Tf.current || (Jf.current = bs(Jf.current, wf.current), Of(), null === (If = Df.current) || void 0 === If || If.turnCamera(Jf.current)))
      }(0, bf.useEffect)((() => {
        "stills" === uf && Of()
      }), [uf, Of]), (0, bf.useEffect)((() => () => {
        for (const ff of wf.current) ff && ns(ff);
        wf.current = []
      }), []);
      const lf = Lf,
        Bf = lf ? {
          onPointerDown: ff => {
            null === rf.current && (ff.currentTarget.setPointerCapture(ff.pointerId), rf.current = {
              pointerId: ff.pointerId,
              startX: ff.clientX,
              startTurn: Jf.current
            })
          },
          onPointerMove: ff => {
            const tf = rf.current;
            var If;
            null !== tf && tf.pointerId === ff.pointerId && (Jf.current = tf.startTurn - (ff.clientX - tf.startX) * fs, Of(), Tf.current || null === (If = Df.current) || void 0 === If || If.turnCamera(Jf.current))
          },
          onPointerUp: Kf,
          onPointerCancel: Kf
        } : {};
      return (0, zf.jsxs)("div", {
        className: nf()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: lf
        }, df),
        children: [(0, zf.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, zf.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...Bf,
            children: ["stills" === uf && (0, zf.jsx)("canvas", {
              ref: Uf,
              className: "DailyDropRevealBeforeStill"
            }), "head" === uf && (0, zf.jsx)(ss, {
              cosmetics: tf
            }), null === uf && (0, zf.jsx)(Qf.d, {})]
          }), (0, zf.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: sf("dailyDrop:before")
          })]
        }), (0, zf.jsx)(Ef.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, zf.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, zf.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, zf.jsx)("div", {
              className: nf()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: of
              }),
              children: (0, zf.jsx)(bf.Suspense, {
                fallback: null,
                children: (0, zf.jsx)(Bc.e, {
                  ref: Df,
                  onReady: () => {
                    var ff, If;
                    null === (ff = Df.current) || void 0 === ff || ff.resetCamera(), null === (If = Df.current) || void 0 === If || If.setAllCosmetics(tf)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const ff = Df.current;
                        if (!ff) return;
                        const tf = ff.getDevTools();
                        try {
                          tf && await kf(ff, tf)
                        } catch (Lf) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Lf)
                        } finally {
                          Tf.current = !1
                        }
                        if (Df.current !== ff) return;
                        wf.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, vI.p)("daily_drop.before_head", "no_front_still"), Xf("head")), null === rf.current && (Jf.current = bs(Jf.current, wf.current)), ff.turnCamera(Jf.current), Of(), ff.updateCosmetic(If, ef);
                        const bf = new Promise((ff => {
                          setTimeout(ff, 1e4)
                        }));
                        await Promise.race([ff.ensureReadyForCapture(If), bf]).catch((ff => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ff)
                        })), Df.current === ff && Cf(!0)
                      }()
                    }))
                  }
                })
              })
            }), !of && (0, zf.jsx)(Qf.d, {}), (0, zf.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Bf
            })]
          }), (0, zf.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: sf("dailyDrop:after")
          })]
        })]
      })
    }
    const zs = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      us = {
        opening: 900,
        shrinking: 700
      };

    function Xs(ff) {
      let {
        drop: tf,
        onClose: If
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), {
        userContext: Lf
      } = (0, Uf.c)(), {
        state: df,
        view: Df
      } = (0, vI.v)(), [uf, Xf] = (0, bf.useState)("closed"), [of] = (0, bf.useState)((() => ({
        ...Lf.getPlayerCosmetics()
      }))), [Cf] = (0, bf.useState)((() => (0, vI.g)(tf, of))), [wf, Jf] = (0, bf.useState)(!1), [rf, Tf] = (0, bf.useState)(!1), [Of] = (0, bf.useState)((() => null === df ? Promise.resolve(null) : iI(df))), [kf, Kf] = (0, bf.useState)(null), lf = (0, yI.b)(), {
        gameState: Bf
      } = (0, Af.m)(["gameState"]);
      async function Qf() {
        const ff = await Of;
        lf.current && (null === ff ? (If(), async function(ff) {
          let tf = null;
          try {
            const If = await xI();
            null === ff || ff.remindersOn || null !== ZI.l.getItem(If) || (tf = If)
          } catch (bf) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", bf)
          }
          if (null === tf) return void await (0, NI.j)("dailyDrop");
          const If = tf;
          await (0, NI.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              ZI.l.setItem(If, !0), WI(null)
            }
          })
        }(df)) : ((0, NI.f)(), Kf(ff), Xf("remind")))
      }

      function Yf(ff) {
        null !== kf && function(ff, tf) {
          ZI.l.setItem(ff.askedKey, !0), (0, PI.i)(), (0, vI.p)("daily_drop.remind", tf ? "yes" : "no"), tf && WI(ff.requester)
        }(kf, ff), If()
      }(0, bf.useEffect)((() => {
        (0, vI.p)("daily_drop.reveal_step", uf)
      }), [uf]), (0, bf.useEffect)((() => {
        const ff = us[uf];
        if (void 0 === ff) return;
        const tf = setTimeout((() => {
          Xf(zs[uf])
        }), ff);
        return () => {
          clearTimeout(tf)
        }
      }), [uf]);
      const Sf = ef(`dailyDrop:kind_${Cf.JL}`),
        Vf = df && ef("dailyDrop:collected", {
          count: df.collected.length,
          total: df.total
        }),
        jf = "revealed" === uf || "shrinking" === uf,
        Rf = "equip" !== uf && "remind" !== uf;
      return (0, zf.jsx)(Sn.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === uf ? () => {
          Yf(!1)
        } : If,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, zf.jsxs)("div", {
          className: nf()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === uf,
            DailyDropRevealShrinking: "shrinking" === uf,
            DailyDropRevealFiguresShown: "shrinking" === uf || "equip" === uf || "remind" === uf
          }),
          children: [(0, zf.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, zf.jsx)(Ds, {
              className: "DailyDropRevealStageFigures",
              worn: of,
              JL: Cf.JL,
              rL: Cf.rL,
              prompting: !Rf
            }), ("closed" === uf || "opening" === uf) && (0, zf.jsx)(gc.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === uf
            }), jf && (0, zf.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, zf.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Fc.i)(Cf.JL,Cf.rL).previewTex}.png`,
                alt: Sf,
                draggable: !1
              })
            })]
          }), Rf && (0, zf.jsxs)(zf.Fragment, {
            children: [(0, zf.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, zf.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: jf ? Sf : ef("dailyDrop:name")
              }), "closed" === uf && (0, zf.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: ef("dailyDrop:tapToOpen")
              }), "revealed" === uf && (0, zf.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: ef("dailyDrop:tapToContinue")
              })]
            }), (0, zf.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": ef("closed" === uf ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Xf(zs[uf])
              }
            })]
          }), "equip" === uf && (0, zf.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, zf.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Sf
            }), (0, zf.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: ef("dailyDrop:equipQuestion")
            }), (0, zf.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, zf.jsx)(sf.i, {
                className: "DailyDropRevealButton",
                disabled: wf,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, vI.p)("daily_drop.not_now", tf), Qf()
                },
                children: ef("dailyDrop:notNow")
              }), (0, zf.jsx)(sf.i, {
                className: "DailyDropRevealButton",
                loading: wf,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, vI.p)("daily_drop.equip", tf), Jf(!0), Tf(!1);
                    try {
                      await (0, vI.e)(Lf, Cf.JL, Cf.rL)
                    } catch (ff) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ff), Jf(!1), void Tf(!0)
                    }
                    await Qf()
                  }()
                },
                children: ef("dailyDrop:equip")
              })]
            }), rf && (0, zf.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: ef("dailyDrop:equipFailed")
            }), !(0, Af.d)(Bf) && (0, zf.jsxs)(Hc.d, {
              disabled: wf,
              onClick: () => {
                var ff;
                (0, vI.p)("daily_drop.customise", tf), ff = Cf.JL, nb.f.Os(Kn, ff), Af.c.set({
                  openEverythingMenuName: EI.r.CUSTOMISATION
                }), If()
              },
              children: [ef("dailyDrop:customise"), " ", (0, zf.jsx)(Ef.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Vf && (0, zf.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Vf, "waiting" === (null === Df || void 0 === Df ? void 0 : Df.kind) && ` \xb7 ${ef("dailyDrop:nextInInline",{count:Df.hours})}`]
            })]
          }), "remind" === uf && (0, zf.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, zf.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: ef("dailyDrop:remindTitle")
            }), (0, zf.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ef("dailyDrop:remindSubtitle")
            }), (0, zf.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, zf.jsx)(sf.i, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Yf(!1)
                },
                children: ef("dailyDrop:remindNo")
              }), (0, zf.jsx)(sf.q, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Yf(!0)
                },
                children: ef("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function os() {
      return zt(st.D, null !== zL.appBridge.appHello && null === (0, wt.appHelloStore)())
    }

    function Cs() {
      const {
        t: ff
      } = (0, af.B)();
      return os() ? (0, zf.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: ff("dailyDrop:updateAppToBuy")
      }) : null
    }

    function ws(ff, tf) {
      const {
        t: If
      } = (0, af.B)(), ef = function(ff, tf) {
        const {
          state: If,
          view: ef
        } = (0, vI.v)(), [Lf, nf] = (0, bf.useState)(!1), [Ef, af] = (0, bf.useState)(!1), [df, sf] = (0, bf.useState)(null), Df = (0, bf.useRef)(null), zf = (0, bf.useRef)(!1), uf = tf && "ready" === (null === ef || void 0 === ef ? void 0 : ef.kind);
        (0, bf.useEffect)((() => {
          ff ? uf && !zf.current && (zf.current = !0, (0, vI.p)("daily_drop.shown", "tile")) : zf.current = !1
        }), [ff, uf]), (0, bf.useEffect)((() => {
          ff || (wf(), af(!1))
        }), [ff]);
        const Xf = ff && null === df && !(0, vI.o)(ef);
        (0, bf.useEffect)((() => {
          Xf && Af.c.set({
            openEverythingMenuName: EI.r.CUSTOMISATION
          })
        }), [Xf]);
        const of = (0, bf.useRef)(!1), Cf = (0, bf.useRef)(ff);

        function wf() {
          null !== Df.current && (Df.current = null, sf(null))
        }
        return Cf.current = ff, {
          state: If,
          view: ef,
          claiming: Lf,
          claimFailed: Ef,
          reveal: df,
          open: async function() {
            if (!of.current) {
              of.current = !0, nf(!0), af(!1);
              try {
                const {
                  state: ff,
                  drop: tf
                } = await (0, vI.b)();
                if (null === ff || null === tf) return;
                if (!Cf.current) return;
                (0, vI.p)("daily_drop.open", tf), Df.current = {
                  state: ff,
                  drop: tf
                }, sf(Df.current)
              } catch (ff) {
                console.error("Failed to claim the Lucky Skin Block", ff), Cf.current && af(!0)
              } finally {
                of.current = !1, nf(!1)
              }
            }
          },
          closeReveal: wf
        }
      }(ff, tf);
      return {
        shown: (0, vI.o)(ef.view) || null !== ef.reveal,
        tile: ef.state && ef.view && (0, zf.jsx)(pc, {
          state: ef.state,
          view: ef.view,
          claiming: ef.claiming,
          onOpen: ef.open
        }),
        claimFailed: ef.claimFailed && (0, zf.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: If("dailyDrop:claimFailed")
        }),
        reveal: ef.reveal && (0, zf.jsx)(Xs, {
          drop: ef.reveal.drop,
          onClose: ef.closeReveal
        })
      }
    }

    function Us(ff) {
      let {
        show: tf
      } = ff;
      const If = ws(tf, tf);
      return (0, xt.A)(tf && If.shown, (0, xt.E)(), (ff => {
        (0, vI.p)("daily_drop.store_only_open", ff)
      })), tf && If.shown ? (0, zf.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [If.claimFailed, If.tile && (0, zf.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [If.tile, (0, zf.jsx)(Cs, {})]
        }), If.reveal]
      }) : null
    }
    var rs = If(4253),
      Ts = If(4555),
      Os = If(37483),
      ks = If(37488);

    function Ks(ff) {
      let {
        view: tf,
        highlight: If,
        scrollSignal: ef,
        onScrolledIntoView: Lf
      } = ff;
      const {
        t: nf
      } = (0, af.B)(), {
        purchaseUnderWay: Ef,
        notice: df,
        needsLogin: sf,
        buyPack: Df
      } = (0, ks.f)("banner");
      (0, rs.Q)(tf.arm, "banner");
      const uf = (0, bf.useRef)(null);
      return (0, bf.useEffect)((() => {
        var ff;
        ef > 0 && (null === (ff = uf.current) || void 0 === ff || ff.scrollIntoView({
          block: "nearest"
        }), Lf())
      }), [ef]), (0, zf.jsxs)("div", {
        ref: uf,
        className: "NewPlayerDealBanner",
        children: [(0, zf.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, zf.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: nf("newPlayerDeal:title")
          }), (0, zf.jsx)(Os.d, {
            endsAt: tf.endsAt
          })]
        }), (0, zf.jsx)(Os.f, {
          view: tf,
          needsLogin: sf,
          busy: Ef,
          highlight: If,
          onBuy: ff => {
            Df(tf, ff)
          }
        }), (0, zf.jsx)(Ts.f, {
          notice: df,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    If(37485);
    var ls = If(3920),
      Bs = If(4262);

    function Qs(ff) {
      let {
        wallet: tf,
        close: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return (0, zf.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, zf.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, zf.jsx)("span", {
            children: bf("newPlayerDeal:giftable")
          }), (0, zf.jsx)(ls.b, {
            amount: (0, et.getGiftableBalance)(tf)
          }), (0, zf.jsx)("span", {
            children: bf("newPlayerDeal:ungiftable")
          }), (0, zf.jsx)(ls.b, {
            amount: tf.ungiftable
          })]
        }), (0, zf.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: bf("newPlayerDeal:ungiftableWhy")
        }), (0, zf.jsx)(sf.q, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: If,
          children: bf("general:ok")
        })]
      })
    }

    function Ys(ff) {
      bt.NotificationProvider.showCustomPopup({
        body: tf => (0, zf.jsx)(Qs, {
          wallet: ff,
          close: tf
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const As = {
        kind: "board"
      },
      Ss = {
        display: "none"
      };
    let Vs = !1;
    (0, xt.q)(Pt.prefetchBillingOfferings);
    const Rs = (0, bf.memo)((function(ff) {
      var tf;
      let {
        show: ef
      } = ff;
      const {
        t: Lf
      } = (0, af.B)(), {
        userContext: Ef
      } = (0, Uf.c)(), df = (0, wt.usePurchasesAllowed)(), sf = Ef !== Pf.NULL_USER_CONTEXT, Df = (0, Wd.l)(Ef, ef), [uf, Xf] = (0, Tf.b)(), {
        page: of,
        urlMode: Cf,
        goTo: wf
      } = (0, qd.h)(), Jf = function(ff) {
        return "superRank" === ff.kind ? "superRank" : "pack" === ff.kind ? ff.pack : null
      }(of), {
        openEverythingMenuName: rf,
        gameState: Of
      } = (0, Af.m)(["openEverythingMenuName", "gameState"]), kf = null !== rf, Kf = "landingPage" === Of;
      ! function(ff, tf) {
        const [ef] = (0, bf.useState)(Fd.f), [Lf, nf] = (0, bf.useState)(!1);
        ef && tf && !Lf && nf(!0);
        const Ef = (0, Ae.u)(),
          af = ef && Lf && ff && !Ef;
        (0, bf.useEffect)((() => {
          if (!af) return;
          let ff = null,
            tf = null,
            bf = null;
          const ef = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Tt.getBillingClient)().purchaseUnderWay,
            Lf = () => {
              var If;
              null === (If = bf) || void 0 === If || If(), bf = null, null !== ff && (clearTimeout(ff), ff = null), null !== tf && (clearTimeout(tf), tf = null)
            },
            nf = () => {
              (0, gd.n)(!1), (0, gd.l)(!1), Lf(), ff = setTimeout((() => {
                ff = null, bf = (0, pd.e)((() => {
                  bf = null, ef() ? nf() : ((0, gd.n)(!0), tf = setTimeout((() => {
                    tf = null, bf = (0, pd.e)((() => {
                      bf = null, ef() ? nf() : (0, gd.l)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => If(6483))).then((ff => {
                    ff.startBackgroundGameSetup()
                  }), (ff => {
                    console.warn("Background game setup: its chunk failed to load", ff)
                  })))
                }))
              }), 2e3)
            };
          for (const If of Hd) window.addEventListener(If, nf, {
            capture: !0,
            passive: !0
          });
          return nf(), () => {
            for (const ff of Hd) window.removeEventListener(ff, nf, {
              capture: !0
            });
            Lf(), (0, gd.n)(!1), (0, gd.l)(!1)
          }
        }), [af])
      }(ef && kf && Kf, "pack" === of.kind), (0, Ct.k)(ef), (0, bf.useEffect)((() => {
        kf && (0, Pt.prefetchBillingOfferings)()
      }), [kf]), (0, bf.useEffect)((() => {
        kf && !ef && Kf && (0, fc.D)()
      }), [kf, ef, Kf]);
      const [lf, Bf] = (0, bf.useState)(0), [Qf, Yf] = (0, bf.useState)(null), [Sf, Vf] = (0, bf.useState)(null), [jf, Rf] = (0, bf.useState)(null), [yf, mf] = (0, bf.useState)(null), [hf, Nf] = (0, bf.useState)(0), Gf = (0, bf.useRef)(null), Zf = (0, bf.useRef)(null), [xf, Mf] = (0, bf.useState)(!1), Wf = (0, bf.useRef)(null), qf = (0, bf.useRef)(null), gf = (0, bf.useRef)(null), Ff = (0, bf.useRef)(!1), Hf = (0, xt.E)(), ft = (0, bf.useRef)(0);

      function tt() {
        Bf((ff => ff + 1))
      }(0, bf.useEffect)((() => {
        if (ef) {
          if (Vs = !0, (0, xt.h)(), Hf && Hf.seq !== ft.current) {
            var ff;
            ft.current = Hf.seq, "loginResume" !== Hf.source && (0, xt.x)();
            const tf = (0, xt.b)(Hf);
            Cf || wf(tf), mf(null !== (ff = Hf.highlight) && void 0 !== ff ? ff : null);
            const If = "newPlayerDeal" === Hf.source || "loginResume" === Hf.source && void 0 !== Hf.highlight && (0, rs.h)(Ef).includes(Hf.highlight);
            Nf((ff => If ? ff + 1 : 0)), Vf(null), "gift" === Hf.mode && Hf.giftRecipientName ? Df.choose(Hf.giftRecipientName, "prefilled") : Df.clear(), "gift" !== Hf.mode || Hf.giftRecipientName || tt()
          }
        } else Nf(0)
      }), [ef, Hf]), (0, xt.A)(ef, Hf, (ff => {
        (0, Ht.reportAnalyticsClick)({
          id: "store.open",
          value: ff
        })
      }));
      const It = (0, rs.N)(),
        bt = null !== yf && null === It && null === (0, rs.k)((0, rs.e)(Ef)) && (0, rs.h)(Ef).includes(yf);
      (0, bf.useEffect)((() => {
        if (!yf) return;
        const ff = setTimeout((() => {
          mf(null)
        }), bt ? 15e3 : 4e3);
        return () => {
          clearTimeout(ff)
        }
      }), [yf, bt]), (0, bf.useLayoutEffect)((() => {
        if (!ef) return qf.current = null, void(gf.current = null);
        var ff, tf;
        if (Jf) return qf.current = Jf, void(null === (ff = Zf.current) || void 0 === ff || null === (tf = ff.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === tf || tf.focus());
        const If = Gf.current;
        if (If && qf.current) {
          const ff = gf.current;
          null !== ff && (If.scrollTop = ff);
          const tf = If.querySelector(`[data-store-item="${qf.current}"]`);
          if (tf) {
            const bf = tf.getBoundingClientRect(),
              ef = If.getBoundingClientRect();
            tf.focus({
              preventScroll: null !== ff && bf.bottom > ef.top && bf.top < ef.bottom
            })
          }
          qf.current = null
        }
      }), [Jf, ef]), (0, bf.useEffect)((() => {
        Vf(null)
      }), [Df.query, Jf]), (0, bf.useEffect)((() => {
        if (!jf) return;
        const ff = setTimeout((() => {
          Rf(null)
        }), 8e3);
        return () => {
          clearTimeout(ff)
        }
      }), [jf]);
      const Lt = Ef.superRankInfo,
        nt = Ef.getOwnedCosmeticPacks(),
        Et = (0, Md.n)(Df.query),
        dt = (0, Md.f)({
          mode: Et,
          playerKnown: sf,
          superRankInfo: Lt,
          soldTierId: (0, pf.x)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: nt,
          packs: md.v,
          recipient: Df.recipient
        }),
        ct = Ef.isLoggedIn();
      (0, bf.useEffect)((() => {
        if (!ct || !ef) return;
        const ff = (0, rs.h)(Ef),
          tf = (0, xt.x)((tf => !0 !== tf.newPlayerDeal && !ff.includes(tf.item))),
          If = tf && (0, Md.l)(tf, md.v);
        tf && If && ((0, Ht.reportAnalyticsClick)({
          id: "store.login_resume",
          value: tf.item
        }), (0, xt.k)(If))
      }), [ct, ef]);
      const st = ef && "gift" === Et,
        Dt = (0, bf.useRef)(st);
      Dt.current = st;
      const zt = "none" !== Df.recipient.status,
        ut = (0, bf.useRef)(!1);
      (0, bf.useEffect)((() => {
        st ? zt && !ut.current && (ut.current = !0, async function(ff) {
          var tf;
          if ("gift" === (null === (tf = (0, Bs.i)()) || void 0 === tf ? void 0 : tf.show)) return void Ys(Bs.b);
          const If = await (0, et.getPremiumCurrencyWallet)();
          null !== If && If.ungiftable > 0 && ff() && Ys(If)
        }((() => Dt.current))) : ut.current = !1
      }), [st, zt]);
      const Xt = (0, Md.q)({
        superRankDaysLeft: dt.superRankDaysLeft,
        openedThisSession: Vs || ef,
        seenNewItems: (0, xt.e)()
      });
      (0, bf.useEffect)((() => {
        (0, xt.u)(Xt)
      }), [Xt]);
      const ot = "self" === Et,
        Ut = ws(ef, ef && ot && "board" === of.kind);
      if (!ef || !df) return xf && Mf(!1), null;
      const Jt = Xf > uf && uf <= 700,
        rt = !Jt && Xf <= 420,
        Ot = "gift" === Et ? (0, Md.i)(Df.recipient) : null,
        kt = null !== Qf,
        Kt = "gift" === Et ? {
          name: Ot,
          cosmetics: Df.recipientCosmetics,
          gift: !0
        } : {
          name: sf && Ef.getPlayerName() || null,
          cosmetics: Ef.getPlayerCosmetics(),
          gift: !1
        };

      function lt(ff, tf) {
        (0, Ht.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${tf?"gift":"self"}:${ff}`
        }), tf && (Df.recordGift(tf.name, ff), Bt(tf))
      }

      function Bt(ff) {
        (0, Wd.i)({
          name: ff.name,
          cosmetics: ff.cosmetics
        }), wf(As), Rf((tf => {
          var If;
          return {
            name: ff.name,
            seq: (null !== (If = null === tf || void 0 === tf ? void 0 : tf.seq) && void 0 !== If ? If : 0) + 1
          }
        }))
      }
      async function Qt(ff) {
        var tf, If;
        if (Ff.current) return;
        Vf(null), mf(null);
        const bf = "gift" === Et ? {
          name: (0, Md.i)(Df.recipient),
          cosmetics: Df.recipientCosmetics
        } : null;
        if (bf && !bf.name) return void tt();
        const ef = "superRank" === ff ? (0, pf.x)(Date.now()).id : (0, hd.c)(ff),
          Lf = (0, xt.d)();
        Ff.current = !0;
        const nf = await (0, Zd.k)(ef, null !== (tf = null === bf || void 0 === bf ? void 0 : bf.name) && void 0 !== tf ? tf : null, vf.d, Lf);
        if (Ff.current = !1, !nf) return;
        Yf(ff);
        const Ef = await et.premiumCurrencyWalletStore.purchase(ef, null !== (If = null === bf || void 0 === bf ? void 0 : bf.name) && void 0 !== If ? If : null, nf, Lf);
        if (Yf(null), Ef) return Ef === vd.b.rankTierNotSold && (0, Ct.e)(ef), void Vf(Ef);
        lt(ff, bf), bf ? (0, xd.f)(nf) : (0, qc.c)(ef)
      }
      const Yt = nf()("Store", {
        StoreGift: "gift" === Et,
        StorePortrait: Jt,
        StoreCompact: rt
      });
      let At = null;
      if ("pack" === of.kind) {
        const ff = of.pack,
          tf = dt.packs.find((tf => tf.pack === ff)),
          If = "error" === Df.recipient.status ? Df.recipient.error : null,
          bf = null !== Sf && void 0 !== Sf ? Sf : If;
        At = (0, zf.jsx)("div", {
          ref: Zf,
          className: "CosmeticShopContainer",
          children: (0, zf.jsx)(Gd.e, {
            pack: ff,
            onBack: () => {
              wf(As)
            },
            onPurchased: () => {
              lt(ff, null)
            },
            giftCta: tf && (0, zf.jsx)(bc.j, {
              state: "gift" === Et ? tf.state : "needsRecipient",
              item: ff,
              price: (St = ff, "superRank" === St ? (0, pf.x)(Date.now()).price : (0, hd.d)(St)),
              busy: kt,
              onAct: () => {
                Qt(ff)
              },
              onNeedRecipient: () => {
                Wf.current ? Wf.current.focus() : (wf(As), tt())
              },
              highlight: yf === ff
            }),
            giftNote: bf && Lf(bf),
            recipientInput: (0, zf.jsx)(Ic.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Lf("socialBar:enterPlayerName"),
              giftRecipient: Df,
              inputRef: Wf,
              text: Df.query
            }),
            onBuyForYourself: Df.clear,
            ownedPacks: nt,
            startAsGift: "gift" === Et,
            highlightCta: yf === ff
          }, ff)
        })
      }
      var St;
      "superRank" === of.kind && null !== dt.superRank && (At = (0, zf.jsx)("div", {
        ref: Zf,
        className: nf()(Yt, "StoreDetailView"),
        children: (0, zf.jsx)(ic, {
          state: dt.superRank.state,
          daysLeft: dt.superRankDaysLeft,
          wearer: Kt,
          mode: Et,
          giftName: Ot,
          busy: kt,
          highlight: "superRank" === yf,
          purchaseError: Sf,
          onBack: () => {
            wf(As)
          },
          onChooseRecipient: () => {
            wf(As), tt()
          },
          onAct: () => {
            Qt("superRank")
          }
        })
      }));
      const Vt = null === At;
      return Vt && !xf && Mf(!0), Vt || xf ? (0, zf.jsxs)(zf.Fragment, {
        children: [At, (0, zf.jsxs)("div", {
          ref: Gf,
          className: Yt,
          style: Vt ? void 0 : Ss,
          onScroll: ff => {
            Vt && (gf.current = ff.currentTarget.scrollTop)
          },
          children: [(0, zf.jsx)("div", {
            className: "StoreTopRow",
            children: (0, zf.jsx)(tc.b, {
              selfName: sf ? Ef.getPlayerName() : "",
              giftRecipient: Df,
              suggestionsVersion: null !== (tf = null === jf || void 0 === jf ? void 0 : jf.seq) && void 0 !== tf ? tf : 0,
              pulseSignal: Vt ? lf : 0,
              disabled: kt || !sf
            })
          }), jf && (0, zf.jsxs)("div", {
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              Rf(null)
            },
            children: [(0, zf.jsx)(Nd.e, {
              showSignal: jf.seq
            }), Md.b, " ", Lf("store:giftSent", {
              name: jf.name
            })]
          }, jf.seq), !jf && Sf && (0, zf.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: Lf(Sf)
          }), ot && Ut.claimFailed, (0, zf.jsx)(Nc, {
            layout: dt,
            hidden: !Vt,
            mountAtOnce: null !== qf.current,
            bundleGift: "gift" === Et ? {
              recipientName: Ot,
              lookingUp: "pending" === Df.recipient.status,
              busy: kt,
              onNeedRecipient: tt,
              onSent: ff => {
                (0, Ht.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), Bt({
                  name: ff,
                  cosmetics: Df.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, Md.u)(Lt),
            busy: kt,
            highlightItem: yf,
            onOpen: function(ff) {
              (0, Ht.reportAnalyticsClick)({
                id: "store.item_open",
                value: ff
              }), wf((0, xt.c)(ff))
            },
            onAct: Qt,
            onNeedRecipient: tt,
            dailyDropTile: ot && Ut.tile,
            rankWearer: Kt,
            portrait: Jt,
            dealBanner: "self" === Et && null !== It && (0, zf.jsx)(Ks, {
              view: It,
              highlight: yf,
              scrollSignal: hf,
              onScrolledIntoView: () => {
                Nf(0)
              }
            })
          }), Ut.reveal]
        })]
      }) : At
    }));
    var Ps = If(4286),
      ys = If(11354),
      ms = If(11161),
      hs = If(5129),
      vs = If(2821),
      Ns = If(1651),
      Gs = If(4846),
      Zs = If(4977),
      xs = If(4850),
      is = If(5003),
      Ms = If(4988),
      Ws = If(5019),
      qs = If(4871),
      gs = If(3904),
      ps = If(2776),
      Fs = If(2865),
      Hs = If(2472),
      fD = If(4955),
      tD = If(4947),
      ID = If(2924),
      bD = If(1228);

    function eD(ff) {
      let {
        show: tf
      } = ff;
      return tf ? (0, zf.jsx)(LD, {}) : null
    }

    function LD() {
      const {
        t: ff
      } = (0, af.B)(), {
        followsLeader: tf,
        partyInformation: If
      } = (0, vs.k)(), {
        loading: ef,
        friends: Lf,
        requests: df,
        invites: Df,
        sameNetwork: uf
      } = (0, At.i)(), {
        userContext: Xf
      } = (0, Uf.c)(), {
        hideSocialLocationFrom: of
      } = (0, Af.m)(["hideSocialLocationFrom"]), Cf = bD.k && (0, ft.l)(of), [wf, Jf] = (0, bf.useState)(ID.h);
      (0, bf.useEffect)((() => {
        (0, ID.c)()
      }), []);
      const rf = df.map((ff => ff.name)),
        {
          state: Tf,
          recentRequesters: Of
        } = (0, qs.k)(),
        kf = new Map([...("loaded" === Tf.status ? Tf.recentPlayers : []).map((ff => [ff.preview.name, ff])), ...Of.map((ff => [ff.name, ff]))]);
      return (0, zf.jsx)("div", {
        className: "SocialMenu",
        children: (0, zf.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, zf.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, zf.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, zf.jsx)(Ms.b, {
                label: ff("socialBar:addFriend")
              }), (0, zf.jsx)(tD.c, {
                analyticsValue: "social_menu"
              }), (0, zf.jsx)(fD.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Df.length > 0 && (0, zf.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, zf.jsx)(Ms.b, {
                label: ff("socialBar:invites"),
                meta: Df.length
              }), Df.map((tf => (0, zf.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, zf.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, zf.jsx)(gs.b, {
                    invite: tf
                  })
                }), (0, zf.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, zf.jsx)(gs.c, {
                    invite: tf
                  })
                }), (0, zf.jsx)(sf.q, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, ps.h)(tf)
                  },
                  analyticsClick: (0, ps.i)(tf, !0, "social_menu"),
                  children: "playRequest" === tf.destination.kind ? ff("general:accept") : ff("general:join")
                }), (0, zf.jsx)(Ns.c, {
                  tooltipInner: (0, zf.jsx)(zf.Fragment, {
                    children: ff("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, zf.jsx)(sf.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === wf || void 0 === wf ? void 0 : wf.kind) && wf.inviteId === tf.id,
                    onClick: () => {
                      At.c.declineInvite(tf.id)
                    },
                    analyticsClick: (0, ps.i)(tf, !1, "social_menu"),
                    children: (0, zf.jsx)(Ef.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, tf.id)))]
            }), (0, zf.jsxs)("div", {
              className: nf()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !ef && 0 === df.length
              }),
              children: [(0, zf.jsx)(Ms.b, {
                label: (0, zf.jsxs)(zf.Fragment, {
                  children: [(0, zf.jsx)(Ef.b, {
                    name: Hs.e
                  }), " ", ff("socialBar:requests")]
                }),
                meta: (0, zf.jsxs)(zf.Fragment, {
                  children: [df.length, df.length === ft.o && (0, zf.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ff("socialBar:limitReached")
                  })]
                })
              }), ef && (0, zf.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, zf.jsx)(Qf.d, {})
              }), !ef && 0 === df.length && (0, zf.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ff("socialBar:noFriendRequests")
              }), !ef && df.length > 0 && (0, zf.jsx)("div", {
                className: "PlayerRows",
                children: (0, zf.jsx)(QE.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [df],
                  children: df.map(((tf, If) => {
                    const bf = kf.get(tf.name);
                    return (0, zf.jsxs)(xs.e, {
                      playerSocialPreview: tf,
                      zIndex: df.length - If,
                      padDefaultFocus: (0, ID.g)(wf, tf.name, If),
                      status: bf && (0, zf.jsx)(Ws.d, {
                        gameNameWithVariation: bf.gameNameWithVariation,
                        isPrivateLobby: bf.isPrivateLobby
                      }),
                      children: [(0, zf.jsx)(Ns.c, {
                        tooltipInner: (0, zf.jsx)(zf.Fragment, {
                          children: ff("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, zf.jsx)(sf.i, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Jf((0, ID.e)(rf, If)), (0, Fs.e)(tf.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, zf.jsx)(Ef.b, {
                            name: "check"
                          })
                        })
                      }), (0, zf.jsx)(Ns.c, {
                        tooltipInner: (0, zf.jsx)(zf.Fragment, {
                          children: ff("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, zf.jsx)(sf.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Jf((0, ID.e)(rf, If)), (0, Fs.e)(tf.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, zf.jsx)(Ef.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${tf.name}_${tf.isError}`)
                  }))
                })
              })]
            }), (0, zf.jsx)(Ws.g, {})]
          }), (0, zf.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, zf.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, zf.jsx)(Ms.b, {
                label: ff("socialBar:party")
              }), (0, zf.jsx)(Gs.d, {}), (0, zf.jsx)(Zs.c, {
                title: ff("socialBar:inviteFriendsToParty"),
                players: (0, Zs.j)(Lf, If),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), bD.k && !ef && uf.length > 0 && (0, zf.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, zf.jsx)(Ms.b, {
                label: (0, zf.jsxs)(zf.Fragment, {
                  children: [(0, zf.jsx)(Ef.b, {
                    name: "wifi"
                  }), " ", ff("socialBar:sameNetwork")]
                }),
                meta: uf.length
              }), (0, zf.jsx)(is.d, {
                players: uf,
                friends: Lf,
                followsLeader: tf
              })]
            }), (0, zf.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Cf && (0, zf.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, zf.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, zf.jsx)(Ef.b, {
                    name: "info-circle"
                  })
                }), (0, zf.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: ff("socialBar:locationIsHidden")
                })]
              }), (0, zf.jsx)(Ms.b, {
                label: (0, zf.jsxs)(zf.Fragment, {
                  children: [(0, zf.jsx)(Ef.b, {
                    name: Hs.c
                  }), " ", ff("socialBar:friends")]
                }),
                meta: (0, zf.jsxs)(zf.Fragment, {
                  children: [Lf.length, Lf.length >= (0, ft.b)(Xf.getPlayerRanks()) && (0, zf.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ff("socialBar:limitReached")
                  })]
                })
              }), ef && (0, zf.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, zf.jsx)(Qf.d, {})
              }), !ef && 0 === Lf.length && (0, zf.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ff("socialBar:noFriends")
              }), !ef && Lf.length > 0 && (0, zf.jsx)("div", {
                className: "PlayerRows",
                children: (0, zf.jsx)(QE.e, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [Lf],
                  children: Lf.map(((ff, If) => (0, zf.jsx)(xs.e, {
                    playerSocialPreview: ff,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: ff => {
                      At.c.removeFriendFromState(ff)
                    },
                    zIndex: Lf.length - If,
                    children: (0, zf.jsx)(xs.c, {
                      friend: ff,
                      followsLeader: tf,
                      analyticsSurface: "social_menu"
                    })
                  }, `${ff.name}_${ff.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var nD = If(4836),
      ED = If(4194),
      aD = If(2932),
      dD = If(4806),
      cD = If(1918);
    let sD = null,
      DD = 0;
    var zD = If(37492),
      uD = If(1364),
      XD = If(4641);

    function oD(ff) {
      let {
        count: tf,
        claiming: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return 0 === tf ? null : (0, zf.jsx)(sf.q, {
        className: "SeasonPassClaimAllButton",
        loading: If,
        onClick: () => {
          On.c.claimAll().catch((ff => {
            console.error("Failed to claim all season pass rewards", ff)
          }))
        },
        children: bf("seasonPass:claimAll", {
          count: tf
        })
      })
    }

    function CD(ff) {
      let {
        view: tf,
        claiming: If,
        tabs: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), {
        userContext: Lf
      } = (0, Uf.c)(), {
        config: df,
        state: sf,
        tier: Df,
        xpIntoTier: uf,
        xpForNextTier: Xf,
        placeholder: of
      } = tf, Cf = Date.now(), wf = (0, dD.p)(tf, Cf), Jf = Df >= df.tierCount, rf = !of && wf && !Jf && Xf > 0, Tf = Xf > 0 && !Jf ? Math.min(100, uf / Xf * 100) : 100, Of = (0, dD.i)(tf, Cf);
      return (0, zf.jsxs)("header", {
        className: nf()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== bf
        }),
        children: [(0, zf.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, zf.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, zf.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: ef("seasonPass:titleSeason", {
                season: (0, Tc.G)(ef, sf.seasonId)
              })
            }), (0, zf.jsx)(Ns.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, zf.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, zf.jsx)("li", {
                  children: ef("seasonPass:infoEarnXp", {
                    xp: zD.e
                  })
                }), (0, zf.jsx)("li", {
                  children: ef("seasonPass:infoTiers", {
                    xp: df.xpPerTier,
                    tiers: df.tierCount
                  })
                }), (0, zf.jsx)("li", {
                  children: ef("seasonPass:infoTracks")
                }), (0, zf.jsx)("li", {
                  children: ef("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, zf.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, zf.jsx)(Ef.b, {
              name: "hourglass"
            }), " ", wf ? ef("seasonPass:endsIn", {
              time: (0, XD.e)((tf.endsAtMs - Cf) / 6e4)
            }) : (0, Tc.d)(tf.claimEndsAtMs, ef, Cf)]
          })]
        }), (0, zf.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, zf.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, zf.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: ef("seasonPass:tier"),
              "aria-label": of ? void 0 : `${ef("seasonPass:tier")} ${Df}`,
              children: !of && Df
            }), (0, zf.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": of ? void 0 : Math.round(Tf),
              "aria-busy": of,
              children: [(0, zf.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Tf}%`
                }
              }), (0, zf.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!of && Jf && ef("seasonPass:passComplete"), rf && ef("seasonPass:xpProgress", {
                  xp: uf,
                  xpForNextTier: Xf
                })]
              })]
            }), rf && (0, zf.jsxs)(zf.Fragment, {
              children: [(0, zf.jsx)(Ef.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, zf.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Df + 1
              })]
            })]
          }), (0, zf.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [wf && !Jf && Of && (0, zf.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, zf.jsx)(Ef.b, {
                name: "angles-up"
              }), " ", ef("seasonPass:xpBoostActive", {
                multiplier: Of.multiplier,
                time: (0, XD.e)(Math.ceil((Of.endsAtMs - Cf) / 6e4))
              })]
            }), wf && !Jf && !Of && (0, zf.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: ef("seasonPass:playToEarn")
            }), Lf.type === uD.e.ANONYMOUS && (0, zf.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: ef("seasonPass:logInToKeep")
            })]
          })]
        }), (0, zf.jsx)(oD, {
          count: tf.claimable.length,
          claiming: If
        }), null !== bf && (0, zf.jsx)(hL.b, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: ef("seasonPass:title"),
          options: [{
            value: "pass",
            label: ef("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${ef("seasonPass:giftingTab")}`
          }],
          value: bf.value,
          onChange: bf.onChange,
          padTabs: "2"
        })]
      })
    }
    var wD = If(4678),
      UD = If(4548),
      JD = If(4667),
      rD = If(37471),
      TD = If(716);
    var OD = If(4680),
      kD = If(4468),
      KD = If(4503),
      lD = If(37501),
      BD = If(4217),
      QD = If(4225);

    function YD(ff) {
      let {
        reward: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), {
        userContext: bf
      } = (0, Uf.c)(), ef = (0, wf.e)(), Lf = bf.getOwnedCosmeticPacks(), nf = (0, Tc.v)(tf);
      if ("cosmetic" !== tf.kind || null === tf.pack || !Lf.includes(tf.pack) || null === nf) return null;
      const df = function(ff, tf, If) {
        if (0 === Object.keys(If.cosmetics).length) return null === If.emote ? null : (0, BD.o)(ff).includes(If.emote) ? [] : [
          ["emote", (0, BD.f)(ff, If.emote)]
        ];
        const bf = (0, QD.d)(ff.dailyDrop, tf);
        return (0, BD.i)(If.cosmetics, ff.getPlayerCosmetics(), tf, ((ff, tf) => (0, QD.h)(bf, ff, tf)))
      }(bf, Lf, nf);
      if (null === df) return null;
      const Df = 0 === df.length;
      return (0, zf.jsxs)(sf.i, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Df,
        onClick: () => {
          (0, lD.d)(bf, df), ef()
        },
        children: [Df && (0, zf.jsx)(Ef.b, {
          name: "check"
        }), If(Df ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    If(4795);

    function AD(ff, tf, If, bf, ef) {
      const Lf = (0, zf.jsxs)(zf.Fragment, {
        children: [(0, zf.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, zf.jsx)(wD.d, {
            reward: If
          })
        }), (0, zf.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, zf.jsx)("b", {
            children: ff("seasonPass:skipCardTitle", {
              tier: bf
            })
          }), (0, zf.jsx)("span", {
            children: ff("seasonPass:skipCardDetail", {
              reward: (0, Tc.n)(If, ff, tf)
            })
          })]
        })]
      });
      return (0, Zd.o)(ff("seasonPass:skipTitle"), Lf, ef, "seasonPassSkip")
    }
    async function SD(ff, tf) {
      const If = await On.c.skipToTier(ff, tf);
      return et.premiumCurrencyWalletStore.refresh(), null === If && (0, Ht.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ff}:${tf}`
      }), If
    }
    var VD = If(4791);

    function jD(ff, tf) {
      (0, wt.usePurchasesAllowed)(), (0, Ct.k)();
      const If = tf && (0, ec.f)(gf.e.id, Date.now());
      return (0, fa.l)() && (!ff || If)
    }

    function RD(ff) {
      let {
        waitingCount: tf,
        hasHyperRank: If,
        accruing: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = jD(If, bf), Ef = bf && (0, ec.f)(gf.e.id, Date.now()), df = (0, VD.e)(Lf && Ef);
      if (!Lf) return null;
      const Df = () => {
          (0, it.b)({
            productId: hd.j.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        uf = nf()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: df
        });
      return If ? (0, zf.jsxs)("div", {
        className: uf,
        children: [(0, zf.jsxs)(sf.z, {
          className: "SeasonPassHyperUpsellButton",
          onClick: Df,
          children: [Md.b, " ", ef("homePage:giftHyperRank")]
        }), df && (0, zf.jsx)(VD.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, zf.jsxs)("div", {
        className: uf,
        children: [tf > 0 && (0, zf.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === tf ? ef("seasonPass:hyperRewardWaiting") : ef("seasonPass:hyperRewardsWaiting", {
            count: tf
          })
        }), (0, zf.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, zf.jsxs)(sf.z, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              PD("seasonPass")
            },
            children: [(0, zf.jsx)(FE.c, {}), " ", ef("homePage:getHyperRank")]
          }), tf > 0 && (0, zf.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: tf
          })]
        }), Ef && (0, zf.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, zf.jsxs)(sf.db, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: ef("homePage:giftHyperRank"),
            onClick: Df,
            children: [Md.b, df ? (0, zf.jsxs)(zf.Fragment, {
              children: [(0, zf.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", ef("homePage:giftHyperRank")]
              }), (0, zf.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", ef("general:gift")]
              })]
            }) : (0, zf.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", ef("general:gift")]
            })]
          }), df && (0, zf.jsx)(VD.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function PD(ff) {
      (0, ec.f)(gf.e.id, Date.now()) ? (0, it.b)({
        productId: hd.j.id,
        start: "me",
        source: ff
      }) : (0, xt.k)({
        mode: "self",
        source: ff,
        openItem: "superRank"
      })
    }

    function yD(ff) {
      let {
        reward: tf,
        rewardKey: If,
        tileState: ef,
        claiming: Lf,
        hasHyperRank: nf,
        skipPrice: df,
        confirmedSkipPrice: Df,
        onClaim: uf,
        closePreview: Xf,
        reopenPreview: of
      } = ff;
      const {
        t: Cf,
        selectedLanguage: wf
      } = (0, af.B)(), Uf = (0, wt.usePurchasesAllowed)(), [Jf, rf] = (0, bf.useState)(!1), [Tf, Of] = (0, bf.useState)(null), kf = (0, bf.useRef)(!1), Kf = (0, bf.useRef)(!0), {
        tier: lf
      } = If;
      (0, bf.useEffect)((() => (Kf.current = !0, () => {
        Kf.current = !1
      })), []), (0, bf.useEffect)((() => {
        null === Df || kf.current || (kf.current = !0, rf(!0), SD(lf, Df).then((ff => {
          Kf.current ? (rf(!1), Of(ff)) : null !== ff && GI.j.showMessage({
            translationKey: ff
          })
        })))
      }), [Df, lf]);
      return (0, zf.jsxs)(zf.Fragment, {
        children: [(0, zf.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === ef && (0, zf.jsx)(YD, {
            reward: tf
          }), "claimable" === ef && (0, zf.jsx)(sf.q, {
            loading: Lf,
            padDefaultFocus: !0,
            onClick: uf,
            children: Cf("seasonPass:claimShort")
          }), (null !== df || Jf) && (0, zf.jsx)(sf.q, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Jf,
            padDefaultFocus: !0,
            onClick: () => {
              null !== df && (async ff => {
                Xf();
                const If = await AD(Cf, wf.code, tf, lf, ff);
                of(If ? ff : null)
              })(df)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${lf}:${df}`
            },
            children: (0, zf.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Cf("seasonPass:skipToTier", {
                tier: lf
              }), (0, zf.jsx)("span", {
                children: "\xb7"
              }), (0, zf.jsx)(ls.b, {
                amount: null !== df && void 0 !== df ? df : Df
              })]
            })
          }), !nf && Uf && (0, zf.jsxs)(sf.z, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Xf(), PD("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === tf.kind ? tf.id : tf.kind
            },
            children: [(0, zf.jsx)(FE.c, {}), " ", Cf("homePage:getHyperRank")]
          })]
        }), null !== Tf && (0, zf.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, zf.jsx)(Ef.b, {
            name: "triangle-exclamation"
          }), " ", Cf(Tf)]
        })]
      })
    }
    let mD = null;

    function hD(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      vD((0, zf.jsx)(ZD, {
        reward: ff,
        rewardKey: tf,
        confirmedSkipPrice: If
      }))
    }

    function vD(ff) {
      const tf = bt.NotificationProvider.showCustomPopup({
        body: ff
      });
      mD = tf, tf.getResult().finally((() => {
        mD === tf && (mD = null)
      }))
    }

    function ND() {
      var ff;
      null === (ff = mD) || void 0 === ff || ff.tearDownNotification()
    }
    const GD = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function ZD(ff) {
      var tf;
      let {
        reward: If,
        rewardKey: ef,
        confirmedSkipPrice: Lf
      } = ff;
      const {
        t: df,
        selectedLanguage: sf
      } = (0, af.B)(), {
        userContext: Df
      } = (0, Uf.c)(), uf = (0, On.g)("listen"), Xf = "loaded" === uf.status ? uf.view : null, of = (0, Tc.y)(If), Cf = (0, bf.useMemo)((() => null === of ? (0, Tc.v)(If) : null), [If, of]), {
        tier: wf,
        track: Jf
      } = ef, rf = null !== Xf && wf === Xf.config.tierCount, Tf = null !== (tf = null === Xf || void 0 === Xf ? void 0 : Xf.tileState(ef)) && void 0 !== tf ? tf : null, Of = (0, OD.f)((0, Tc.q)(If));
      return (0, zf.jsxs)("div", {
        className: nf()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Jf}`, {
          SeasonPassRewardPreviewFinal: rf
        }),
        children: [(0, zf.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, zf.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: df("seasonPass:previewTier", {
              tier: wf
            })
          }), (0, zf.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Jf ? (0, zf.jsx)(FE.c, {}) : (0, zf.jsx)(Ef.b, {
              name: "star"
            }), df("hyper" === Jf ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), rf && (0, zf.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: df("seasonPass:finalReward")
          })]
        }), (0, zf.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Tc.n)(If, df, sf.code)
        }), (0, zf.jsxs)("div", {
          className: nf()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Of.src
          }),
          style: null !== Of.src ? {
            "--previewGameArt": `url("${Of.src}")`
          } : void 0,
          children: [null !== of && (0, zf.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, zf.jsx)(kD.d, {
              profileEffect: of,
              name: Df.getPlayerName(),
              cosmetics: Df.getPlayerCosmetics()
            })
          }), null !== Cf && (0, zf.jsx)(MD, {
            outfit: Cf
          }), null === of && null === Cf && (0, zf.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, zf.jsx)(wD.d, {
              reward: If
            })
          })]
        }), null !== Xf && null !== Tf && "empty" !== Tf && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsxs)("div", {
            className: nf()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Tf}`),
            children: [(0, zf.jsx)(Ef.b, {
              name: GD[Tf]
            }), xD(df, Xf, ef, Tf, "superGemBonus" === If.kind)]
          }), (0, zf.jsx)(yD, {
            reward: If,
            rewardKey: ef,
            tileState: Tf,
            claiming: "loaded" === uf.status && uf.claimingKeys.has((0, dD.r)(ef)),
            hasHyperRank: Xf.state.hasHyperRank,
            skipPrice: (0, dD.p)(Xf) && ("free" === Jf || Xf.state.hasHyperRank) ? (0, JD.i)(Xf.config, Xf.state.xp, wf) : null,
            confirmedSkipPrice: Lf,
            onClaim: () => {
              On.c.claim(ef)
            },
            closePreview: ND,
            reopenPreview: ff => {
              hD(If, ef, ff)
            }
          })]
        })]
      })
    }

    function xD(ff, tf, If, bf, ef) {
      let {
        tier: Lf,
        track: nf
      } = If;
      const Ef = "hyper" === nf && !tf.state.hasHyperRank;
      switch (bf) {
        case "claimed":
          return ff("seasonPass:claimed");
        case "claimable":
          return ff(ef ? "superGemBonuses:previewClaimable" : "seasonPass:previewClaimable");
        case "needsHyper":
          return ff("seasonPass:previewNeedsHyper");
        default:
          return (0, dD.p)(tf) ? ff(Ef ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Lf
          }) : ff("seasonPass:seasonOver")
      }
    }

    function iD(ff) {
      return void 0 !== ff && !((tf = ff).endsWith("_none") || tf === TD.h);
      var tf
    }

    function MD(ff) {
      let {
        outfit: tf
      } = ff;
      const {
        userContext: If
      } = (0, Uf.c)(), ef = (0, bf.useRef)(null), {
        previewEmote: Lf,
        playEmote: nf
      } = (0, KD.e)(), Ef = tf.emote;
      return (0, zf.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, zf.jsx)(bf.Suspense, {
          fallback: (0, zf.jsx)(Qf.d, {}),
          children: (0, zf.jsx)(Bc.e, {
            ref: ef,
            framing: "showcase",
            forcedCosmetics: tf.cosmetics,
            turntableFromYaw: iD(tf.cosmetics.cape) || iD(tf.cosmetics.back) ? rD.e.showcase.yaw : null,
            uc: Lf.id,
            emotePlaySeq: Lf.seq,
            onReady: () => {
              var ff, tf;
              null === (ff = ef.current) || void 0 === ff || ff.resetCamera(), null === (tf = ef.current) || void 0 === tf || tf.setAllCosmetics(If.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Ef && nf(Ef)
            }
          })
        })
      })
    }

    function WD(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: ef
      } = (0, af.B)(), {
        config: Lf,
        state: nf
      } = tf, Ef = Lf.tierCount, df = (0, dD.p)(tf) ? (0, JD.i)(Lf, nf.xp, Ef) : null, [Df, uf] = (0, bf.useState)(null), Xf = (0, bf.useRef)(!0);
      if ((0, bf.useEffect)((() => (Xf.current = !0, () => {
          Xf.current = !1
        })), []), null === df && null === Df) return null;
      return (0, zf.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, zf.jsx)(Ns.c, {
          tooltipInner: (0, zf.jsx)("div", {
            className: "CircleInfoTooltip",
            children: If(nf.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, zf.jsx)(sf.q, {
            loading: null !== Df,
            onClick: () => {
              null !== df && null === Df && (async ff => {
                const tf = (0, JD.g)(Lf, {
                  tier: Ef,
                  track: nf.hasHyperRank ? "hyper" : "free"
                });
                if (!await AD(If, ef.code, tf, Ef, ff)) return;
                uf(ff);
                const bf = await SD(Ef, ff);
                Xf.current && uf(null), null !== bf && GI.j.showMessage({
                  translationKey: bf
                })
              })(df)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Ef}:${df}`
            },
            children: (0, zf.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [If("seasonPass:unlockAll"), (0, zf.jsx)("span", {
                children: "\xb7"
              }), (0, zf.jsx)(ls.b, {
                amount: null !== df && void 0 !== df ? df : Df
              })]
            })
          })
        })
      })
    }
    var qD = If(37508),
      gD = If(6420);
    const pD = {
      display: "none"
    };

    function FD(ff) {
      const [tf, If] = (0, bf.useState)({
        show: ff,
        key: 0,
        hiddenKeys: []
      });
      tf.show !== ff && If(ff ? {
        ...tf,
        show: ff
      } : {
        show: ff,
        key: tf.key + 1,
        hiddenKeys: [...tf.hiddenKeys, tf.key]
      });
      const ef = tf.hiddenKeys.length > 0;
      return (0, bf.useEffect)((() => {
        if (ef) return (0, pd.e)((() => {
          If((ff => ({
            ...ff,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [ef]), ff ? {
        keys: [...tf.hiddenKeys, tf.key],
        shownKey: tf.key
      } : {
        keys: tf.hiddenKeys,
        shownKey: null
      }
    }

    function HD(ff) {
      var tf, If;
      let {
        view: ef,
        claimingKeys: Lf,
        hyperWaitingCount: Ef,
        onClaim: df,
        hidden: sf = !1
      } = ff;
      const {
        t: Df
      } = (0, af.B)(), uf = (0, bf.useRef)(null), Xf = (0, bf.useRef)(null);
      (0, kc.b)(Xf);
      const {
        config: of,
        tier: Cf,
        xpIntoTier: wf,
        xpForNextTier: Jf,
        state: rf
      } = ef, Tf = (0, Uf.c)().userContext.getOwnedCosmeticPacks(), Of = (0, dD.p)(ef), kf = jD(rf.hasHyperRank, Of), Kf = (0, bf.useRef)(!1);
      (0, bf.useLayoutEffect)((() => {
        ef.placeholder || (Kf.current = !1)
      }), [ef.placeholder]);
      const lf = null !== (tf = null === (If = ef.claimable[0]) || void 0 === If ? void 0 : If.tier) && void 0 !== tf ? tf : Math.min(Cf + 1, of.tierCount),
        {
          drawn: Bf,
          allDrawn: Qf,
          show: Yf,
          showAll: Af
        } = (0, gD.h)(of.tierCount, fz, sf),
        Sf = (0, bf.useRef)(null);
      (0, bf.useLayoutEffect)((() => {
        const ff = uf.current;
        if (!Kf.current) {
          const tf = ff.querySelector(`[data-tier="${lf}"]`).getBoundingClientRect(),
            If = ff.getBoundingClientRect();
          ff.scrollLeft += tf.left - If.left - .3 * ff.clientWidth, ff.scrollTop += tf.top - If.top - .3 * ff.clientHeight, Sf.current = {
            left: ff.scrollLeft,
            top: ff.scrollTop
          }
        }
        Qf || Yf((0, gD.d)(ff, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [lf, ef.placeholder]), (0, bf.useLayoutEffect)((() => {
        if (Qf) return;
        const ff = uf.current;
        return (0, gD.g)(ff, (() => {
          Yf((0, gD.d)(ff, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [Qf, Yf]), (0, bf.useEffect)((() => {
        const ff = uf.current;

        function tf(tf) {
          Kf.current = !0, Math.abs(tf.deltaY) <= Math.abs(tf.deltaX) || ff.scrollWidth <= ff.clientWidth || (tf.preventDefault(), ff.scrollLeft += tf.deltaY)
        }
        return ff.addEventListener("wheel", tf, {
          passive: !1
        }), () => {
          ff.removeEventListener("wheel", tf)
        }
      }), []);
      const Vf = Jf > 0 ? wf / Jf : 1;
      return (0, zf.jsxs)("div", {
        className: nf()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !rf.hasHyperRank
        }),
        style: sf ? pD : void 0,
        children: [(0, zf.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, zf.jsxs)("div", {
            className: nf()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !rf.hasHyperRank || kf
            }),
            ref: Xf,
            children: [(0, zf.jsx)(UD.c, {
              track: "hyper",
              name: Df("seasonPass:hyperTrack"),
              locked: !rf.hasHyperRank
            }), (0, zf.jsx)(RD, {
              waitingCount: Ef,
              hasHyperRank: rf.hasHyperRank,
              accruing: Of
            })]
          }), (0, zf.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, zf.jsx)(UD.c, {
              track: "free",
              name: Df("seasonPass:freeTrack")
            })
          })]
        }), (0, zf.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: uf,
          onPointerDown: () => {
            Kf.current = !0
          },
          onScroll: ff => {
            const tf = Sf.current,
              {
                scrollLeft: If,
                scrollTop: bf
              } = ff.currentTarget;
            Qf || (null === tf || void 0 === tf ? void 0 : tf.left) === If && tf.top === bf || Af()
          },
          children: (0, zf.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [of.tiers.map((ff => {
              const tf = ff.tier,
                If = function(ff, tf, If) {
                  if (ff <= tf) return "reached";
                  return If && ff === tf + 1 ? "earning" : "locked"
                }(tf, Cf, Of),
                bf = "earning" === If,
                nf = tf === of.tierCount;
              return (0, zf.jsx)(tz, {
                tierRewards: ff,
                final: nf,
                drawTiles: nf || tf >= Bf.from && tf <= Bf.to,
                nodeState: If,
                progress: bf ? Vf : 0,
                freeState: ef.tileState({
                  tier: tf,
                  track: "free"
                }),
                hyperState: ef.tileState({
                  tier: tf,
                  track: "hyper"
                }),
                freeClaiming: Lf.has((0, dD.r)({
                  tier: tf,
                  track: "free"
                })),
                hyperClaiming: Lf.has((0, dD.r)({
                  tier: tf,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Tc.j)(of, {
                  tier: tf,
                  track: "free"
                }, Tf),
                hyperOwnedSuperGems: (0, Tc.j)(of, {
                  tier: tf,
                  track: "hyper"
                }, Tf),
                hasHyperRank: rf.hasHyperRank,
                onClaim: df
              }, tf)
            })), !ef.placeholder && (0, zf.jsx)(WD, {
              view: ef
            })]
          })
        })]
      })
    }
    const fz = 2;
    const tz = (0, bf.memo)((function(ff) {
      let {
        tierRewards: tf,
        final: If,
        drawTiles: bf,
        nodeState: ef,
        progress: Lf,
        freeState: Ef,
        hyperState: af,
        freeClaiming: df,
        hyperClaiming: sf,
        freeOwnedSuperGems: Df,
        hyperOwnedSuperGems: uf,
        hasHyperRank: Xf,
        onClaim: of
      } = ff;
      const {
        tier: Cf
      } = tf;
      return (0, zf.jsxs)("div", {
        className: nf()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: If
        }),
        "data-tier": Cf,
        children: [(0, zf.jsx)(bz, {
          tier: Cf,
          track: "hyper",
          reward: bf ? tf.hyper : null,
          tileState: af,
          claiming: sf,
          ownedSuperGems: uf,
          hyperMark: Iz(Xf, af),
          final: If,
          onClaim: of
        }), (0, zf.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, zf.jsx)("span", {
            className: nf()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === ef
            }),
            children: "earning" === ef && (0, zf.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * Lf + "%"
              }
            })
          }), (0, zf.jsx)("span", {
            className: nf()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === ef
            })
          }), (0, zf.jsx)(qD.e, {
            tier: Cf,
            state: ef,
            progress: Lf
          })]
        }), (0, zf.jsx)(bz, {
          tier: Cf,
          track: "free",
          reward: bf ? tf.free : null,
          tileState: Ef,
          claiming: df,
          ownedSuperGems: Df,
          hyperMark: null,
          final: If,
          onClaim: of
        })]
      })
    }));

    function Iz(ff, tf) {
      return ff ? null : "claimed" === tf ? "bolt" : "padlock"
    }

    function bz(ff) {
      let {
        tier: tf,
        track: If,
        reward: bf,
        tileState: ef,
        claiming: Lf,
        ownedSuperGems: nf,
        hyperMark: Ef,
        final: df,
        onClaim: sf
      } = ff;
      const {
        t: Df
      } = (0, af.B)();
      return bf ? (0, zf.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${If}`,
        children: (0, zf.jsx)(wD.h, {
          reward: bf,
          tileState: ef,
          track: If,
          size: "large",
          onClaim: () => {
            sf({
              tier: tf,
              track: If
            })
          },
          claiming: Lf,
          hyperMark: Ef,
          ownedSuperGems: nf,
          onPreview: () => {
            hD(bf, {
              tier: tf,
              track: If
            })
          },
          children: df && (0, zf.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Df("seasonPass:finalReward")
          })
        })
      }) : (0, zf.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${If}`
      })
    }
    var ez = If(6406),
      Lz = If(4520);

    function nz(ff, tf) {
      return null === ff ? {
        name: tf("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Ez(ff)
    }

    function Ez(ff) {
      var tf;
      return {
        name: null !== (tf = md.c[ff].displayName) && void 0 !== tf ? tf : ff,
        previewUrl: (0, Lz.e)(ff)
      }
    }

    function az(ff) {
      let {
        className: tf,
        onBeforeOpen: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return (0, wt.usePurchasesAllowed)() ? (0, zf.jsxs)(sf.q, {
        className: tf,
        onClick: () => {
          null === If || void 0 === If || If(), (0, xt.k)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, zf.jsx)(Ef.b, {
          name: "gift"
        }), " ", bf("store:sendGift")]
      }) : null
    }

    function dz(ff, tf, If) {
      let bf = null;
      return null !== If && (bf = If.unlocked[tf] ? 0 : ff.superGems - If.superGems), {
        pack: ff.pack,
        earnedBy: (0, zf.jsx)(ls.b, {
          amount: ff.superGems
        }),
        toGo: bf
      }
    }

    function cz(ff, tf) {
      vD((0, zf.jsx)(sz, {
        prize: ff,
        accruing: tf
      }))
    }

    function sz(ff) {
      let {
        prize: {
          pack: tf,
          earnedBy: If,
          toGo: ef,
          topPlaces: Lf
        },
        accruing: df
      } = ff;
      const {
        t: sf
      } = (0, af.B)(), Df = nz(tf, sf), uf = (0, bf.useMemo)((() => null === tf ? null : (0, Tc.k)(tf)), [tf]), Xf = function(ff, tf, If) {
        if (null === tf) return null;
        if (0 === tf) return ff("seasonPass:giftingUnlocked");
        return If ? ff("seasonPass:giftingPreviewLocked", {
          superGems: tf.toLocaleString()
        }) : ff("seasonPass:seasonOver")
      }(sf, ef, df);
      return (0, zf.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, zf.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, zf.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: If
          }), (0, zf.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, zf.jsx)(Ef.b, {
              name: "gift"
            }), sf("seasonPass:giftingTab")]
          })]
        }), (0, zf.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: Df.name
        }), (0, zf.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== uf && (0, zf.jsx)(MD, {
            outfit: uf
          }), null === uf && (0, zf.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, zf.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Df.previewUrl && (0, zf.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Df.previewUrl,
                alt: "",
                draggable: !1
              }), null === Df.previewUrl && (0, zf.jsx)(Ef.b, {
                name: "crown"
              })]
            })
          })]
        }), null === tf && (0, zf.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: sf("seasonPass:giftingUltraCharacterText")
        }), null !== tf && void 0 !== Lf && (0, zf.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, zf.jsx)(Yc.c, {
            tier: md.c[tf].tier
          }), sf("seasonPass:giftingTopPrizeText", {
            places: Lf
          })]
        }), null !== Xf && (0, zf.jsxs)("div", {
          className: nf()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === ef
          }),
          children: [(0, zf.jsx)(Ef.b, {
            name: 0 === ef ? "check" : "lock"
          }), Xf]
        }), 0 !== ef && df && (0, zf.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, zf.jsx)(az, {
            onBeforeOpen: ND
          })
        })]
      })
    }

    function Dz(ff) {
      let {
        config: tf,
        own: If,
        accruing: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = (0, wt.usePurchasesAllowed)(), nf = (0, VD.e)(bf && Lf);
      return (0, zf.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, zf.jsxs)("div", {
          children: [(0, zf.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, zf.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: ef("seasonPass:giftingExplainerTitle")
            }), (0, zf.jsx)(Ns.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, zf.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, zf.jsx)("li", {
                  children: ef("seasonPass:giftingUltraCharacterText")
                }), (0, zf.jsx)("li", {
                  children: ef("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, zf.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: ef("seasonPass:giftingExplainerText")
          })]
        }), (0, zf.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [tf.tiers.map(((ff, tf) => (0, zf.jsx)(zz, {
            prize: dz(ff, tf, If),
            accruing: bf
          }, ff.pack))), (0, zf.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), tf.topPacks.map(((ff, tf) => {
            let {
              pack: Lf,
              places: nf
            } = ff;
            return (0, zf.jsx)(zz, {
              prize: {
                pack: Lf,
                earnedBy: ef("seasonPass:giftingTopPlaces", {
                  places: nf
                }),
                toGo: null !== If && void 0 !== If && If.topPacksOwned[tf] ? 0 : null,
                topPlaces: nf
              },
              accruing: bf
            }, Lf)
          })), (0, zf.jsx)(zz, {
            prize: {
              pack: null,
              earnedBy: ef("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: bf
          })]
        }), bf && (0, zf.jsx)(az, {
          className: "SeasonGiftingExplainerCta"
        }), nf && (0, zf.jsx)(VD.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function zz(ff) {
      let {
        prize: tf,
        accruing: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)(), ef = nz(tf.pack, bf);
      return (0, zf.jsxs)("button", {
        type: "button",
        className: nf()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === tf.pack
        }),
        onClick: () => {
          cz(tf, If)
        },
        children: [(0, zf.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== ef.previewUrl && (0, zf.jsx)("img", {
            src: ef.previewUrl,
            alt: "",
            draggable: !1
          }), null === ef.previewUrl && (0, zf.jsx)(Ef.b, {
            name: "crown"
          })]
        }), (0, zf.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: ef.name
        }), (0, zf.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: tf.earnedBy
        })]
      })
    }
    var uz = If(6413),
      Xz = If(4662),
      oz = If(4472);

    function Cz(ff) {
      let {
        leaderboard: tf,
        config: If,
        accruing: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = (0, ez.f)(tf), df = (0, Lz.e)((0, uz.g)(If).pack), {
        userContext: sf
      } = (0, Uf.c)(), Df = (0, uz.k)(If.tiers, tf.own.superGems, sf.playerHasRank("developer"), !0 === tf.totalsForAll) ? tf.own.superGems : null, uf = If.tiers.length;
      return (0, zf.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, zf.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: ef("seasonPass:giftingLeaderboard")
        }), 0 === tf.entries.length && (0, zf.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: ef("seasonPass:giftingEmpty")
        }), tf.entries.length > 0 && (0, zf.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: tf.entries.map((ff => (0, zf.jsxs)("li", {
            className: nf()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: ff.isOwn,
              SeasonGiftingRowTop: null !== ff.topPlace
            }),
            children: [(0, zf.jsx)("span", {
              className: "SeasonGiftingRank",
              children: ff.rank
            }), (0, zf.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, zf.jsx)(oz.e, {
                playerSocialPreview: {
                  ...ff.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), !0 === tf.totalsForAll && (0, zf.jsx)(Uz, {
              topPlace: ff.topPlace,
              config: If,
              accruing: bf
            }), !0 !== tf.totalsForAll && (0, zf.jsxs)(zf.Fragment, {
              children: [1 === ff.topPlace && (0, zf.jsx)("span", {
                className: "SeasonGiftingRowCrown",
                title: ef("seasonPass:giftingWinsCharacter"),
                "aria-label": ef("seasonPass:giftingWinsCharacter"),
                role: "img",
                children: (0, zf.jsx)(Ef.b, {
                  name: "crown"
                })
              }), null !== ff.topPlace && null !== df && (0, zf.jsx)("img", {
                className: "SeasonGiftingRowCape",
                src: df,
                alt: ef("seasonPass:giftingWinsCape"),
                title: ef("seasonPass:giftingWinsCape"),
                draggable: !1
              })]
            }), (0, zf.jsx)(Jz, {
              superGems: ff.superGems,
              lastTier: uf
            })]
          }, ff.player.name)))
        }), null !== Lf && (0, zf.jsxs)("div", {
          className: nf()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === tf.totalsForAll
          }),
          children: ["number" === typeof Lf && (0, zf.jsxs)(zf.Fragment, {
            children: [(0, zf.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Lf.toLocaleString()
            }), (0, zf.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: ef("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Lf && (0, zf.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ef("seasonPass:giftingYou")
          }), "unranked" === Lf && (0, zf.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ef("seasonPass:giftingNotRanked", {
              places: Xz.g.toLocaleString()
            })
          }), (0, zf.jsx)(Jz, {
            superGems: Df,
            lastTier: uf
          })]
        })]
      })
    }
    const wz = {
      seasonGifting1GiftBot: "robot"
    };

    function Uz(ff) {
      let {
        topPlace: tf,
        config: If,
        accruing: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = (0, Uf.c)().userContext.getOwnedCosmeticPacks();
      if (null === tf) return null;
      const df = [];
      1 === tf && df.push({
        key: "ultra",
        name: ef("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: ef("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const sf = [...If.topPacks].sort(((ff, tf) => ff.places - tf.places));
      for (const {
          pack: nf,
          places: Ef
        }
        of sf)
        if (tf <= Ef) {
          var Df;
          const ff = Ez(nf);
          df.push({
            key: nf,
            name: ff.name,
            previewUrl: ff.previewUrl,
            icon: null !== (Df = wz[nf]) && void 0 !== Df ? Df : null,
            prize: {
              pack: nf,
              earnedBy: ef("seasonPass:giftingTopPlaces", {
                places: Ef
              }),
              toGo: Lf.includes(nf) ? 0 : null,
              topPlaces: Ef
            }
          })
        } return (0, zf.jsx)(zf.Fragment, {
        children: df.map((ff => {
          let {
            key: tf,
            name: If,
            previewUrl: ef,
            icon: Lf,
            prize: af
          } = ff;
          return (0, zf.jsxs)("button", {
            type: "button",
            className: nf()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === Lf
            }),
            title: If,
            "aria-label": If,
            onClick: () => {
              cz(af, bf)
            },
            children: [null !== Lf && (0, zf.jsx)(Ef.b, {
              name: Lf
            }), null === Lf && null !== ef && (0, zf.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: ef,
              alt: "",
              draggable: !1
            })]
          }, tf)
        }))
      })
    }

    function Jz(ff) {
      let {
        superGems: tf,
        lastTier: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return null === tf ? (0, zf.jsx)(Ns.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: bf("seasonPass:giftingTotalsHidden", {
          tier: If
        })
      }) : (0, zf.jsx)(ls.b, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: tf
      })
    }

    function rz(ff) {
      var tf, If;
      let {
        config: ef,
        own: Lf,
        accruing: df
      } = ff;
      const {
        t: sf
      } = (0, af.B)(), Df = null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf.superGems) && void 0 !== tf ? tf : 0, uf = null !== (If = null === Lf || void 0 === Lf ? void 0 : Lf.unlocked) && void 0 !== If ? If : [], Xf = ef.tiers[ef.tiers.length - 1], of = null !== Lf && uf.every(Boolean), Cf = Math.min((0, uz.e)(ef.tiers, Df), ef.tiers.length - 1);
      return (0, zf.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, zf.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, zf.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: sf("seasonPass:giftingYourGifts")
          }), of && df && (0, zf.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: sf("seasonPass:giftingAllUnlocked")
          }), !df && (0, zf.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: sf("seasonPass:seasonOver")
          })]
        }), null !== Lf && (0, zf.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": sf("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Xf.superGems,
          "aria-valuenow": Math.min(Df, Xf.superGems),
          "aria-valuetext": sf("seasonPass:giftingTotalA11y", {
            superGems: Df.toLocaleString()
          })
        }), (0, zf.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: ef.tiers.map(((ff, tf) => {
            const If = Ez(ff.pack),
              af = (0, ez.d)(ef.tiers, tf, Df);
            return (0, zf.jsxs)(bf.Fragment, {
              children: [(0, zf.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, zf.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * af + "%"
                  }
                }), null !== Lf && tf === Cf && (0, zf.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": af
                  },
                  children: (0, zf.jsx)(ls.b, {
                    amount: Df
                  })
                })]
              }), (0, zf.jsxs)("button", {
                type: "button",
                className: nf()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: uf[tf]
                }),
                onClick: () => {
                  cz(dz(ff, tf, Lf), df)
                },
                children: [(0, zf.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, zf.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: sf("seasonPass:previewTier", {
                      tier: tf + 1
                    })
                  }), null !== If.previewUrl && (0, zf.jsx)("img", {
                    src: If.previewUrl,
                    alt: "",
                    draggable: !1
                  }), uf[tf] && (0, zf.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: sf("seasonPass:giftingUnlocked"),
                    children: (0, zf.jsx)(Ef.b, {
                      name: "check"
                    })
                  })]
                }), (0, zf.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: If.name
                }), (0, zf.jsx)(ls.b, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ff.superGems
                })]
              })]
            }, ff.pack)
          }))
        })]
      })
    }

    function Tz(ff) {
      let {
        message: tf,
        onRetry: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)();
      return (0, zf.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, zf.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: tf
        }), (0, zf.jsx)(sf.i, {
          className: "SeasonPassScreenRetry",
          onClick: If,
          children: bf("seasonPass:retry")
        })]
      })
    }
    var Oz = If(6415);

    function kz(ff) {
      let {
        seasonId: tf,
        config: If,
        accruing: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), {
        state: Lf,
        retry: nf
      } = (0, Oz.d)(tf, !0), Ef = (0, Uf.c)().userContext.getOwnedCosmeticPacks(), df = "loaded" === Lf.status ? {
        superGems: Lf.leaderboard.own.superGems,
        unlocked: (0, ez.h)(If.tiers, Lf.leaderboard.own.superGems, Ef),
        topPacksOwned: If.topPacks.map((ff => {
          let {
            pack: tf
          } = ff;
          return Ef.includes(tf)
        }))
      } : null;
      return (0, zf.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, zf.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Lf.status && (0, zf.jsxs)(zf.Fragment, {
            children: [(0, zf.jsx)(rz, {
              config: If,
              own: null,
              accruing: bf
            }), (0, zf.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, zf.jsx)(Qf.d, {})
            })]
          }), "error" === Lf.status && (0, zf.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, zf.jsx)(Tz, {
              message: ef("seasonPass:errorLoadGifting"),
              onRetry: nf
            })
          }), "loaded" === Lf.status && null !== df && (0, zf.jsxs)(zf.Fragment, {
            children: [(0, zf.jsx)(rz, {
              config: If,
              own: df,
              accruing: bf
            }), (0, zf.jsx)(Cz, {
              leaderboard: Lf.leaderboard,
              config: If,
              accruing: bf
            })]
          })]
        }), (0, zf.jsx)(Dz, {
          config: If,
          own: df,
          accruing: bf
        })]
      })
    }

    function Kz(ff) {
      let {
        show: tf
      } = ff;
      const {
        keys: If,
        shownKey: bf
      } = FD(tf);
      return (0, zf.jsx)(zf.Fragment, {
        children: If.map((ff => (0, zf.jsx)(lz, {
          show: ff === bf
        }, ff)))
      })
    }

    function lz(ff) {
      let {
        show: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), ef = (0, On.g)();
      (0, bf.useEffect)((() => tf ? ND : void 0), [tf]);
      const [Lf, nf] = (0, aD.g)((ff => {
        (0, Ht.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ff
        })
      })), {
        userContext: Ef
      } = (0, Uf.c)(), df = "loaded" === ef.status ? ef.view : "noSeason" === ef.status ? null : function(ff) {
        var tf;
        let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const bf = (0, Vc.x)(If),
          ef = (0, cD.k)(bf);
        if (null === ef) return null;
        if ((null === (tf = sD) || void 0 === tf ? void 0 : tf.config) !== ef || sD.state.hasHyperRank !== ff || DD !== (0, Vc.g)()) {
          DD = (0, Vc.g)();
          const tf = {
            seasonId: ef.seasonId,
            seasonNumber: ef.seasonNumber,
            xp: 0,
            endsInMs: ef.endsAtMs - bf,
            claimEndsInMs: ef.endsAtMs + ef.claimGraceMs - bf,
            hasHyperRank: ff,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          sD = {
            ...(0, dD.f)(ef, tf, If),
            claimable: [],
            placeholder: !0
          }
        }
        return sD
      }(Ef.getPlayerRanks().includes("hyper"));
      return (0, zf.jsxs)("div", {
        className: "SeasonPassScreen",
        style: tf ? void 0 : pD,
        children: [null === df && "loading" === ef.status && (0, zf.jsx)(Qf.d, {}), null === df && "error" === ef.status && (0, zf.jsx)(Bz, {}), "noSeason" === ef.status && (0, zf.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, zf.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Tc.f)(If)
          })
        }), null !== df && (0, zf.jsx)(Yz, {
          show: tf,
          view: df,
          claimingKeys: "loaded" === ef.status ? ef.claimingKeys : Qz,
          loadFailed: "error" === ef.status,
          tab: Lf,
          onTabChange: nf
        })]
      })
    }

    function Bz() {
      const {
        t: ff
      } = (0, af.B)();
      return (0, zf.jsx)(Tz, {
        message: ff("seasonPass:errorLoad"),
        onRetry: () => {
          On.c.retry()
        }
      })
    }
    const Qz = new Set;

    function Yz(ff) {
      let {
        show: tf,
        view: If,
        claimingKeys: ef,
        loadFailed: Lf,
        tab: Ef,
        onTabChange: af
      } = ff;
      const df = If.config.gifting,
        sf = null !== df && "gifting" === Ef,
        Df = If.config.tiers.filter((ff => "needsHyper" === If.tileState({
          tier: ff.tier,
          track: "hyper"
        }))).length,
        uf = ef.size > 0,
        {
          keys: Xf,
          shownKey: of
        } = FD(!sf && !Lf);
      return (0, zf.jsxs)("div", {
        className: nf()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: sf,
          SeasonPassScreenPlaceholder: If.placeholder
        }),
        children: [(0, zf.jsx)(CD, {
          view: If,
          claiming: uf,
          tabs: null !== df ? {
            value: Ef,
            onChange: af
          } : null
        }), sf && (0, zf.jsx)(kz, {
          seasonId: If.state.seasonId,
          config: df,
          accruing: (0, dD.p)(If)
        }, If.state.seasonId), !sf && Lf && (0, zf.jsx)(Bz, {}), Xf.map((ff => {
          const Lf = !tf || ff !== of;
          return (0, zf.jsxs)(bf.Fragment, {
            children: [(0, zf.jsx)(HD, {
              view: If,
              claimingKeys: ef,
              hyperWaitingCount: Df,
              onClaim: Az,
              hidden: Lf
            }), (0, zf.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: Lf ? pD : void 0,
              children: [(0, zf.jsx)(oD, {
                count: If.claimable.length,
                claiming: uf
              }), (0, zf.jsx)(RD, {
                waitingCount: Df,
                hasHyperRank: If.state.hasHyperRank,
                accruing: (0, dD.p)(If)
              })]
            })]
          }, ff)
        }))]
      })
    }

    function Az(ff) {
      On.c.claim(ff).catch((ff => {
        console.error("Failed to claim season pass reward", ff)
      }))
    }
    var Sz = If(3851),
      Vz = If(37513),
      jz = If(5307),
      Rz = If(37515);
    const Pz = (0, If(4153).c)() ? {
        Label: (0, bf.lazy)((() => Promise.all([If.e(281), If.e(313), If.e(280), If.e(293), If.e(314), If.e(312)]).then((() => If(42274))).then((ff => ({
          default: ff.AchievementsTabLabel
        }))))),
        Shown: (0, bf.lazy)((() => Promise.all([If.e(281), If.e(313), If.e(280), If.e(293), If.e(314), If.e(312)]).then((() => If(42274))).then((ff => ({
          default: ff.AchievementsTabShown
        }))))),
        Body: (0, bf.lazy)((() => Promise.all([If.e(281), If.e(313), If.e(280), If.e(293), If.e(314), If.e(312)]).then((() => If(42274)))))
      } : null,
      yz = ff => {
        let {
          action: tf,
          padAction: If
        } = ff;
        const {
          isTouchScreen: bf
        } = (0, Af.m)(["isTouchScreen"]), ef = (0, Ae.u)();
        return bf && !ef ? null : (0, zf.jsx)(Te.b, {
          className: "EverythingMenuTabKey",
          noaAction: tf,
          padHidesKey: !0,
          padMenuShortcut: If
        })
      },
      mz = (0, bf.memo)((function() {
        const {
          t: ff
        } = (0, af.B)(), {
          gameState: tf,
          openEverythingMenuName: If,
          crosshairGameView: Lf,
          everythingMenuOverLoadingScreen: Ef
        } = (0, Af.m)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: df
        } = (0, Uf.c)(), Df = (0, On.h)(), uf = (0, wt.usePurchasesAllowed)(), Xf = (0, xt.G)(), {
          view: of
        } = (0, vI.v)(), Cf = "dot" === Xf || null === Xf && "ready" === (null === of || void 0 === of ? void 0 : of.kind), wf = (ff, tf) => (0, zf.jsx)(yz, {
          action: ff,
          padAction: tf
        }), [Jf, rf] = (0, bf.useState)(null), [Tf, kf] = (0, bf.useState)(null), Kf = (0, bf.useRef)(null), lf = (0, bf.useRef)(null);
        (0, bf.useEffect)((() => {
          var ff;
          const tf = null === (ff = lf.current) || void 0 === ff ? void 0 : ff.querySelector(".EverythingMenuTabActive");
          null === tf || void 0 === tf || tf.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [If]);
        const Bf = {
            ..."inGame" === tf ? {} : (0, sf.mb)({
              focusOnClick: !1
            }),
            ...Qn.e
          },
          Qf = ff => {
            const tf = (0, Yn.d)((tf => {
              (0, sf.ib)(tf.currentTarget), Af.c.set({
                openEverythingMenuName: ff
              })
            }), "pointerup");
            return {
              ...Bf,
              onPointerDown: ff => {
                Bf.onPointerDown(ff), tf.onPointerDown(ff)
              },
              onPointerUp: ff => {
                Bf.onPointerUp(ff), tf.onPointerUp(ff)
              },
              onClick: tf.onClick
            }
          },
          Yf = Pz && (0, zf.jsx)("div", {
            ...Qf(EI.w),
            "data-pad-tab": !0,
            "data-pad-selected": If === EI.w ? "true" : void 0,
            className: nf()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: If === EI.w
            }),
            children: (0, zf.jsx)(bf.Suspense, {
              fallback: null,
              children: (0, zf.jsx)(Pz.Label, {})
            })
          }),
          Sf = null !== If;
        (0, bf.useEffect)((() => {
          If === EI.r.CUSTOMISATION ? (0, Ht.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Sz.c)()
          }) : null === If && Af.c.get("everythingMenuOverLoadingScreen") && Af.c.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [If]);
        const Vf = If !== EI.r.COSMETIC_SHOP && !Lf,
          jf = If === EI.r.SHOP;
        async function Pf() {
          await async function() {
            if (!Jf) return;
            await Jf(), rf(null)
          }(), Af.c.set({
            openEverythingMenuName: null
          })
        }
        const yf = (0, bf.useRef)(null),
          mf = (0, bf.useCallback)((() => null !== yf.current && (0, ms.f)(yf.current)), []);

        function hf() {
          mf() || Pf()
        }(0, bf.useEffect)((() => (0, Sd.I)(mf)), [mf]);
        const vf = (0, bf.useMemo)((() => "inGame" === tf ? {
            text: ff("settingsMenu:exitGame"),
            onClick: () => {
              (0, ys.e)()
            }
          } : (0, Rf.isDiscordClient)() ? {
            text: ff("settingsMenu:exitGame"),
            onClick: () => {
              nI.bloxdSdkManager.discordActivity().then((ff => {
                ff.exit("User exited the game")
              }))
            }
          } : null), [tf, ff]),
          Nf = Sf && !Lf,
          Gf = "inGame" !== tf,
          Zf = Nf && Gf,
          xf = Gf || If === EI.w;
        (0, bf.useLayoutEffect)((() => {
          if (Zf) return Af.c.set({
            menuCoversPage: !0
          }), () => {
            Af.c.set({
              menuCoversPage: !1
            })
          }
        }), [Zf]);
        const Mf = (0, bf.useRef)(null),
          Wf = Nf && !(0, Sd.i)(If) && "inGame" === tf;
        (0, Vz.f)(Mf, Wf, ".EverythingMenuBackButton", "leave"), (0, Vz.f)(Mf, Wf, ".EverythingMenuBody", "menu");
        const qf = (0, zf.jsx)("div", {
          className: nf()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== Tf
          }),
          onClick: hf,
          children: (0, zf.jsx)(sf.o, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, zf.jsx)(An.c, {
          showing: Sf,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: jf,
          doGameplayStartStopOnShow: "inGame" === tf,
          children: (0, zf.jsx)(Vn.e, {
            className: nf()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Ef
            }),
            show: Nf,
            children: (0, zf.jsx)(Sn.e, {
              close: hf,
              togglePointerLock: !1,
              closeClassnameList: null !== Tf ? Dd : void 0,
              closeOnPressBackground: ud,
              children: (0, zf.jsxs)("div", {
                className: "EverythingMenu",
                ref: Mf,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": xf ? "1" : "0.85"
                },
                children: [!(0, Sd.i)(If) && (0, zf.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, zf.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [vf && (0, zf.jsx)(sf.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: vf.onClick,
                      children: vf.text
                    }), (0, zf.jsx)(nD.i, {}), Sf && uf && (0, zf.jsx)("div", {
                      ...Bf,
                      className: "EverythingMenuWallet",
                      title: ff("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, xt.k)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, zf.jsx)(Ps.h, {})
                    })]
                  }), (0, zf.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: lf,
                    "data-pad-tabs": "1",
                    children: [(0, zf.jsxs)("div", {
                      ...Qf(EI.r.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": If === EI.r.SETTINGS ? "true" : void 0,
                      className: nf()("EverythingMenuTab", {
                        EverythingMenuTabActive: If === EI.r.SETTINGS
                      }),
                      children: [ff("general:settings"), wf("OpenSettings", "pause")]
                    }), (0, zf.jsxs)("div", {
                      ...Qf(EI.r.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": If === EI.r.CUSTOMISATION ? "true" : void 0,
                      className: nf()("EverythingMenuTab", {
                        EverythingMenuTabActive: If === EI.r.CUSTOMISATION
                      }),
                      children: [ff("general:player"), wf("OpenCharacterCustomization")]
                    }), Of.featureFlags.useSocialFeatures && (0, zf.jsxs)("div", {
                      ...Qf(EI.r.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": If === EI.r.SOCIAL ? "true" : void 0,
                      className: nf()("EverythingMenuTab", {
                        EverythingMenuTabActive: If === EI.r.SOCIAL
                      }),
                      ...(0, Ht.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, If === EI.r.SOCIAL),
                      children: [ff("socialBar:social"), (0, zf.jsx)(ED.c, {})]
                    }), Df && (0, zf.jsx)("div", {
                      ...Qf(EI.r.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": If === EI.r.SEASON_PASS ? "true" : void 0,
                      className: nf()("EverythingMenuTab", {
                        EverythingMenuTabActive: If === EI.r.SEASON_PASS
                      }),
                      children: (0, Tc.G)(ff, Df.seasonId)
                    }), Yf && Pz && (0, zf.jsx)(bf.Suspense, {
                      fallback: Yf,
                      children: (0, zf.jsx)(Pz.Shown, {
                        children: Yf
                      })
                    }), (0, vI.o)(of) && (0, zf.jsxs)("div", {
                      ...Qf(EI.r.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": If === EI.r.COSMETIC_SHOP ? "true" : void 0,
                      className: nf()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: If === EI.r.COSMETIC_SHOP
                      }),
                      children: [(0, zf.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ff("store:title")
                      }), "new" === Xf && (0, zf.jsx)(Oc, {}), Cf && (0, zf.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === tf && (0, zf.jsxs)("div", {
                      ...Qf(EI.r.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": If === EI.r.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: nf()("EverythingMenuTab", {
                        EverythingMenuTabActive: If === EI.r.LOBBY_LEADERBOARD
                      }),
                      children: [ff("general:lobby"), wf("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, zf.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: qf
                  })]
                }), (0, Sd.i)(If) && null === Tf && qf, (0, Sd.i)(If) && null !== Tf && (0, ef.createPortal)(qf, Tf), (0, zf.jsxs)("div", {
                  ref: yf,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, zf.jsx)(Jn, {
                    show: If === EI.r.SETTINGS,
                    setBeforeResumeCallback: rf
                  }), (0, zf.jsx)(Bn, {
                    show: If === EI.r.CUSTOMISATION
                  }), (0, zf.jsx)(ma.Provider, {
                    value: kf,
                    children: (0, zf.jsx)(bf.Suspense, {
                      fallback: null,
                      children: (0, zf.jsx)(Kd, {
                        show: If === EI.r.SHOP
                      })
                    })
                  }), (0, zf.jsx)(Pd, {
                    show: If === EI.r.LOBBY_LEADERBOARD
                  }), uf && (0, zf.jsx)(Rs, {
                    show: If === EI.r.COSMETIC_SHOP
                  }), !uf && (0, zf.jsx)(Us, {
                    show: If === EI.r.COSMETIC_SHOP
                  }), (0, zf.jsx)(eD, {
                    show: If === EI.r.SOCIAL
                  }), (0, zf.jsx)(Kz, {
                    show: If === EI.r.SEASON_PASS
                  }), Pz && If === EI.w && (0, zf.jsx)(bf.Suspense, {
                    fallback: null,
                    children: (0, zf.jsx)(Pz.Body, {})
                  })]
                }), (0, zf.jsx)(bf.Suspense, {
                  fallback: null,
                  children: (0, zf.jsx)(Rz.e, {})
                }), !(0, Of.isMobileApp)() && (0, jz.j)() && (0, jn.c)(df.getPlayerRanks()) && (0, zf.jsx)(Vn.e, {
                  ref: Kf,
                  className: nf()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: jf
                  }),
                  show: Vf,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, zf.jsx)(hs.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Kf
                    },
                    showing: Sf && Vf,
                    verticalAlign: "center",
                    horizontalAlign: jf ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37483: (ff, tf, If) => {
    If.d(tf, {
      d: () => Xf,
      f: () => Cf
    });
    If(37485);
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1379),
      Ef = If(1768),
      af = If(4283),
      df = If(1686),
      sf = If(3920),
      Df = If(4541),
      zf = If(2945),
      uf = If(1474);

    function Xf(ff) {
      let {
        endsAt: tf,
        className: If,
        children: bf
      } = ff;
      return (0, uf.jsxs)("span", {
        className: Lf()("NewPlayerDealClock", If),
        children: [(0, uf.jsx)(df.b, {
          name: "hourglass"
        }), (0, uf.jsx)(af.d, {
          toTime: tf
        }), bf]
      })
    }

    function of(ff) {
      let {
        offered: tf,
        needsLogin: If,
        busy: bf,
        highlight: ef,
        lit: af,
        onBuy: df
      } = ff;
      const {
        t: Xf
      } = (0, nf.B)(), {
        pack: of
      } = tf, Cf = (0, Df.g)(tf.package);
      return (0, uf.jsxs)("div", {
        className: Lf()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: ef
        }),
        children: [(0, uf.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [af && (0, uf.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, uf.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, uf.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, uf.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, uf.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, uf.jsx)("img", {
            src: zf.e[tf.tier],
            alt: "",
            draggable: !1
          }), (0, uf.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Xf("newPlayerDeal:tag")
          })]
        }), (0, uf.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, uf.jsx)(sf.b, {
            className: "NewPlayerDealPackAmount",
            amount: of.gems
          }), (0, uf.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Xf("newPlayerDeal:split", {
              usual: of.usualGems.toLocaleString(),
              bonus: (of.gems - of.usualGems).toLocaleString()
            })
          })]
        }), (0, uf.jsx)(Ef.q, {
          className: "NewPlayerDealBuy",
          loading: bf,
          onClick: df,
          ariaLabel: Xf("newPlayerDeal:buyLabel", {
            amount: of.gems.toLocaleString(),
            price: Cf
          }),
          children: Xf(If ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Cf
          })
        })]
      })
    }

    function Cf(ff) {
      let {
        view: tf,
        needsLogin: If,
        busy: ef,
        highlight: Ef,
        lit: af = !1,
        limitBelow: df = !0,
        onBuy: sf
      } = ff;
      const {
        t: Df
      } = (0, nf.B)();
      return (0, uf.jsxs)("div", {
        className: Lf()("NewPlayerDealPacks", tf.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [tf.packs.map(((ff, tf) => (0, uf.jsxs)(bf.Fragment, {
          children: [tf > 0 && (0, uf.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, uf.jsx)("i", {})
          }), (0, uf.jsx)(of, {
            offered: ff,
            needsLogin: If,
            busy: ef,
            highlight: Ef === ff.pack.packageId,
            lit: af,
            onBuy: () => {
              sf(ff)
            }
          })]
        }, ff.pack.packageId))), df && (0, uf.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, uf.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Df("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37488: (ff, tf, If) => {
    If.d(tf, {
      c: () => Of,
      f: () => Kf
    });
    If(37485);
    var bf = If(4339),
      ef = If(1799),
      Lf = If(4333),
      nf = If(4381),
      Ef = If(4406),
      af = If(4360),
      df = If(1379),
      sf = If(1641),
      Df = If(1299),
      zf = If(1768),
      uf = If(1686),
      Xf = If(3920),
      of = If(4294),
      Cf = If(4253),
      wf = If(4262),
      Uf = If(4270),
      Jf = If(1474);
    const rf = new Ef.e(af.getBillingClient, af.addPurchaseRecordListener);

    function Tf(ff, tf) {
      null !== ff && (0, Cf.q)(ff) || ((0, ef.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${tf.pack.packageId}`
      }), null !== ff && (0, Cf.t)(ff), Of(tf.pack.gems))
    }

    function Of(ff) {
      sf.NotificationProvider.showCustomPopup({
        body: tf => (0, Jf.jsx)(kf, {
          gems: ff,
          close: tf
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function kf(ff) {
      let {
        gems: tf,
        close: If
      } = ff;
      const {
        t: bf
      } = (0, df.B)();
      return (0, Jf.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Jf.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Jf.jsx)(uf.b, {
            name: "circle-check"
          }), (0, Jf.jsx)(Xf.b, {
            amount: tf
          }), (0, Jf.jsx)("span", {
            children: bf("newPlayerDeal:added")
          })]
        }), (0, Jf.jsx)(zf.q, {
          className: "NewPlayerDealAddedOk",
          onClick: If,
          children: bf("general:ok")
        })]
      })
    }

    function Kf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: If
      } = (0, Df.c)(), ef = (ff, If) => {
        tf(), (0, Lf.d)(ff, If, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Ef,
        notice: df,
        buy: sf
      } = (0, nf.b)(ef), zf = (0, af.usePageBillingEligible)(If), uf = (0, wf.i)(), Xf = null === uf ? !zf : uf.guest && !If.isLoggedIn();
      return {
        purchaseUnderWay: Ef,
        notice: df,
        needsLogin: Xf,
        buyPack: function(tf, Lf) {
          (0, Cf.z)("new_player_deal.buy", (0, Uf.e)(tf.arm, ff, Lf.pack.packageId)), null === uf ? sf(function(ff) {
            return {
              sku: ff.pack.packageId,
              tier: ff.tier,
              amount: ff.pack.gems,
              bonusPercent: 0,
              package: ff.package
            }
          }(Lf), null, "newPlayerDeal", {
            followPending: !1
          }).then((ff => {
            ! function(ff, tf, If) {
              const ef = (0, Cf.e)(tf);
              switch (ff.kind) {
                case "completed":
                  Tf(ef, If);
                  break;
                case "pending":
                case "blocked":
                  rf.followForPage(ff.intentId, (() => {
                    of.premiumCurrencyWalletStore.refresh(), Tf(ef, If)
                  }));
                  break;
                case "unknownPackage":
                  (0, Cf.J)(tf, null);
                  break;
                case "failed":
                  ff.errorKey === bf.b.newPlayerDealUnavailable && (0, Cf.J)(tf, null)
              }
            }(ff, If, Lf)
          })) : Xf ? ef(Lf.pack.packageId, null) : Tf((0, Cf.e)(If), Lf)
        }
      }
    }
  },
  7069: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1686),
      nf = If(1776),
      Ef = If(4680),
      af = If(799),
      df = If(4649),
      sf = If(5861),
      Df = If(1474);

    function zf(ff) {
      let {
        game: tf
      } = ff;
      const If = (0, af.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bf = (0, df.f)(tf, If),
        zf = (0, Ef.f)(bf),
        uf = void 0 !== zf.blurhash;
      return (0, Df.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [zf.isLoading && !uf && (0, Df.jsx)(nf.d, {
          loaderType: "Secondary"
        }), !zf.failed && (null !== zf.src || uf) && (0, Df.jsx)("div", {
          className: ef()("SchematicImage", sf.g, {
            SchematicImageFadeIn: zf.fadeIn && !uf
          }),
          style: (0, sf.e)(zf),
          children: (0, Df.jsx)(sf.b, {
            image: zf
          })
        }), zf.failed && (0, Df.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Df.jsx)(Lf.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7175: (ff, tf, If) => {
    If.d(tf, {
      b: () => Cf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(7134),
      Ef = If(1776),
      af = If(1379),
      df = If(5470),
      sf = If(5580),
      Df = If(1686),
      zf = If(5474),
      uf = If(7177),
      Xf = If(7181),
      of = If(1474);

    function Cf(ff) {
      let {
        folderName: tf,
        onTexturePackUpdated: ef,
        disabled: Cf = !1,
        maxFileSizeMb: wf,
        packOwner: Uf
      } = ff;
      const {
        t: Jf
      } = (0, af.B)(), [rf, Tf] = (0, bf.useState)(!1), [Of, kf] = (0, bf.useState)(null), [Kf, lf] = (0, bf.useState)(null), Bf = (0, bf.useRef)(null);
      async function Qf(ff) {
        Tf(!0);
        try {
          const tf = await (0, df.n)(ff);
          if ("customGame" === Uf && (0, sf.g)(tf)) return void kf(Jf(sf.b));
          if (void 0 !== wf) {
            const ff = JSON.stringify(tf).length / 1048576;
            if (ff > wf) return void kf(Jf("customTexturePack:packTooBig", {
              size: ff.toFixed(1),
              max: wf
            }))
          }
          kf(null), lf(null), ef(tf), Bf.current = tf,
            function(ff, tf) {
              const bf = ff.modelOverrides;
              bf && Promise.all([If.e(267), If.e(266)]).then((() => If(37601))).then((If => {
                let {
                  packDisplayName: ef,
                  refusedPackModels: Lf,
                  packModelSummary: nf
                } = If;
                const Ef = ef(ff.metaData);
                tf(nf(Ef, Lf(Ef, bf, !1)))
              })).catch((ff => {
                console.error("Checking the texture pack's models failed:", ff)
              }))
            }(tf, (ff => {
              Bf.current === tf && lf(ff)
            }))
        } catch (tf) {
          if (tf instanceof zf.b) {
            const ff = "customTexturePack:invalidPack" !== tf.translationKey || (0, Xf.f)() ? tf.translationKey : "customTexturePack:invalidPackZip";
            kf((0, uf.j)(Jf, ff, tf.params))
          } else console.error("Couldn't read the texture pack", tf), kf(Jf("customTexturePack:errorTitle"))
        } finally {
          Tf(!1)
        }
      }
      const {
        getRootProps: Yf,
        getInputProps: Af,
        isDragActive: Sf,
        open: Vf
      } = (0, nf.b)({
        onDrop: Qf,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Cf
      });
      return (0, of.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, of.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Jf("settingsMenu:customTextureWarning"), ".", (0, of.jsx)("br", {}), Jf("settingsMenu:viewDocumentation"), ":", " ", (0, of.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Of && (0, of.jsxs)("div", {
          className: "CustomTextureError",
          children: [Jf("general:error"), ": ", Of]
        }), Kf && (0, of.jsx)("div", {
          className: "CustomTextureError",
          children: Kf
        }), (0, of.jsxs)("div", {
          ...Yf({
            className: Lf()("CustomTextureFolderUpload", {
              ActiveDrag: Sf,
              Disabled: Cf
            })
          }),
          children: [(0, of.jsx)("input", {
            ...Af({
              webkitdirectory: "true"
            })
          }), rf && (0, of.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, of.jsx)(Ef.d, {})
          }), !rf && !Sf && tf && (0, of.jsxs)(of.Fragment, {
            children: [(0, of.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, of.jsx)(Df.b, {
                name: "folder-image"
              })
            }), (0, of.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: tf
            })]
          }), !rf && (Sf || !tf) && (0, of.jsxs)(of.Fragment, {
            children: [(0, of.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, of.jsx)(Df.b, {
                name: "up-from-bracket"
              })
            }), (0, of.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Jf((0, Xf.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !rf && (0, of.jsx)(Xf.e, {
            disabled: Cf,
            openFolderPicker: Vf,
            onFiles: ff => {
              Qf(ff)
            }
          })]
        })]
      })
    }
  },
  7181: (ff, tf, If) => {
    If.d(tf, {
      e: () => sf,
      f: () => df
    });
    var bf = If(77),
      ef = If(1768),
      Lf = If(1379),
      nf = If(99),
      Ef = If(5427),
      af = If(1474);

    function df() {
      return !(0, nf.isMobile)()
    }

    function sf(ff) {
      let {
        disabled: tf,
        openFolderPicker: If,
        onFiles: nf
      } = ff;
      const {
        t: sf
      } = (0, Lf.B)(), Df = (0, bf.useRef)(null);
      return (0, af.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, af.jsx)("input", {
          ref: Df,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ff) {
            const tf = Array.from(ff.target.files);
            ff.target.value = "", nf(tf)
          }
        }), df() && (0, af.jsx)(ef.i, {
          disabled: tf,
          onClick: If,
          children: sf("general:chooseFolder")
        }), (0, af.jsx)(ef.i, {
          disabled: tf,
          onClick: () => {
            (0, Ef.e)(Df.current)
          },
          children: sf("general:chooseZip")
        })]
      })
    }
  },
  7167: (ff, tf, If) => {
    If.d(tf, {
      d: () => Xf,
      f: () => of
    });
    var bf = If(5470),
      ef = If(2759),
      Lf = If(77),
      nf = If(1293),
      Ef = If.n(nf),
      af = If(1776),
      df = If(5463),
      sf = If(1641),
      Df = If(7175),
      zf = If(7190),
      uf = If(1474);

    function Xf() {
      var ff;
      const [, tf] = (0, Lf.useReducer)((ff => ff + 1), 0);

      function If(ff) {
        df.d.setFromJson(ff, "player");
        const If = df.d.saveTexturePack(),
          bf = df.d.toJson();
        If.then((ff => {
          ff && (0, zf.b)(bf)
        })), tf()
      }
      async function nf(ff) {
        if (df.d.getId() !== ff.metaData.id) {
          if (df.d.getId() === ef.m.CUSTOM && df.d.getFromFolderName()) {
            const ff = sf.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ff.getResult()) return
          }
          If(ff)
        }
      }
      const Ef = bf.d,
        af = [Ef, ...Object.values(ef.m).filter((ff => ff !== Ef))];
      return (0, uf.jsx)(uf.Fragment, {
        children: (0, uf.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, uf.jsx)("div", {
            className: "TexturePackList",
            children: af.map((ff => (0, uf.jsx)(of, {
              id: ff,
              isSelected: ff === df.d.getId(),
              setSelected: nf
            }, ff)))
          }), df.d.getId() === ef.m.CUSTOM && (0, uf.jsx)(Df.b, {
            folderName: null !== (ff = df.d.getFromFolderName()) && void 0 !== ff ? ff : null,
            onTexturePackUpdated: function(ff) {
              If(ff)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function of(ff) {
      let {
        id: tf,
        isSelected: If,
        setSelected: nf,
        disabled: df = !1
      } = ff;
      const [sf, Df] = (0, Lf.useState)(!0), [zf, Xf] = (0, Lf.useState)(""), [of, Cf] = (0, Lf.useState)(""), [wf, Uf] = (0, Lf.useState)(""), Jf = (0, Lf.useRef)({});
      return (0, Lf.useEffect)((() => {
        (0, bf.m)(tf).then((ff => {
          var tf;
          ff && (Jf.current = ff, Df(!1), Xf(Jf.current.metaData.name), Cf(Jf.current.metaData.author), Uf(null !== (tf = Jf.current.metaData.previewImage) && void 0 !== tf ? tf : ""))
        })).catch((ff => {
          console.warn(`Failed to fetch texture pack ${tf}`, ff)
        }))
      }), [tf]), (0, uf.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": df || void 0,
        className: Ef()("TexturePack", {
          Selected: If,
          Custom: tf === ef.m.CUSTOM,
          Disabled: df
        }),
        onClick: () => {
          sf || df || nf(Jf.current)
        },
        children: [(0, uf.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: wf ? `url(${wf})` : void 0
          }
        }), sf && (0, uf.jsx)("div", {
          className: "TexturePackName",
          children: (0, uf.jsx)(af.d, {})
        }), !sf && zf && (0, uf.jsx)("div", {
          className: "TexturePackName",
          children: zf
        }), !sf && of && (0, uf.jsx)("div", {
          className: "TexturePackAuthor",
          children: of
        })]
      })
    }
  },
  7177: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => nf,
      j: () => Lf
    });
    var bf = If(5179);
    const ef = [ff => ff.strict ? "strict" : "nonStrict", ff => ff.program];

    function Lf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const bf = {};
      for (const ef in If) bf[ef] = `\0${ef}\0`;
      return ff(tf, bf).replace(/\0(\w+)\0/g, ((ff, tf) => If[tf]))
    }

    function nf(ff) {
      return null === ff.file ? null : ff.line > 0 ? `${ff.file}:${ff.line}` : ff.file
    }

    function Ef(ff) {
      const tf = new Map(ff.map((ff => [af(ff).join("."), ff])));
      if (0 === tf.size) return [];
      const If = sf([...tf.values()]);
      return 0 === If[0].length ? [] : If
    }

    function af(ff) {
      return ef.map((tf => tf(ff)))
    }
    const df = ef.map((ff => new Set(bf.f.map(ff)).size));

    function sf(ff) {
      const tf = ef.map((tf => new Set(ff.map(tf)))),
        If = tf.reduce(((ff, tf) => ff * tf.size), 1),
        bf = tf.every(((ff, tf) => 1 === ff.size || ff.size === df[tf]));
      if (If === ff.length && bf) return [ef.filter(((ff, If) => 1 === tf[If].size)).map((tf => tf(ff[0])))];
      let Lf = null;
      for (let nf = 0; nf < ef.length; nf++) {
        if (1 === tf[nf].size) continue;
        const If = Df(ff, ef[nf]).flatMap(sf);
        (null === Lf || If.length < Lf.length) && (Lf = If)
      }
      return Lf
    }

    function Df(ff, tf) {
      const If = new Map;
      for (const ef of ff) {
        var bf;
        const ff = tf(ef);
        If.set(ff, [...null !== (bf = If.get(ff)) && void 0 !== bf ? bf : [], ef])
      }
      return [...If.values()]
    }
  },
  37403: (ff, tf, If) => {
    If.d(tf, {
      e: () => Df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1799),
      nf = If(1794),
      Ef = If(2554),
      af = If(2373),
      df = If(1474);

    function sf(ff) {
      return Array.isArray(ff) ? ff.map((ff => "object" === typeof ff && "style" in ff && ff.style ? {
        ...ff,
        style: {
          ...ff.style,
          colour: void 0,
          color: void 0
        }
      } : ff)) : ff
    }

    function Df(ff) {
      var tf, If;
      let {
        title: bf,
        buttonText: Df,
        onClick: zf,
        analyticsClick: uf,
        touchPressOn: Xf,
        compact: of = !1
      } = ff;
      return (0, df.jsxs)("div", {
        className: ef()("ShopHyperOffer", {
          Compact: of
        }),
        "data-pad-focusable": !0,
        ...(0, Lf.getAnalyticsClickAttributes)(uf),
        ...Xf ? (0, nf.d)(zf, Xf) : {
          onClick: zf
        },
        children: [(0, df.jsx)(Ef.c, {
          className: "ShopHyperOfferLogo"
        }), (0, df.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, df.jsx)(af.d, {
            text: null !== (tf = sf(bf)) && void 0 !== tf ? tf : ""
          })
        }), !of && void 0 !== Df && (0, df.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, df.jsx)(af.d, {
            text: null !== (If = sf(Df)) && void 0 !== If ? If : ""
          })
        })]
      })
    }
  },
  37236: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(6371),
      nf = If(1379),
      Ef = If(1686),
      af = If(1768),
      df = If(1827),
      sf = If(1641),
      Df = If(4123),
      zf = If(1474);
    const uf = {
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

    function Xf(ff) {
      let {
        platform: tf
      } = ff;
      const If = "youtube" === tf;
      return (0, zf.jsxs)("span", {
        className: ef()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: If
        }),
        children: [If && (0, zf.jsx)(Df.e, {
          variant: "white"
        }), !If && (0, zf.jsx)(Ef.b, {
          name: uf[tf].icon,
          kit: "brands"
        })]
      })
    }

    function of(ff) {
      let {
        platform: tf,
        link: If,
        editable: bf,
        userContext: ef,
        onLinksUpdated: Df
      } = ff;
      const {
        t: of
      } = (0, nf.B)(), Cf = uf[tf];
      if (!If && !bf) return null;

      function wf() {
        var ff;
        if (!ef || !Df) return;
        sf.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Cf.name
            }
          },
          prefixText: Lf.r[tf],
          placeholderText: "playBloxd",
          initialValue: null !== (ff = null === If || void 0 === If ? void 0 : If.handle) && void 0 !== ff ? ff : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: If ? "general:remove" : void 0
        }).getResult().then((async ff => {
          if ("notificationTornDown" !== ff && null !== ff) try {
            "submit" === ff.type ? await df.d.setSocialLink(ef, tf, ff.value) : await df.d.clearSocialLink(ef, tf), Df()
          } catch (If) {
            console.error("Failed to update social link", If), sf.NotificationProvider.showAlertPopup({
              title: If.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (If) {
        const ff = `@${If.handle}`;
        return (0, zf.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Cf.color
          },
          href: If.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, zf.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, zf.jsx)(Xf, {
              platform: tf
            }), (0, zf.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, zf.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ff
              })
            })]
          }), bf && (0, zf.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, af.mb)({
              stopPropagation: !0
            }),
            onClick: ff => {
              ff.stopPropagation(), ff.preventDefault(), wf()
            },
            children: (0, zf.jsx)(Ef.b, {
              name: "pen-to-square"
            })
          }), !bf && (0, zf.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, zf.jsx)(Ef.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, zf.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Cf.color
        },
        ...(0, af.mb)(),
        onClick: () => {
          wf()
        },
        children: [(0, zf.jsx)(Xf, {
          platform: tf
        }), (0, zf.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, zf.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Cf.name
          }), (0, zf.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: of("homePage:profileSocialLinkAdd")
          })]
        }), (0, zf.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, zf.jsx)(Ef.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Cf(ff) {
      let {
        socialLinks: tf,
        editable: If = !1,
        userContext: bf,
        onLinksUpdated: ef
      } = ff;
      if (!If && 0 === tf.length) return null;
      const nf = new Map(tf.map((ff => [ff.platform, ff]))),
        Ef = If ? Lf.o : tf.map((ff => ff.platform));
      return (0, zf.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, zf.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Ef.map((ff => (0, zf.jsx)(of, {
            platform: ff,
            link: nf.get(ff),
            editable: If,
            userContext: bf,
            onLinksUpdated: ef
          }, ff)))
        })
      })
    }
  },
  37438: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1474);

    function nf(ff) {
      let {
        owned: tf,
        total: If
      } = ff;
      return If <= 1 ? null : (0, Lf.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: If
        }, ((ff, If) => (0, Lf.jsx)("span", {
          className: ef()("TierPip", {
            Filled: If < tf
          })
        }, If)))
      })
    }
  },
  37479: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(77),
      ef = If(5750);

    function Lf() {
      const [ff, tf] = (0, bf.useState)(!1);
      return (0, bf.useLayoutEffect)((() => {
        let ff = !0;
        return (0, ef.f)().then((() => {
          ff && tf(!0)
        })), () => {
          ff = !1
        }
      }), []), ff
    }
  },
  37501: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf
    });
    var bf = If(2412),
      ef = If(1827);
    const Lf = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ff, tf) {
        ff !== this.userContext && this.sendHeld(), this.userContext = ff;
        for (const [bf, ef] of tf) this.pending.set(bf, ef);
        if (null !== this.timer) return;
        const If = this.lastSentAt + 1100 - Date.now();
        If <= 0 ? this.send(ff) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), If), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ff) {
        const tf = Array.from(this.pending, (ff => {
          let [tf, If] = ff;
          return {
            JL: tf,
            rL: If
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ef.d.updateCosmetics(ff, tf).catch((ff => {
          console.error("Failed to update cosmetics", ff)
        }))
      }
    };

    function nf(ff, tf) {
      for (const [If, bf] of tf) ff.setPlayerCosmetics(If, bf);
      if (null === bf.gameBridge.latest("connectedGame").websocketUrl) Lf.save(ff, tf);
      else
        for (const [If, ef] of tf) bf.gameBridge.send("updateMyCosmetic", {
          JL: If,
          rL: ef
        })
    }
  },
  37333: (ff, tf, If) => {
    If.d(tf, {
      e: () => of,
      g: () => Xf
    });
    If(37340);
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(37330);

    function Ef(ff, tf) {
      return Math.max(1, Math.round(ff * tf))
    }

    function af(ff, tf) {
      const If = tf * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        bf = function(ff, tf) {
          if (ff.lines) return Ef(ff.lineThickness, tf) % 2;
          if (ff.dot) return Ef(ff.dotSize, tf) % 2;
          return df(ff, tf) % 2
        }(ff, tf),
        ef = sf(ff.lineThickness * If, bf),
        Lf = Ef(ff.lineLength, If),
        nf = Math.round(ff.gap * If),
        af = ff.outline > 0 ? Ef(ff.outline, If) : 0,
        zf = [];
      if (ff.lines && (zf.push({
          x: ef + nf,
          y: 0,
          w: Lf,
          h: ef,
          arm: "right"
        }), zf.push({
          x: -nf - Lf,
          y: 0,
          w: Lf,
          h: ef,
          arm: "left"
        }), zf.push({
          x: 0,
          y: ef + nf,
          w: ef,
          h: Lf,
          arm: "down"
        }), ff.tStyle || zf.push({
          x: 0,
          y: -nf - Lf,
          w: ef,
          h: Lf,
          arm: "up"
        }), 0 === nf && zf.push({
          x: 0,
          y: 0,
          w: ef,
          h: ef
        })), ff.dot) {
        const tf = sf(ff.dotSize * If, bf),
          Lf = ff.lines && 0 === nf && ff.dotSize > ff.lineThickness ? Math.max(tf, ef + 2) : tf,
          Ef = (ef - Lf) / 2;
        zf.push({
          x: Ef,
          y: Ef,
          w: Lf,
          h: Lf
        })
      }
      const uf = zf.map((ff => ({
        ...ff,
        x: ff.x - af,
        y: ff.y - af,
        w: ff.w + 2 * af,
        h: ff.h + 2 * af
      })));
      let Xf = null,
        of = null;
      if (ff.circle) {
        const tf = Ef(ff.circleThickness, If),
          Lf = function(ff, tf) {
            return ff + (ff % 2 === tf ? 0 : 1)
          }(df(ff, If), bf),
          nf = (ef - Lf) / 2;
        Xf = Df(nf, Lf, tf), af > 0 && (of = Df(nf - af, Lf + 2 * af, tf + 2 * af))
      }
      return {
        cell: ef,
        fills: zf,
        outlines: af > 0 ? uf : [],
        ring: Xf,
        ringOutline: of
      }
    }

    function df(ff, tf) {
      return Math.round(ff.circleRadius * tf * 2 + Ef(ff.circleThickness, tf))
    }

    function sf(ff, tf) {
      return Math.max(2 - tf, 2 * Math.round((ff - tf) / 2) + tf)
    }

    function Df(ff, tf, If) {
      const bf = 2 * If >= tf - 1;
      return {
        x: ff,
        y: ff,
        size: tf,
        border: Math.min(If, Math.floor(tf / 2)),
        filled: bf
      }
    }
    var zf = If(1474);
    const uf = 1.4;

    function Xf(ff, tf) {
      return ff && tf ? `scale(${uf})` : "scale(1)"
    }

    function of(ff) {
      return "classic" === ff.settings.style ? (0, zf.jsx)(Uf, {
        ...ff
      }) : (0, zf.jsx)(lf, {
        ...ff
      })
    }
    const Cf = .125;

    function wf(ff, tf) {
      const If = {};
      if (ff.color !== nf.g.color && (If.color = (0, nf.m)(ff.color)), ff.opacity !== nf.g.opacity && (If.opacity = ff.opacity / 100), ff.outline !== nf.g.outline || ff.outlineColor !== nf.g.outlineColor) {
        const tf = ff.outline,
          bf = (0, nf.m)(ff.outlineColor);
        If.textShadow = tf > 0 ? `-${tf}px 0 ${bf}, 0 ${tf}px ${bf}, ${tf}px 0 ${bf}, 0 -${tf}px ${bf}` : "none"
      }
      if (ff.size !== nf.g.size) {
        const bf = ff.size / 100;
        If.fontSize = tf ? `calc(max(1.3rem, 18px) * ${bf})` : `calc(1.3rem * ${bf})`, If.marginTop = `-${Cf}em`, If.transformOrigin = `50% calc(50% + ${Cf}em)`
      }
      return If
    }

    function Uf(ff) {
      let {
        settings: tf,
        touch: If,
        inPreview: bf,
        inEditor: Lf,
        pressed: nf = !1,
        pressRef: Ef
      } = ff;
      return (0, zf.jsx)("div", {
        className: ef()("Crosshair", {
          Touch: If,
          CrosshairInPreview: bf,
          CrosshairInEditor: Lf || bf
        }),
        ref: Ef,
        style: {
          transform: Xf(nf, tf.growOnClick),
          ...wf(tf, If)
        },
        children: "+"
      })
    }

    function Jf(ff, tf) {
      return ff / tf + "px"
    }

    function rf(ff, tf, If, bf) {
      return {
        ...kf(ff, tf, If),
        width: Jf(ff.w, If),
        height: Jf(ff.h, If),
        background: bf
      }
    }

    function Tf(ff, tf, If) {
      return {
        left: Jf(ff.x, tf),
        top: Jf(ff.y, tf),
        width: Jf(ff.size, tf),
        height: Jf(ff.size, tf),
        borderWidth: Jf(ff.border, tf),
        borderColor: If,
        background: ff.filled ? If : void 0
      }
    }
    const Of = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function kf(ff, tf, If) {
      const [bf, ef] = ff.arm ? Of[ff.arm] : [0, 0], Lf = Math.round(tf * If);
      return {
        left: Jf(ff.x + bf * Lf, If),
        top: Jf(ff.y + ef * Lf, If)
      }
    }

    function Kf(ff) {
      return ff.arm ? {
        "data-arm": ff.arm,
        "data-x": ff.x,
        "data-y": ff.y
      } : {}
    }

    function lf(ff) {
      let {
        settings: tf,
        inPreview: If,
        inEditor: bf,
        pressed: Ef = !1,
        spread: df,
        spreadRef: sf
      } = ff;
      const Df = (0, Lf.useRef)(null),
        {
          box: Xf,
          dpr: of
        } = function(ff) {
          const [tf, If] = (0, Lf.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Lf.useLayoutEffect)((() => {
            const tf = ff.current;
            if (!tf) return;
            const bf = () => {
              const ff = tf.getBoundingClientRect(),
                bf = window.devicePixelRatio || 1;
              If((tf => tf.dpr === bf && tf.box.left === ff.left && tf.box.top === ff.top && tf.box.width === ff.width && tf.box.height === ff.height ? tf : {
                box: {
                  left: ff.left,
                  top: ff.top,
                  width: ff.width,
                  height: ff.height
                },
                dpr: bf
              }))
            };
            bf();
            const ef = new ResizeObserver(bf);
            return ef.observe(tf), window.addEventListener("resize", bf), window.addEventListener("scroll", bf, !0), () => {
              ef.disconnect(), window.removeEventListener("resize", bf), window.removeEventListener("scroll", bf, !0)
            }
          }), [ff]), tf
        }(Df),
        Cf = (0, Lf.useRef)(of);
      Cf.current = of;
      const wf = af(tf, of, Ef && tf.growOnClick ? uf : 1),
        Uf = function(ff, tf, If) {
          const bf = Math.round((ff.left + ff.width / 2) * If - tf / 2),
            ef = Math.round((ff.top + ff.height / 2) * If - tf / 2);
          return {
            x: bf / If - ff.left,
            y: ef / If - ff.top
          }
        }(Xf, wf.cell, of),
        Jf = (0, nf.m)(tf.color),
        Of = (0, nf.m)(tf.outlineColor),
        lf = (0, Lf.useRef)(0);
      (0, Lf.useLayoutEffect)((() => {
        if (sf) return sf.current = ff => {
          var tf;
          lf.current = ff, null === (tf = Df.current) || void 0 === tf || tf.querySelectorAll("[data-arm]").forEach((tf => {
            Object.assign(tf.style, kf(function(ff) {
              return {
                x: Number(ff.dataset.x),
                y: Number(ff.dataset.y),
                arm: ff.dataset.arm
              }
            }(tf), ff, Cf.current))
          }))
        }, () => {
          sf.current = null
        }
      }), [sf]);
      const Bf = null !== df && void 0 !== df ? df : lf.current;
      return (0, zf.jsx)("div", {
        ref: Df,
        className: ef()("CrosshairShapes", {
          CrosshairInPreview: If,
          CrosshairInEditor: bf || If,
          CrosshairSpreads: void 0 !== sf
        }),
        children: (0, zf.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Uf.x,
            top: Uf.y,
            opacity: tf.opacity / 100
          },
          children: (0, zf.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [wf.ringOutline && (0, zf.jsx)("div", {
              className: "CrosshairRing",
              style: Tf(wf.ringOutline, of, Of)
            }), wf.outlines.map(((ff, tf) => (0, zf.jsx)("div", {
              className: "CrosshairPart",
              ...Kf(ff),
              style: rf(ff, Bf, of, Of)
            }, `o${tf}`))), wf.ring && (0, zf.jsx)("div", {
              className: "CrosshairRing",
              style: Tf(wf.ring, of, Jf)
            }), wf.fills.map(((ff, tf) => (0, zf.jsx)("div", {
              className: "CrosshairPart",
              ...Kf(ff),
              style: rf(ff, Bf, of, Jf)
            }, `f${tf}`)))]
          })
        })
      })
    }
  },
  37343: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      f: () => Cf,
      i: () => of
    });
    var bf = If(37330);
    const ef = "XH1-",
      Lf = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      nf = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Ef = ["color", "outlineColor"],
      af = 1 + 3 * Ef.length + nf.length + 1,
      df = Math.ceil(8 * af / Math.log2(62)),
      sf = ef.length + df;

    function Df(ff) {
      let tf = 90;
      for (const If of ff) tf = 31 * tf + If & 255;
      return tf
    }
    const zf = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      uf = BigInt(zf.length);

    function Xf(ff, tf) {
      let If = 0n;
      for (const ef of ff) {
        const ff = zf.indexOf(ef);
        if (ff < 0) return null;
        If = If * uf + BigInt(ff)
      }
      if (If >> BigInt(8 * tf) !== 0n) return null;
      const bf = [];
      for (let ef = 0; ef < tf; ef++) bf.unshift(Number(0xffn & If)), If >>= 8n;
      return bf
    }

    function of(ff) {
      let tf = "shapes" === ff.style ? 1 : 0;
      Lf.forEach(((If, bf) => {
        ff[If] && (tf |= 1 << bf + 1)
      }));
      const If = [tf];
      for (const ef of Ef) {
        const tf = (0, bf.j)(ef, ff[ef]);
        If.push(tf >> 16 & 255, tf >> 8 & 255, 255 & tf)
      }
      for (const ef of nf) {
        const {
          min: tf,
          step: Lf
        } = bf.e[ef];
        If.push(Math.round(((0, bf.j)(ef, ff[ef]) - tf) / Lf))
      }
      return If.push(Df(If)), ef + function(ff, tf) {
        let If = 0n;
        for (const ef of ff) If = If << 8n | BigInt(ef);
        let bf = "";
        for (let ef = 0; ef < tf; ef++) bf = zf[Number(If % uf)] + bf, If /= uf;
        return bf
      }(If, df)
    }

    function Cf(ff) {
      for (const tf of ff.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${df}})`, "gi"))) {
        const ff = wf(Xf(tf[1], af));
        if (ff) return ff
      }
      return null
    }

    function wf(ff) {
      if (!ff || ff.length !== af || Df(ff.slice(0, -1)) !== ff[ff.length - 1]) return null;
      const tf = ff[0],
        If = {
          ...bf.g,
          style: 1 & tf ? "shapes" : "classic"
        };
      Lf.forEach(((ff, bf) => {
        If[ff] = 0 !== (tf & 1 << bf + 1)
      }));
      let ef = 1;
      for (const bf of Ef) If[bf] = ff[ef] << 16 | ff[ef + 1] << 8 | ff[ef + 2], ef += 3;
      for (const Lf of nf) {
        const {
          min: tf,
          step: nf
        } = bf.e[Lf];
        If[Lf] = (0, bf.j)(Lf, tf + ff[ef] * nf), ef++
      }
      return If
    }
  },
  37330: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf,
      g: () => ef,
      j: () => Lf,
      m: () => df,
      n: () => af,
      o: () => sf,
      q: () => Ef,
      s: () => nf
    });
    const bf = {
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
      ef = Object.freeze({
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

    function Lf(ff, tf) {
      var If;
      const {
        min: Lf,
        max: nf,
        step: Ef
      } = bf[ff];
      if (!Number.isFinite(tf)) return ef[ff];
      const af = (null !== (If = String(Ef).split(".")[1]) && void 0 !== If ? If : "").length,
        df = Number((Math.round(tf / Ef) * Ef).toFixed(af));
      return Math.min(nf, Math.max(Lf, df))
    }

    function nf(ff, tf, If) {
      const bf = "number" === typeof If ? Lf(tf, If) : If;
      return {
        ...ff,
        [tf]: bf
      }
    }

    function Ef(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(ef).every((bf => If.includes(bf) || ff[bf] === tf[bf]))
    }

    function af(ff) {
      return Ef(ff, ef)
    }

    function df(ff) {
      return `#${ff.toString(16).padStart(6,"0")}`
    }

    function sf(ff) {
      const tf = /^#?([0-9a-f]{6})$/i.exec(ff.trim());
      return tf ? parseInt(tf[1], 16) : null
    }
  },
  37346: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      e: () => Df,
      i: () => zf,
      l: () => uf
    });
    var bf = If(77),
      ef = If(36),
      Lf = If(37343),
      nf = If(37330);
    const Ef = "crosshairCode";
    let af = null;
    const df = new Set;

    function sf() {
      if (null === af) {
        var ff;
        const tf = ef.l.getItem(Ef);
        af = null !== (ff = "string" === typeof tf ? (0, Lf.f)(tf) : null) && void 0 !== ff ? ff : nf.g
      }
      return af
    }

    function Df(ff) {
      af = ff, (0, nf.n)(ff) ? ef.l.removeItem(Ef) : ef.l.setItem(Ef, (0, Lf.i)(ff));
      for (const tf of df) tf()
    }

    function zf(ff) {
      return df.add(ff), () => {
        df.delete(ff)
      }
    }

    function uf() {
      const [ff, tf] = (0, bf.useState)(sf);
      return (0, bf.useEffect)((() => {
        const ff = () => {
          tf(sf())
        };
        return ff(), zf(ff)
      }), []), ff
    }
  },
  37443: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      e: () => nf,
      h: () => Lf
    });
    var bf = If(77);
    const ef = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ff) {
        var tf;
        return null !== (tf = this.inFlight.get(ff)) && void 0 !== tf ? tf : 0
      }
      setInFlight(ff, tf) {
        this.getInFlight(ff) !== tf && (this.inFlight.set(ff, tf), this.notify())
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      getLanding(ff) {
        var tf, If;
        return null !== (tf = null === (If = this.landings.get(ff)) || void 0 === If ? void 0 : If.at(-1)) && void 0 !== tf ? tf : null
      }
      hasLanding(ff, tf) {
        var If, bf;
        return null !== (If = null === (bf = this.landings.get(ff)) || void 0 === bf ? void 0 : bf.includes(tf)) && void 0 !== If && If
      }
      addLanding(ff, tf) {
        var If;
        const bf = null !== (If = this.landings.get(ff)) && void 0 !== If ? If : [];
        return this.landings.set(ff, [...bf, tf]), this.notify(), () => {
          this.landings.set(ff, this.landings.get(ff).filter((ff => ff !== tf))), this.notify()
        }
      }
      notify() {
        for (const ff of this.listeners) ff()
      }
    };

    function Lf(ff, tf) {
      const [If, Lf] = (0, bf.useState)((() => ef.getInFlight(ff)));
      return (0, bf.useLayoutEffect)((() => {
        const tf = () => {
          Lf(ef.getInFlight(ff))
        };
        return tf(), ef.subscribe(tf)
      }), [ff]), Math.max(0, tf - If)
    }

    function nf(ff, tf) {
      let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, bf.useLayoutEffect)((() => {
        if (If) return ef.addLanding(ff, tf.current)
      }), [ff, tf, If])
    }
  },
  37352: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      d: () => nf,
      h: () => af,
      l: () => df,
      p: () => Ef
    });
    var bf = If(99),
      ef = If(2164);
    const Lf = ".bloxdreplay",
      nf = "application/octet-stream";

    function Ef() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Lf}`
    }

    function af() {
      return !(0, bf.isMobileApp)()
    }

    function df(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ef();
      return (0, ef.c)(new Blob([ff], {
        type: nf
      }), tf), tf
    }
  },
  37531: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      h: () => Lf
    });
    var bf = If(11505);
    let ef = {
      open: async () => {
        throw new Error(bf.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Lf(ff) {
      ef = ff
    }

    function nf() {
      return ef
    }
  },
  11505: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      g: () => df,
      j: () => sf,
      m: () => af
    });
    var bf = If(28);
    const ef = 1500,
      Lf = 1e3,
      nf = {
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
      Ef = new Set(Object.values(nf).filter((ff => "Error" === ff.type)).map((ff => ff.text)));

    function af(ff) {
      return ff instanceof Error && Ef.has(ff.message) ? ff.message : void 0
    }

    function df(ff) {
      bf.f.Os("hideBottomMessage", ff.text)
    }

    function sf(ff) {
      var tf;
      const If = null !== (tf = ff.timeoutMs) && void 0 !== tf ? tf : "Error" === ff.type ? ef : Lf;
      bf.f.Os("showBottomMessage", {
        message: ff.text,
        timeoutLength: If,
        type: ff.type
      })
    }
  },
  37323: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      h: () => ef
    });
    var bf = If(22);

    function ef(ff, tf) {
      return ff && !tf
    }

    function Lf() {
      return ef(bf.c.get("isTouchScreen"), bf.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  37446: (ff, tf, If) => {
    If.d(tf, {
      A: () => wf,
      b: () => Lf,
      e: () => ef,
      f: () => Ef,
      i: () => Df,
      m: () => df,
      n: () => nf,
      o: () => Xf,
      q: () => of,
      s: () => Uf,
      t: () => zf,
      u: () => af,
      y: () => sf
    });
    var bf = If(452);
    const ef = "bedwarsHud:",
      Lf = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function nf(ff) {
      if ("" !== ff) return {
        "--team": (0, bf.V)(ff),
        "--teamText": (0, bf.W)(ff)
      }
    }

    function Ef(ff) {
      return `${(0,bf.R)(ff)} Bed`
    }

    function af(ff) {
      const tf = /^_?(\w+) Bed$/.exec(ff);
      return tf ? (0, bf.H)(tf[1]) : null
    }

    function df(ff, tf) {
      return ff(`${ef}team_${tf}`)
    }

    function sf(ff, tf) {
      return [...ff.filter((ff => {
        let [If] = ff;
        return If === tf
      })), ...ff.filter((ff => {
        let [If] = ff;
        return If !== tf
      }))]
    }

    function Df(ff, tf) {
      return ff(`${ef}phase_${tf}`)
    }

    function zf(ff) {
      switch (ff) {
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
    const uf = new Set(["armour", "damage", "generator"]);

    function Xf(ff, tf, If) {
      return uf.has(tf) ? ff(`${ef}upgrade_${tf}`, {
        level: (0, bf.L)(If)
      }) : ff("alarm" === tf && If >= 2 ? `${ef}upgrade_recallAlarm` : `${ef}upgrade_${tf}`)
    }

    function of(ff) {
      return ff.chest ? null : Lf.map((tf => {
        let If = 0;
        for (const ef of ff.player) {
          var bf;
          if ((null === ef || void 0 === ef ? void 0 : ef.name) === tf) If += null !== (bf = ef.amount) && void 0 !== bf ? bf : 1
        }
        return If
      })).join(",")
    }

    function Cf(ff) {
      return ff.split(",").map(Number)
    }

    function wf(ff, tf) {
      const If = null === tf ? void 0 : Cf(tf);
      return Object.fromEntries(Lf.map(((tf, bf) => {
        var ef;
        const Lf = ff[tf],
          nf = null !== (ef = null === Lf || void 0 === Lf ? void 0 : Lf.amount) && void 0 !== ef ? ef : 0,
          Ef = null === Lf || void 0 === Lf ? void 0 : Lf.inventoryAmount;
        return [tf, If && void 0 !== Ef ? Math.max(0, nf + If[bf] - Ef) : nf]
      })))
    }

    function Uf(ff, tf) {
      const If = Cf(tf);
      return Lf.every(((tf, bf) => {
        var ef;
        return (null === (ef = ff[tf]) || void 0 === ef ? void 0 : ef.inventoryAmount) === If[bf]
      }))
    }
  },
  37271: (ff, tf, If) => {
    function bf(ff, tf) {
      return ff && !tf
    }
    If.d(tf, {
      e: () => bf
    })
  },
  37229: (ff, tf, If) => {
    If.d(tf, {
      c: () => Uf,
      f: () => df,
      h: () => of,
      j: () => Xf
    });
    var bf = If(723),
      ef = If(1447),
      Lf = If(1387),
      nf = If(1303),
      Ef = If(2134);
    const af = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function df(ff) {
      return af[ff]
    }

    function sf(ff) {
      return (0, Ef.b)(ff) ? "outdated" : ff instanceof bf.d ? 429 === ff.httpCode ? "busy" : "server" : "offline"
    }

    function Df(ff, tf, If) {
      return (0, nf.postJsonWithMetricsCookiesAndJsonResponse)(`${Lf.clientSideServerUrls.indexUrl}${tf}`, If, {
        retries: 3
      }, ff.getMetricsCookies()).catch((ff => (console.error("Bad response from the server when trying to change name:", tf, ff), {
        outcome: "failed",
        failure: sf(ff)
      })))
    }

    function zf(ff) {
      return "outcome" in ff && "failed" === ff.outcome
    }

    function uf(ff) {
      return console.error("Error when trying to get with new name from DB", ff), {
        outcome: "refused",
        message: ff
      }
    }
    async function Xf(ff) {
      const tf = await Df(ff, "/index/name/random", {});
      return zf(tf) ? tf : "err" in tf ? uf(tf.err) : (ff.setPlayerName(tf.name), {
        outcome: "changed",
        name: tf.name
      })
    }
    async function of(ff, tf) {
      const If = await Df(ff, "/index/name/update", {
        name: tf
      });
      return zf(If) ? If : "err" in If ? uf(If.err) : If.nameExists ? {
        outcome: "taken"
      } : (ff.setPlayerName(tf), {
        outcome: "changed",
        name: tf
      })
    }

    function Cf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const bf = 1 === tf ? 1 : 10 ** (tf - 1),
        Lf = String(bf + Math.floor(If() * (10 ** tf - bf)));
      return `${ff.slice(0,ef.h-tf)}${Lf}`
    }
    const wf = [1, 2, 3, 4];
    async function Uf(ff, tf) {
      const If = await of(ff, tf);
      if ("taken" !== If.outcome) return If;
      for (const bf of wf) {
        const If = Cf(tf, bf),
          ef = await of(ff, If);
        if ("taken" !== ef.outcome) return ef
      }
      return {
        outcome: "taken"
      }
    }
  },
  37307: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      f: () => Lf,
      h: () => nf
    });
    var bf = If(37274);
    let ef = null;

    function Lf(ff) {
      ef = null === ff ? null : {
        ...ff
      }
    }

    function nf(ff) {
      return null === ef ? ff : {
        horizontal: Math.min(ff.horizontal, ef.horizontal),
        vertical: Math.min(ff.vertical, ef.vertical)
      }
    }

    function Ef(ff) {
      const [tf, If] = (0, bf.c)(ff);
      return null === ef ? [tf, If] : [Math.max(ff[0], Math.min(tf, ef.horizontal)), Math.max(ff[1], Math.min(If, ef.vertical))]
    }
  },
  37300: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      f: () => af
    });
    var bf = If(22);
    const ef = 24,
      Lf = "farNametags",
      nf = 1e5;

    function Ef() {
      var ff;
      return null === (ff = bf.c.get("showDistantNametags")) || void 0 === ff || ff
    }

    function af() {
      var ff;
      return null !== (ff = function() {
        const ff = new URLSearchParams(window.location.search).get(Lf),
          tf = null === ff || "" === ff ? NaN : Number(ff);
        return Number.isFinite(tf) && tf >= 0 ? Math.min(tf, nf) : null
      }()) && void 0 !== ff ? ff : Ef() ? 0 : ef
    }
  },
  7192: (ff, tf, If) => {
    function bf(ff, tf) {
      return nf(ff, tf)
    }

    function ef(ff, tf) {
      return nf(Lf(ff), Lf(tf))
    }

    function Lf(ff) {
      var tf, If, bf, ef, Lf;
      return {
        textureOverrides: null !== (tf = ff.textureOverrides) && void 0 !== tf ? tf : {},
        modelOverrides: null !== (If = ff.modelOverrides) && void 0 !== If ? If : {},
        skyBoxes: null !== (bf = ff.skyBoxes) && void 0 !== bf ? bf : {},
        customCss: null !== (ef = ff.customCss) && void 0 !== ef ? ef : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Lf = ff.animations) && void 0 !== Lf ? Lf : {}
      }
    }

    function nf(ff, tf) {
      if (ff === tf) return !0;
      if ("object" !== typeof ff || "object" !== typeof tf || null === ff || null === tf || Array.isArray(ff) !== Array.isArray(tf)) return !1;
      const If = ff,
        bf = tf,
        ef = Object.keys(If);
      return ef.length === Object.keys(bf).length && ef.every((ff => Object.prototype.hasOwnProperty.call(bf, ff) && nf(If[ff], bf[ff])))
    }
    If.d(tf, {
      e: () => ef,
      i: () => bf
    })
  },
  7190: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Ef
    });
    var bf = If(2759),
      ef = If(7192);
    let Lf = null;

    function nf(ff) {
      Lf = {
        pack: ff.metaData.id === bf.b ? null : ff
      }
    }

    function Ef(ff) {
      return !(null === Lf || !(0, ef.i)(Lf.pack, ff)) && (Lf = null, !0)
    }
  },
  37314: (ff, tf, If) => {
    If.d(tf, {
      b: () => df,
      f: () => Df,
      j: () => sf
    });
    var bf = If(929),
      ef = If(99),
      Lf = If(784),
      nf = If(1026);
    const Ef = new Set(["mali_bifrost"]);

    function af() {
      return !1
    }

    function df() {
      if (nf.f) return;
      const ff = (0, ef.pageOperatingSystem)();
      if ("android" !== ff && "windows" !== ff) return;
      if ("windows" === ff) {
        if ((0, nf.c)("webgl_default")) return;
        return ff => "qualcomm" === (0, ef.normaliseGpuVendor)((0, Lf.c)(ff).vendor)
      }
      const tf = (0, bf.m)();
      return null !== tf && Ef.has(tf) ? (0, nf.c)("bifrost_webgl2") ? void 0 : ff => (0, bf.j)((0, Lf.c)(ff).vendor, tf) : (0, nf.c)("webgl_default") ? void 0 : af
    }

    function sf(ff, tf) {
      if ("override" === ff) return () => !0;
      const If = tf();
      return "setting" === ff && If === af ? void 0 : If
    }
    async function Df() {
      try {
        const ff = df(),
          tf = navigator.gpu;
        if (void 0 === ff || ff === af || void 0 === tf) return !1;
        const If = await (0, Lf.n)(tf, {
          seed: !1,
          compatibility: ff
        });
        return "string" !== typeof If && If.compatibility && !(0, Lf.i)(If.adapter)
      } catch (ff) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ff), !1
      }
    }
  },
  37455: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      f: () => nf
    });
    const bf = [{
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

    function ef(ff) {
      let tf, If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ff) {
        if (!Number.isFinite(ff)) return "0";
        if (Math.abs(ff) < 100) {
          const tf = ff < 0 ? "-" : "",
            If = Math.abs(ff);
          return If >= 10 ? `${tf}${If.toFixed(1).replace(/\.0$/,"")}` : `${tf}${If.toFixed(2).replace(/\.?0+$/,"")}`
        }
        tf = BigInt(Math.floor(ff))
      } else tf = ff;
      const ef = tf < 0n ? -tf : tf,
        Lf = tf < 0n ? "-" : "",
        nf = ef.toString();
      if (nf.length <= If) return `${Lf}${nf}`;
      const Ef = 3 * Math.floor((nf.length - 1) / 3);
      if (Ef < 3) return `${Lf}${nf}`;
      if (Ef > 3 * bf.length) {
        const ff = nf[0],
          tf = nf.slice(1, 3).replace(/0+$/, "");
        return `${Lf}${tf?`${ff}.${tf}`:ff}e${nf.length-1}`
      }
      const {
        threshold: af,
        suffix: df
      } = bf[bf.length - Ef / 3], sf = ef / af, Df = Number(1000n * (ef % af) / af), zf = Number(sf) + Df / 1e3;
      let uf;
      return uf = zf >= 100 ? Math.floor(zf).toString() : zf >= 10 ? zf.toFixed(1).replace(/\.0$/, "") : zf.toFixed(2).replace(/\.?0+$/, ""), `${Lf}${uf}${df}`
    }
    const Lf = bf.map((ff => {
      let {
        threshold: tf,
        suffix: If
      } = ff;
      return {
        threshold: Number(tf),
        suffix: If
      }
    })).filter((ff => {
      let {
        threshold: tf
      } = ff;
      return Number.isFinite(tf)
    }));

    function nf(ff) {
      const tf = Math.abs(ff),
        If = ff < 0 ? "-" : "";
      for (const {
          threshold: bf,
          suffix: ef
        }
        of Lf)
        if (tf >= bf) {
          const ff = tf / bf;
          if (ff >= 1e3) return `${If}${tf.toExponential(2).replace("e+","e")}`;
          let Lf;
          return Lf = ff >= 100 ? Math.floor(ff).toString() : ff >= 10 ? ff.toFixed(1).replace(/\.0$/, "") : ff.toFixed(2).replace(/\.?0+$/, ""), `${If}${Lf}${ef}`
        } return `${If}${tf}`
    }
  },
  37274: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    var bf = If(876);

    function ef(ff) {
      return [Math.max(bf.d.maxChunkHorizAddDistance, ff[0]), Math.max(bf.d.maxChunkVertAddDistance, ff[1])]
    }
  },
  37386: (ff, tf, If) => {
    If.d(tf, {
      d: () => Df,
      g: () => nf,
      i: () => df,
      k: () => af
    });
    var bf = If(452);
    const ef = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Lf = {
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

    function nf(ff) {
      var tf;
      return null !== (tf = Lf[ff]) && void 0 !== tf ? tf : {
        translationKey: ""
      }
    }
    const Ef = {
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

    function af(ff) {
      return ef.includes(ff)
    }

    function df(ff) {
      var tf;
      return !0 === (null === ff || void 0 === ff || null === (tf = ff.customAttributes) || void 0 === tf ? void 0 : tf.cannotEnchant)
    }

    function sf(ff) {
      const tf = Math.sin(ff / 80),
        If = ff => {
          if (ff <= 0) return 0;
          if (ff > 1) return 1;
          let tf = 0;
          const If = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let bf = 0; bf < If.length; bf++) {
            tf += (bf % 2 === 0 ? 1 : -1) * If[bf] * Math.pow(ff, 2 + bf) / (2 + bf)
          }
          return 72 * tf
        },
        bf = .3 - .78 * tf,
        ef = .5 - .78 * tf,
        Lf = .6 - .7 * tf,
        nf = .8 - .6 * tf;
      let Ef = If(bf),
        af = If(ef) - Ef,
        df = If(Lf) - af - Ef,
        sf = If(nf) - df - af - Ef;
      bf < .041 && (af /= 1 - Ef, df /= 1 - Ef, sf /= 1 - Ef, Ef = 0), ef < .041 && (Ef /= 1 - af, df /= 1 - af, sf /= 1 - af, af = 0), Lf < .041 && (Ef /= 1 - df, af /= 1 - df, sf /= 1 - df, df = 0), nf < .041 && (Ef /= 1 - sf, af /= 1 - sf, df /= 1 - sf, sf = 0);
      return {
        commonProb: Ef,
        uncommonProb: af,
        rareProb: df,
        epicProb: sf,
        legendaryProb: 1 - (sf + df + af + Ef)
      }
    }

    function Df(ff, tf) {
      const {
        min: If,
        max: ef
      } = Ef[ff][tf], Lf = bf.d.sampleUniformIntDistribution(If, ef, "includeMax");
      return {
        ...sf(Lf),
        level: Lf
      }
    }
  },
  37492: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = 10
  },
  37367: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      d: () => ef,
      f: () => Ef,
      j: () => Lf,
      l: () => nf
    });
    const bf = 4194304,
      ef = 16777216,
      Lf = 25,
      nf = 4096,
      Ef = 8192
  },
  37358: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      f: () => af,
      h: () => ef,
      j: () => Ef,
      n: () => nf,
      q: () => sf,
      s: () => df,
      t: () => Df
    });
    var bf = If(37367);
    const ef = "/v1/part",
      Lf = "/v1/finish",
      nf = "/v1/release",
      Ef = "/v1/relay",
      af = bf.c,
      df = 6e4,
      sf = 15e3;

    function Df(ff) {
      return Math.ceil(ff / 16384 * 1e3)
    }
  },
  37340: () => {},
  37485: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);