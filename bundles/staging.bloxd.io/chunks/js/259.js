export const id = 259;
export const ids = [259];
export const modules = {
  40100: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => et
    });
    var bf = If(77);
    const ef = "newPlayerDeal",
      Lf = 36e5,
      nf = [4, 12, 20, 20, 30];
    const Ef = 12 * Lf;

    function af(ff) {
      return ff - Ef
    }

    function df(ff, tf, If) {
      const bf = af(If);
      return tf >= bf && tf < If && (null === ff.lastShownAt || ff.lastShownAt < bf)
    }

    function sf(ff, tf) {
      const {
        arrival: If,
        now: bf,
        endsAt: ef,
        playedOnDevice: Ef
      } = tf;
      return !(bf >= ef || !Ef) && (!(!df(ff, bf, ef) && 0 !== ff.shownCount && null !== ff.lastShownAt) || "open" === If && bf - ff.lastShownAt >= (af = ff.shownCount, nf[Math.min(Math.max(af, 1), nf.length) - 1] * Lf));
      var af
    }
    var Df = If(440),
      zf = If(1799),
      uf = If(22),
      Xf = If(2485),
      of = If(4353),
      Cf = If(4360),
      wf = If(2430),
      Uf = If(1387),
      Jf = If(1303);
    var rf = If(1641),
      Tf = If(36),
      Of = If(1198),
      kf = If(4197),
      Kf = If(1645),
      lf = If(4202),
      Bf = If(2939),
      Qf = If(1299),
      Yf = If(6065),
      Af = If(4253),
      Sf = If(4262),
      Vf = If(1379),
      jf = If(1768),
      Rf = If(4555),
      Pf = If(37483),
      yf = If(4270),
      mf = If(37488),
      hf = If(1474);

    function vf(ff) {
      let {
        shownView: tf,
        close: If,
        shownAt: ef
      } = ff;
      const {
        t: Lf
      } = (0, Vf.B)(), nf = (0, Af.N)(), {
        purchaseUnderWay: Ef,
        notice: af,
        needsLogin: df,
        buyPack: sf
      } = (0, mf.f)("popup", (() => {
        If(!1)
      })), Df = null === nf;
      (0, bf.useEffect)((() => {
        Df && If(!1)
      }), [Df, If]);
      const zf = null !== nf && void 0 !== nf ? nf : tf;
      (0, bf.useLayoutEffect)((() => {
        ef.current = performance.now()
      }), [ef]);
      const uf = ff => {
        (0, yf.j)(ef.current, performance.now()) || ff()
      };
      return (0, hf.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, hf.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Lf("newPlayerDeal:title")
        }), (0, hf.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Lf("newPlayerDeal:samePrice")
        }), (0, hf.jsx)(Pf.d, {
          className: "NewPlayerDealClockBig",
          endsAt: zf.endsAt,
          children: (0, hf.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Lf("newPlayerDeal:limit")
          })
        }), (0, hf.jsx)(Pf.f, {
          view: zf,
          needsLogin: df,
          busy: Ef,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ff => {
            uf((() => {
              sf(zf, ff)
            }))
          }
        }), (0, hf.jsx)(Rf.f, {
          notice: af,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, hf.jsx)(jf.k, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            uf((() => {
              If(!0)
            }))
          },
          children: Lf("newPlayerDeal:noThanks")
        })]
      })
    }

    function Nf(ff) {
      let {
        arm: tf,
        children: If
      } = ff;
      return (0, bf.useEffect)((() => {
        (0, Af.G)(!0)
      }), []), (0, Af.Q)(tf, "popup"), If
    }

    function Gf(ff) {
      let tf = null;
      const If = {
        current: 1 / 0
      };
      let bf = () => {};
      rf.NotificationProvider.showCustomPopup({
        body: ef => (bf = ef, (0, hf.jsx)(Nf, {
          arm: ff.arm,
          children: (0, hf.jsx)(vf, {
            shownView: ff,
            close: ff => {
              tf ??= ff, ef()
            },
            shownAt: If
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, yf.j)(If.current, performance.now()) || bf()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((If => {
        (0, Af.G)(!1), !1 !== tf && "notificationTornDown" !== If && (0, Af.z)("new_player_deal.close", (0, yf.e)(ff.arm, "popup"))
      }))
    }
    const Zf = 2500,
      xf = 6e4;
    const Mf = 500,
      Wf = 6e4;

    function qf(ff) {
      const tf = Date.now() + Wf;
      return new Promise((If => {
        const bf = () => {
          ff() ? (0, lf.d)() || rf.NotificationProvider.hasPopup() || (0, Kf.n)() || (0, Af.s)() || null !== uf.c.get("openEverythingMenuName") ? Date.now() > tf ? If(!1) : setTimeout(bf, Mf) : If(!0) : If(!1)
        };
        bf()
      }))
    }
    const gf = "newPlayerDealPointerDeferred_";
    let pf = !1,
      Ff = null;

    function Hf(ff, tf) {
      var If;
      return (null === (If = Ff) || void 0 === If ? void 0 : If.accountId) === tf && Ff.shownCount === ff.shownCount
    }

    function ft(ff, tf, If) {
      return !!Hf(tf, If) && (Ff = null, (0, Af.v)(If), Gf(ff), !0)
    }
    async function tt(ff, tf, If, bf) {
      if (pf) return !1;
      let ef;
      pf = !0;
      try {
        ef = await async function(ff) {
          const {
            newPlayerDeal: tf,
            counted: If
          } = await (0, Jf.postJsonWithMetricsCookiesAndJsonResponse)(`${Uf.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ff
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: tf,
            counted: !0 === If
          }
        }(tf.shownCount)
      } catch (Lf) {
        return console.error("New player deal: counting a showing of its popup failed", Lf), !1
      } finally {
        pf = !1
      }
      return (0, Af.J)(If, ef.newPlayerDeal), ef.counted && null !== ef.newPlayerDeal && (Ff = {
        accountId: bf,
        shownCount: ef.newPlayerDeal.shownCount
      }, "landingPage" === uf.c.get("gameState") && ft(ff, ef.newPlayerDeal, bf)), !0
    }
    let It = null;

    function bt(ff, tf, If, ef, Lf) {
      var nf;
      const {
        gameState: Ef
      } = (0, uf.m)(["gameState"]), zf = "landingPage" === Ef, {
        pointing: Xf
      } = (0, kf.f)(), of = (0, bf.useRef)(Xf);
      of.current = Xf;
      const Cf = (0, bf.useRef)(ff);
      Cf.current = ff;
      const Uf = (0, bf.useRef)(tf);
      Uf.current = tf;
      const Jf = (0, bf.useRef)(If);
      Jf.current = If;
      const [rf, Kf] = (0, bf.useState)(null), lf = (0, bf.useRef)(0), Bf = (0, bf.useRef)(0), Qf = (0, bf.useRef)(!1), Yf = (0, bf.useCallback)((ff => {
        "open" === function(ff) {
          const tf = ff ? (0, Of.getVisitSessionId)() : (0, Of.peekVisitSessionId)(),
            If = null !== tf && tf === It ? "return" : "open";
          return It = tf, If
        }(ff) && (Qf.current = !0), lf.current++, Kf({
          seq: lf.current,
          kind: Qf.current ? "open" : "return"
        })
      }), []);
      (0, bf.useEffect)((() => {
        if (!zf) return void Kf(null);
        Yf(!0);
        const ff = () => {
          "visible" === document.visibilityState && Yf(!0)
        };
        return document.addEventListener("visibilitychange", ff), () => {
          document.removeEventListener("visibilitychange", ff)
        }
      }), [zf, Yf]);
      const Af = null !== (nf = null === ff || void 0 === ff ? void 0 : ff.endsAt) && void 0 !== nf ? nf : null;
      (0, bf.useEffect)((() => {
        if (!zf || null === Af) return;
        const ff = af(Af) - Date.now();
        if (ff <= 0 || ff > wf.b) return;
        const tf = setTimeout((() => {
          Yf(!1)
        }), ff);
        return () => {
          clearTimeout(tf)
        }
      }), [zf, Af, Yf]);
      const Sf = null !== ff && null !== ef && null === Lf;
      (0, bf.useEffect)((() => {
        if (null === rf || !Sf || Bf.current >= rf.seq) return;
        const ff = () => lf.current === rf.seq && "landingPage" === uf.c.get("gameState"),
          tf = setTimeout((() => {
            const tf = Cf.current,
              If = Uf.current;
            if (null === tf || null === If || !ff()) return;
            Bf.current = rf.seq;
            const bf = Date.now(),
              Lf = Hf(If, ef);
            if (!(Lf || sf(If, {
                arrival: rf.kind,
                now: bf,
                endsAt: tf.endsAt,
                playedOnDevice: Tf.l.getItem(Df.Pb) > 0
              }))) return void(Qf.current = !1);
            const nf = df(If, bf, tf.endsAt);
            qf(ff).then((async ff => {
              const tf = Cf.current;
              ff && null !== tf && Uf.current === If && (!of.current || nf || function(ff, tf) {
                return Tf.l.getItem(gf + ff) === tf
              }(ef, If.shownCount) ? Lf ? ft(tf, If, ef) && (Qf.current = !1) : await tt(tf, If, Jf.current, ef) && (Qf.current = !1) : function(ff, tf) {
                Tf.l.setItem(gf + ff, tf)
              }(ef, If.shownCount))
            }))
          }), Zf);
        return () => {
          clearTimeout(tf)
        }
      }), [rf, Sf, ef])
    }

    function et() {
      const {
        userContext: ff
      } = (0, Qf.c)(), tf = (0, Xf.usePurchasesAllowed)(), [If, Lf] = (0, bf.useState)(Sf.i);
      (0, bf.useEffect)((() => (Lf((0, Sf.i)()), (0, Sf.m)(Lf))), []);
      const nf = (0, Af.e)(ff);
      ! function(ff, tf, If) {
        const [Lf, nf] = (0, bf.useState)(0);
        (0, bf.useEffect)((() => {
          if (!tf || null === ff) return;
          if (null !== If) return void(0, Af.D)(ff, (0, Sf.c)());
          if (null !== (0, Af.k)(ff)) return;
          let bf, Lf = !1;
          return (0, Cf.getBillingClient)().getOfferings(ef).then((tf => {
            let {
              offering: If
            } = tf;
            (0, Af.D)(ff, null === If ? [] : If.packages.filter(of.isPricedPackage))
          }), (ff => {
            console.error("New player deal: loading its prices failed", ff), Lf || (bf = setTimeout((() => {
              nf((ff => ff + 1))
            }), xf))
          })), () => {
            Lf = !0, clearTimeout(bf)
          }
        }), [ff, tf, If, Lf])
      }(nf, null !== (0, Af.n)(ff) && (tf || null !== If), If);
      const Ef = (0, Af.N)();
      return bt(Ef, (0, Af.n)(ff), ff, nf, If),
        function() {
          const {
            userContext: ff
          } = (0, Qf.c)(), {
            gameState: tf
          } = (0, uf.m)(["gameState"]);
          (0, bf.useEffect)((() => {
            if ("landingPage" !== tf || !ff.isLoggedIn()) return;
            const If = (0, Af.h)(ff),
              bf = (0, Bf.x)((ff => If.includes(ff.item)));
            null !== bf && ((0, zf.reportAnalyticsClick)({
              id: "store.login_resume",
              value: bf.item
            }), (0, Bf.k)({
              mode: "self",
              source: "loginResume",
              highlight: bf.item
            }))
          }), [ff, tf])
        }(),
        function(ff, tf, If) {
          const ef = (0, bf.useRef)(null);
          (0, bf.useEffect)((() => {
            if (null === If || null === ff || null === tf || ef.current === If) return;
            ef.current = If;
            const bf = ff.packs[0].pack;
            switch (If.show) {
              case "popup":
                (0, Af.v)(tf), Gf(ff);
                break;
              case "store":
                (0, Bf.k)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Bf.k)({
                  mode: "self",
                  source: "loginResume",
                  highlight: bf.packageId
                });
                break;
              case "bought":
                (0, Bf.k)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Af.t)(tf), (0, mf.c)(bf.gems);
                break;
              case "gift":
                (0, Bf.k)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Yf.d)()
            }
          }), [If, ff, tf])
        }(Ef, nf, If), null
    }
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
  37485: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);