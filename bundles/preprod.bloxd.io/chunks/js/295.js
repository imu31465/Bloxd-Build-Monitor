export const id = 295;
export const ids = [295];
export const modules = {
  42815: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => ie
    });
    var Xk = Ck(62),
      Sk = Ck(2092);
    const Tk = "newPlayerDeal",
      wk = 36e5,
      ik = [4, 12, 20, 20, 30];
    const Gk = 12 * wk;

    function Vk(kk) {
      return kk - Gk
    }

    function Yk(kk, ek, Ck) {
      const Xk = Vk(Ck);
      return ek >= Xk && ek < Ck && (null === kk.lastShownAt || kk.lastShownAt < Xk)
    }

    function dk(kk, ek) {
      const {
        arrival: Ck,
        now: Xk,
        endsAt: Sk,
        playedOnDevice: Tk
      } = ek;
      return !(Xk >= Sk || !Tk) && (!(!Yk(kk, Xk, Sk) && 0 !== kk.shownCount && null !== kk.lastShownAt) || "open" === Ck && Xk - kk.lastShownAt >= (Gk = kk.shownCount, ik[Math.min(Math.max(Gk, 1), ik.length) - 1] * wk));
      var Gk
    }
    var uk = Ck(447),
      Kk = Ck(2043),
      Qk = Ck(21),
      Jk = Ck(2251),
      Pk = Ck(2856),
      xk = Ck(5333),
      ck = Ck(5342),
      Ak = Ck(2787),
      yk = Ck(1522),
      Uk = Ck(1420);
    var Rk = Ck(1874),
      lk = Ck(34),
      pk = Ck(1227),
      nk = Ck(3348),
      fk = Ck(5078),
      Zk = Ck(1876),
      ak = Ck(5082),
      qk = Ck(3398),
      bk = Ck(1414),
      rk = Ck(7439),
      Mk = Ck(5215),
      jk = Ck(5218),
      Lk = Ck(1510),
      zk = Ck(7279),
      hk = Ck(2007),
      Dk = Ck(1618),
      Ek = Ck(5652),
      sk = Ck(40262),
      Ik = Ck(5221),
      tk = Ck(40277),
      Wk = Ck(1402);

    function Hk(kk) {
      let {
        shownView: ek,
        close: Ck,
        shownAt: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Lk.D)(), wk = (0, Mk.N)(), {
        purchaseUnderWay: ik,
        notice: Gk,
        needsLogin: Vk,
        buyPack: Yk
      } = (0, tk.g)("popup", (() => {
        Ck(!1)
      })), dk = null === wk;
      (0, Xk.useEffect)((() => {
        dk && Ck(!1)
      }), [dk, Ck]);
      const uk = null !== wk && void 0 !== wk ? wk : ek;
      return (0, tk.k)(uk, Vk), (0, Xk.useLayoutEffect)((() => {
        Sk.current = performance.now()
      }), [Sk]), (0, Wk.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Wk.jsx)(Dk.c, {
          children: Tk("newPlayerDeal:title")
        }), (0, Wk.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Tk("newPlayerDeal:samePrice")
        }), (0, Wk.jsx)(sk.e, {
          className: "NewPlayerDealClockBig",
          endsAt: uk.endsAt,
          children: (0, Wk.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Tk("newPlayerDeal:limit")
          })
        }), (0, Wk.jsx)(sk.i, {
          view: uk,
          needsLogin: Vk,
          busy: ik,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: kk => {
            (0, zk.e)(Sk, (() => {
              Yk(uk, kk)
            }))
          }
        }), (0, Wk.jsx)(Ek.b, {
          notice: Gk,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, Wk.jsx)(hk.g, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, zk.e)(Sk, (() => {
              Ck(!0)
            }))
          },
          children: Tk("newPlayerDeal:noThanks")
        })]
      })
    }

    function vk(kk) {
      let {
        arm: ek,
        children: Ck
      } = kk;
      return (0, Xk.useEffect)((() => {
        (0, Mk.F)(!0)
      }), []), (0, Mk.Q)(ek, "popup"), Ck
    }

    function mk(kk) {
      let ek = null;
      const Ck = {
        current: 1 / 0
      };
      let Xk = () => {};
      Rk.NotificationProvider.showCustomPopup({
        body: Sk => (Xk = Sk, (0, Wk.jsx)(vk, {
          arm: kk.arm,
          children: (0, Wk.jsx)(Hk, {
            shownView: kk,
            close: kk => {
              ek ??= kk, Sk()
            },
            shownAt: Ck
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, zk.e)(Ck, (() => {
            Xk()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((Ck => {
        (0, Mk.F)(!1), !1 !== ek && "notificationTornDown" !== Ck && (0, Mk.A)("new_player_deal.close", (0, Ik.e)(kk.arm, "popup"))
      }))
    }
    const Ok = 2500,
      gk = 6e4;
    const Nk = 500,
      Bk = 6e4;

    function Fk(kk) {
      const ek = Date.now() + Bk;
      return new Promise((Ck => {
        const Xk = () => {
          kk() ? (0, ak.g)() || Rk.NotificationProvider.hasPopup() || (0, Zk.q)() || (0, Mk.q)() || (0, Jk.u)() ? Date.now() > ek ? Ck(!1) : setTimeout(Xk, Nk) : Ck(!0) : Ck(!1)
        };
        Xk()
      }))
    }
    const ke = "newPlayerDealPointerDeferred_";
    let ee = !1,
      Ce = null;

    function Xe(kk, ek) {
      var Ck;
      return (null === (Ck = Ce) || void 0 === Ck ? void 0 : Ck.accountId) === ek && Ce.shownCount === kk.shownCount
    }

    function Se(kk, ek, Ck) {
      return !!Xe(ek, Ck) && (Ce = null, (0, Mk.v)(Ck), mk(kk), !0)
    }
    async function oe(kk, ek, Ck, Xk) {
      if (ee) return !1;
      let Sk;
      ee = !0;
      try {
        Sk = await async function(kk) {
          const {
            newPlayerDeal: ek,
            counted: Ck
          } = await (0, Uk.postJsonWithMetricsCookiesAndJsonResponse)(`${yk.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: kk
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: ek,
            counted: !0 === Ck
          }
        }(ek.shownCount)
      } catch (Tk) {
        return console.error("New player deal: counting a showing of its popup failed", Tk), !1
      } finally {
        ee = !1
      }
      return (0, Mk.G)(Ck, Sk.newPlayerDeal), Sk.counted && null !== Sk.newPlayerDeal && (Ce = {
        accountId: Xk,
        shownCount: Sk.newPlayerDeal.shownCount
      }, (0, nk.g)() && Se(kk, Sk.newPlayerDeal, Xk)), !0
    }
    let Te = null;

    function we(kk, ek, Ck, Tk, wk) {
      var ik;
      const {
        gameState: Gk
      } = (0, Qk.r)(["gameState"]), Kk = (0, nk.c)(Gk, (0, Sk.x)().pathname), {
        pointing: Jk
      } = (0, fk.e)(), Pk = (0, Xk.useRef)(Jk);
      Pk.current = Jk;
      const xk = (0, Xk.useRef)(kk);
      xk.current = kk;
      const ck = (0, Xk.useRef)(ek);
      ck.current = ek;
      const yk = (0, Xk.useRef)(Ck);
      yk.current = Ck;
      const [Uk, Rk] = (0, Xk.useState)(null), Zk = (0, Xk.useRef)(0), ak = (0, Xk.useRef)(0), qk = (0, Xk.useRef)(!1), bk = (0, Xk.useCallback)((kk => {
        "open" === function(kk) {
          const ek = kk ? (0, pk.g)() : (0, pk.u)(),
            Ck = null !== ek && ek === Te ? "return" : "open";
          return Te = ek, Ck
        }(kk) && (qk.current = !0), Zk.current++, Rk({
          seq: Zk.current,
          kind: qk.current ? "open" : "return"
        })
      }), []);
      (0, Xk.useEffect)((() => {
        if (!Kk) return void Rk(null);
        bk(!0);
        const kk = () => {
          "visible" === document.visibilityState && bk(!0)
        };
        return document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        }
      }), [Kk, bk]);
      const rk = null !== (ik = null === kk || void 0 === kk ? void 0 : kk.endsAt) && void 0 !== ik ? ik : null;
      (0, Xk.useEffect)((() => {
        if (!Kk || null === rk) return;
        const kk = Vk(rk) - Date.now();
        if (kk <= 0 || kk > Ak.c) return;
        const ek = setTimeout((() => {
          bk(!1)
        }), kk);
        return () => {
          clearTimeout(ek)
        }
      }), [Kk, rk, bk]);
      const Mk = null !== kk && null !== Tk && null === wk;
      (0, Xk.useEffect)((() => {
        if (null === Uk || !Mk || ak.current >= Uk.seq) return;
        const kk = () => Zk.current === Uk.seq && (0, nk.g)(),
          ek = setTimeout((() => {
            const ek = xk.current,
              Ck = ck.current;
            if (null === ek || null === Ck || !kk()) return;
            ak.current = Uk.seq;
            const Xk = Date.now(),
              Sk = Xe(Ck, Tk);
            if (!(Sk || dk(Ck, {
                arrival: Uk.kind,
                now: Xk,
                endsAt: ek.endsAt,
                playedOnDevice: lk.f.getItem(uk.gc) > 0
              }))) return void(qk.current = !1);
            const wk = Yk(Ck, Xk, ek.endsAt);
            Fk(kk).then((async kk => {
              const ek = xk.current;
              kk && null !== ek && ck.current === Ck && (!Pk.current || wk || function(kk, ek) {
                return lk.f.getItem(ke + kk) === ek
              }(Tk, Ck.shownCount) ? Sk ? Se(ek, Ck, Tk) && (qk.current = !1) : await oe(ek, Ck, yk.current, Tk) && (qk.current = !1) : function(kk, ek) {
                lk.f.setItem(ke + kk, ek)
              }(Tk, Ck.shownCount))
            }))
          }), Ok);
        return () => {
          clearTimeout(ek)
        }
      }), [Uk, Mk, Tk])
    }

    function ie() {
      const {
        userContext: kk
      } = (0, bk.b)(), ek = (0, Pk.usePurchasesAllowed)(), [Ck, Sk] = (0, Xk.useState)(jk.n);
      (0, Xk.useEffect)((() => (Sk((0, jk.n)()), (0, jk.q)(Sk))), []);
      const wk = (0, Mk.e)(kk);
      ! function(kk, ek, Ck) {
        const [Sk, wk] = (0, Xk.useState)(0);
        (0, Xk.useEffect)((() => {
          if (!ek || null === kk) return;
          if (null !== Ck) return void(0, Mk.B)(kk, (0, jk.h)());
          if (null !== (0, Mk.k)(kk)) return;
          let Xk, Sk = !1;
          return (0, ck.getBillingClient)().getOfferings(Tk).then((ek => {
            let {
              offering: Ck
            } = ek;
            (0, Mk.B)(kk, null === Ck ? [] : Ck.packages.filter(xk.i))
          }), (kk => {
            console.error("New player deal: loading its prices failed", kk), Sk || (Xk = setTimeout((() => {
              wk((kk => kk + 1))
            }), gk))
          })), () => {
            Sk = !0, clearTimeout(Xk)
          }
        }), [kk, ek, Ck, Sk])
      }(wk, null !== (0, Mk.l)(kk) && (ek || null !== Ck), Ck);
      const ik = (0, Mk.N)();
      return we(ik, (0, Mk.l)(kk), kk, wk, Ck),
        function() {
          const {
            userContext: kk
          } = (0, bk.b)(), {
            gameState: ek
          } = (0, Qk.r)(["gameState"]);
          (0, Xk.useEffect)((() => {
            if ("landingPage" !== ek || !kk.isLoggedIn()) return;
            const Ck = (0, Mk.h)(kk),
              Xk = (0, qk.J)((kk => Ck.includes(kk.item)));
            null !== Xk && ((0, Kk.reportAnalyticsClick)({
              id: "store.login_resume",
              value: Xk.item
            }), (0, qk.t)({
              mode: "self",
              source: "loginResume",
              highlight: Xk.item
            }))
          }), [kk, ek])
        }(),
        function(kk, ek, Ck) {
          const Sk = (0, Xk.useRef)(null);
          (0, Xk.useEffect)((() => {
            if (null === Ck || null === kk || null === ek || Sk.current === Ck) return;
            Sk.current = Ck;
            const Xk = kk.packs[0].pack;
            switch (Ck.show) {
              case "popup":
                (0, Mk.v)(ek), mk(kk);
                break;
              case "store":
                (0, qk.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, qk.t)({
                  mode: "self",
                  source: "loginResume",
                  highlight: Xk.packageId
                });
                break;
              case "bought":
                (0, qk.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Mk.u)(ek), (0, tk.d)(Xk.gems);
                break;
              case "gift":
                (0, qk.t)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, rk.e)()
            }
          }), [Ck, kk, ek])
        }(ik, wk, Ck), null
    }
  },
  40262: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Jk,
      i: () => xk
    });
    Ck(40269);
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(1579),
      Gk = Ck(2007),
      Vk = Ck(5236),
      Yk = Ck(1917),
      dk = Ck(4702),
      uk = Ck(5624),
      Kk = Ck(3402),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        endsAt: ek,
        className: Ck,
        children: Xk
      } = kk;
      return (0, Qk.jsxs)(ik.e, {
        level: 2,
        as: "span",
        className: Tk()("NewPlayerDealClock", Ck),
        children: [(0, Qk.jsx)(Yk.c, {
          name: "hourglass"
        }), (0, Qk.jsx)(Vk.h, {
          toTime: ek
        }), Xk]
      })
    }

    function Pk(kk) {
      let {
        offered: ek,
        needsLogin: Ck,
        busy: Xk,
        highlight: Sk,
        lit: Vk,
        onBuy: Yk
      } = kk;
      const {
        t: Jk
      } = (0, wk.D)(), {
        pack: Pk
      } = ek, xk = (0, uk.e)(ek.package), ck = Jk("newPlayerDeal:split", {
        usual: Pk.usualGems.toLocaleString(),
        bonus: (Pk.gems - Pk.usualGems).toLocaleString()
      });
      return (0, Qk.jsxs)(ik.e, {
        level: 2,
        className: Tk()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Sk
        }),
        children: [(0, Qk.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Vk && (0, Qk.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Qk.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Qk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Qk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Qk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Qk.jsx)("img", {
            src: Kk.b[ek.tier],
            alt: "",
            draggable: !1
          }), (0, Qk.jsx)(ik.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Jk("newPlayerDeal:tag")
          })]
        }), (0, Qk.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Qk.jsx)(dk.e, {
            className: "NewPlayerDealPackAmount",
            amount: Pk.gems
          }), Vk && (0, Qk.jsx)(ik.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: ck
          }), !Vk && (0, Qk.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: ck
          })]
        }), (0, Qk.jsx)(Gk.i, {
          className: "NewPlayerDealBuy",
          loading: Xk,
          onClick: Yk,
          ariaLabel: Jk("newPlayerDeal:buyLabel", {
            amount: Pk.gems.toLocaleString(),
            price: xk
          }),
          children: Jk(Ck ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: xk
          })
        })]
      })
    }

    function xk(kk) {
      let {
        view: ek,
        needsLogin: Ck,
        busy: Sk,
        highlight: Gk,
        lit: Vk = !1,
        limitBelow: Yk = !0,
        onBuy: dk
      } = kk;
      const {
        t: uk
      } = (0, wk.D)();
      return (0, Qk.jsxs)("div", {
        className: Tk()("NewPlayerDealPacks", ek.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ek.packs.map(((kk, ek) => (0, Qk.jsxs)(Xk.Fragment, {
          children: [ek > 0 && (0, Qk.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Qk.jsx)("i", {})
          }), (0, Qk.jsx)(Pk, {
            offered: kk,
            needsLogin: Ck,
            busy: Sk,
            highlight: Gk === kk.pack.packageId,
            lit: Vk,
            onBuy: () => {
              dk(kk)
            }
          })]
        }, kk.pack.packageId))), Yk && (0, Qk.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Qk.jsx)(ik.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: uk("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40277: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Zk,
      g: () => qk,
      k: () => fk
    });
    Ck(40269);
    var Xk = Ck(5316),
      Sk = Ck(2043),
      Tk = Ck(5310),
      wk = Ck(5383),
      ik = Ck(5453),
      Gk = Ck(5433),
      Vk = Ck(5342),
      Yk = Ck(1510),
      dk = Ck(1874),
      uk = Ck(1414),
      Kk = Ck(2007),
      Qk = Ck(1917),
      Jk = Ck(4702),
      Pk = Ck(5246),
      xk = Ck(5396),
      ck = Ck(5215),
      Ak = Ck(5218),
      yk = Ck(5221),
      Uk = Ck(1402);
    const Rk = new ik.e(Vk.getBillingClient, Vk.addPurchaseRecordListener);

    function lk(kk, ek) {
      return (null === kk || !(0, ck.p)(kk)) && ((0, Sk.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ek.pack.packageId}`
      }), null !== kk && (0, ck.u)(kk), (0, xk.s)() || Zk(ek.pack.gems), !0)
    }
    const pk = "newPlayerDeal";

    function nk(kk, ek) {
      const Ck = kk.packs[ek];
      return void 0 === Ck ? null : {
        pkg: Ck.package,
        hostInput: (0, Gk.d)(pk, null)
      }
    }

    function fk(kk, ek) {
      const Ck = null === (0, Ak.n)() && !ek;
      (0, Gk.l)(Ck ? nk(kk, 0) : null), (0, Gk.l)(Ck ? nk(kk, 1) : null)
    }

    function Zk(kk) {
      dk.NotificationProvider.showCustomPopup({
        body: ek => (0, Uk.jsx)(ak, {
          gems: kk,
          close: ek
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ak(kk) {
      let {
        gems: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Yk.D)();
      return (0, Uk.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Uk.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Uk.jsx)(Qk.c, {
            name: "circle-check"
          }), (0, Uk.jsx)(Jk.e, {
            amount: ek
          }), (0, Uk.jsx)("span", {
            children: Xk("newPlayerDeal:added")
          })]
        }), (0, Uk.jsx)(Kk.i, {
          className: "NewPlayerDealAddedOk",
          onClick: Ck,
          children: Xk("general:ok")
        })]
      })
    }

    function qk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Ck
      } = (0, uk.b)(), Sk = (kk, Ck) => {
        ek(), (0, Tk.e)(kk, Ck, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: ik,
        notice: Gk,
        buy: Yk
      } = (0, wk.c)(Sk), dk = (0, Vk.usePageBillingEligible)(Ck), Kk = (0, Ak.n)(), Qk = null === Kk ? !dk : Kk.guest && !Ck.isLoggedIn();
      return {
        purchaseUnderWay: ik,
        notice: Gk,
        needsLogin: Qk,
        buyPack: function(ek, Tk) {
          (0, ck.A)("new_player_deal.buy", (0, yk.e)(ek.arm, kk, Tk.pack.packageId)), null === Kk ? Yk(function(kk) {
            return {
              sku: kk.pack.packageId,
              tier: kk.tier,
              amount: kk.pack.gems,
              bonusPercent: 0,
              package: kk.package
            }
          }(Tk), null, pk, {
            followPending: !1
          }).then((kk => {
            ! function(kk, ek, Ck) {
              const Sk = (0, ck.e)(ek);
              switch (kk.kind) {
                case "completed":
                  lk(Sk, Ck);
                  break;
                case "pending":
                case "blocked":
                  Rk.followForPage(kk.intentId, (() => {
                    Pk.premiumCurrencyWalletStore.refresh(), lk(Sk, Ck)
                  }));
                  break;
                case "unknownPackage":
                  (0, ck.G)(ek, null);
                  break;
                case "failed":
                  kk.errorKey === Xk.f.newPlayerDealUnavailable && (0, ck.G)(ek, null)
              }
            }(kk, Ck, Tk)
          })) : Qk ? Sk(Tk.pack.packageId, null) : lk((0, ck.e)(Ck), Tk) && (0, xk.s)() && (0, xk.E)({
            amount: Tk.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Tk.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40269: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);