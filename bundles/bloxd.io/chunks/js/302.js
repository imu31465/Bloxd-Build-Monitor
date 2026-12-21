export const id = 302;
export const ids = [302];
export const modules = {
  41873: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => TR
    });
    var rk = jk(76),
      Yk = jk(2044);
    const Qk = "newPlayerDeal",
      wk = 36e5,
      Tk = [4, 12, 20, 20, 30];
    const ck = 12 * wk;

    function yk(kk) {
      return kk - ck
    }

    function Uk(kk, Rk, jk) {
      const rk = yk(jk);
      return Rk >= rk && Rk < jk && (null === kk.lastShownAt || kk.lastShownAt < rk)
    }

    function Ak(kk, Rk) {
      const {
        arrival: jk,
        now: rk,
        endsAt: Yk,
        playedOnDevice: Qk
      } = Rk;
      return !(rk >= Yk || !Qk) && (!(!Uk(kk, rk, Yk) && 0 !== kk.shownCount && null !== kk.lastShownAt) || "open" === jk && rk - kk.lastShownAt >= (ck = kk.shownCount, Tk[Math.min(Math.max(ck, 1), Tk.length) - 1] * wk));
      var ck
    }
    var Ck = jk(460),
      Ek = jk(1995),
      Gk = jk(21),
      Lk = jk(2194),
      Dk = jk(2691),
      bk = jk(4738),
      Bk = jk(4742),
      Ik = jk(2627),
      dk = jk(1543),
      lk = jk(1463);
    var Sk = jk(1828),
      qk = jk(39),
      nk = jk(1245),
      Kk = jk(3173),
      ak = jk(4561),
      pk = jk(1833),
      zk = jk(4569),
      Fk = jk(3224),
      Hk = jk(1454),
      Zk = jk(6761),
      tk = jk(4619),
      Xk = jk(4622),
      xk = jk(1528),
      Jk = jk(1970),
      Nk = jk(1642),
      vk = jk(5043),
      fk = jk(39227),
      ik = jk(4624),
      Vk = jk(39233),
      sk = jk(1413);

    function uk(kk) {
      let {
        shownView: Rk,
        close: jk,
        shownAt: Yk
      } = kk;
      const {
        t: Qk
      } = (0, xk.D)(), wk = (0, tk.P)(), {
        purchaseUnderWay: Tk,
        notice: ck,
        needsLogin: yk,
        buyPack: Uk
      } = (0, Vk.f)("popup", (() => {
        jk(!1)
      })), Ak = null === wk;
      (0, rk.useEffect)((() => {
        Ak && jk(!1)
      }), [Ak, jk]);
      const Ck = null !== wk && void 0 !== wk ? wk : Rk;
      (0, rk.useLayoutEffect)((() => {
        Yk.current = performance.now()
      }), [Yk]);
      const Ek = kk => {
        (0, ik.m)(Yk.current, performance.now()) || kk()
      };
      return (0, sk.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, sk.jsx)(Nk.c, {
          children: Qk("newPlayerDeal:title")
        }), (0, sk.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Qk("newPlayerDeal:samePrice")
        }), (0, sk.jsx)(fk.b, {
          className: "NewPlayerDealClockBig",
          endsAt: Ck.endsAt,
          children: (0, sk.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Qk("newPlayerDeal:limit")
          })
        }), (0, sk.jsx)(fk.c, {
          view: Ck,
          needsLogin: yk,
          busy: Tk,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: kk => {
            Ek((() => {
              Uk(Ck, kk)
            }))
          }
        }), (0, sk.jsx)(vk.e, {
          notice: ck,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, sk.jsx)(Jk.e, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Ek((() => {
              jk(!0)
            }))
          },
          children: Qk("newPlayerDeal:noThanks")
        })]
      })
    }

    function Pk(kk) {
      let {
        arm: Rk,
        children: jk
      } = kk;
      return (0, rk.useEffect)((() => {
        (0, tk.G)(!0)
      }), []), (0, tk.S)(Rk, "popup"), jk
    }

    function mk(kk) {
      let Rk = null;
      const jk = {
        current: 1 / 0
      };
      let rk = () => {};
      Sk.NotificationProvider.showCustomPopup({
        body: Yk => (rk = Yk, (0, sk.jsx)(Pk, {
          arm: kk.arm,
          children: (0, sk.jsx)(uk, {
            shownView: kk,
            close: kk => {
              Rk ??= kk, Yk()
            },
            shownAt: jk
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, ik.m)(jk.current, performance.now()) || rk()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((jk => {
        (0, tk.G)(!1), !1 !== Rk && "notificationTornDown" !== jk && (0, tk.B)("new_player_deal.close", (0, ik.d)(kk.arm, "popup"))
      }))
    }
    const hk = 2500,
      gk = 6e4;
    const ek = 500,
      Wk = 6e4;

    function Ok(kk) {
      const Rk = Date.now() + Wk;
      return new Promise((jk => {
        const rk = () => {
          kk() ? (0, zk.g)() || Sk.NotificationProvider.hasPopup() || (0, pk.m)() || (0, tk.r)() || (0, Lk.z)() ? Date.now() > Rk ? jk(!1) : setTimeout(rk, ek) : jk(!0) : jk(!1)
        };
        rk()
      }))
    }
    const Mk = "newPlayerDealPointerDeferred_";
    let kR = !1,
      RR = null;

    function jR(kk, Rk) {
      var jk;
      return (null === (jk = RR) || void 0 === jk ? void 0 : jk.accountId) === Rk && RR.shownCount === kk.shownCount
    }

    function rR(kk, Rk, jk) {
      return !!jR(Rk, jk) && (RR = null, (0, tk.v)(jk), mk(kk), !0)
    }
    async function YR(kk, Rk, jk, rk) {
      if (kR) return !1;
      let Yk;
      kR = !0;
      try {
        Yk = await async function(kk) {
          const {
            newPlayerDeal: Rk,
            counted: jk
          } = await (0, lk.postJsonWithMetricsCookiesAndJsonResponse)(`${dk.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: kk
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Rk,
            counted: !0 === jk
          }
        }(Rk.shownCount)
      } catch (Qk) {
        return console.error("New player deal: counting a showing of its popup failed", Qk), !1
      } finally {
        kR = !1
      }
      return (0, tk.H)(jk, Yk.newPlayerDeal), Yk.counted && null !== Yk.newPlayerDeal && (RR = {
        accountId: rk,
        shownCount: Yk.newPlayerDeal.shownCount
      }, (0, Kk.h)() && rR(kk, Yk.newPlayerDeal, rk)), !0
    }
    let QR = null;

    function wR(kk, Rk, jk, Qk, wk) {
      var Tk;
      const {
        gameState: ck
      } = (0, Gk.p)(["gameState"]), Ek = (0, Kk.e)(ck, (0, Yk.v)().pathname), {
        pointing: Lk
      } = (0, ak.i)(), Dk = (0, rk.useRef)(Lk);
      Dk.current = Lk;
      const bk = (0, rk.useRef)(kk);
      bk.current = kk;
      const Bk = (0, rk.useRef)(Rk);
      Bk.current = Rk;
      const dk = (0, rk.useRef)(jk);
      dk.current = jk;
      const [lk, Sk] = (0, rk.useState)(null), pk = (0, rk.useRef)(0), zk = (0, rk.useRef)(0), Fk = (0, rk.useRef)(!1), Hk = (0, rk.useCallback)((kk => {
        "open" === function(kk) {
          const Rk = kk ? (0, nk.getVisitSessionId)() : (0, nk.peekVisitSessionId)(),
            jk = null !== Rk && Rk === QR ? "return" : "open";
          return QR = Rk, jk
        }(kk) && (Fk.current = !0), pk.current++, Sk({
          seq: pk.current,
          kind: Fk.current ? "open" : "return"
        })
      }), []);
      (0, rk.useEffect)((() => {
        if (!Ek) return void Sk(null);
        Hk(!0);
        const kk = () => {
          "visible" === document.visibilityState && Hk(!0)
        };
        return document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        }
      }), [Ek, Hk]);
      const Zk = null !== (Tk = null === kk || void 0 === kk ? void 0 : kk.endsAt) && void 0 !== Tk ? Tk : null;
      (0, rk.useEffect)((() => {
        if (!Ek || null === Zk) return;
        const kk = yk(Zk) - Date.now();
        if (kk <= 0 || kk > Ik.b) return;
        const Rk = setTimeout((() => {
          Hk(!1)
        }), kk);
        return () => {
          clearTimeout(Rk)
        }
      }), [Ek, Zk, Hk]);
      const tk = null !== kk && null !== Qk && null === wk;
      (0, rk.useEffect)((() => {
        if (null === lk || !tk || zk.current >= lk.seq) return;
        const kk = () => pk.current === lk.seq && (0, Kk.h)(),
          Rk = setTimeout((() => {
            const Rk = bk.current,
              jk = Bk.current;
            if (null === Rk || null === jk || !kk()) return;
            zk.current = lk.seq;
            const rk = Date.now(),
              Yk = jR(jk, Qk);
            if (!(Yk || Ak(jk, {
                arrival: lk.kind,
                now: rk,
                endsAt: Rk.endsAt,
                playedOnDevice: qk.k.getItem(Ck.Ub) > 0
              }))) return void(Fk.current = !1);
            const wk = Uk(jk, rk, Rk.endsAt);
            Ok(kk).then((async kk => {
              const Rk = bk.current;
              kk && null !== Rk && Bk.current === jk && (!Dk.current || wk || function(kk, Rk) {
                return qk.k.getItem(Mk + kk) === Rk
              }(Qk, jk.shownCount) ? Yk ? rR(Rk, jk, Qk) && (Fk.current = !1) : await YR(Rk, jk, dk.current, Qk) && (Fk.current = !1) : function(kk, Rk) {
                qk.k.setItem(Mk + kk, Rk)
              }(Qk, jk.shownCount))
            }))
          }), hk);
        return () => {
          clearTimeout(Rk)
        }
      }), [lk, tk, Qk])
    }

    function TR() {
      const {
        userContext: kk
      } = (0, Hk.d)(), Rk = (0, Dk.usePurchasesAllowed)(), [jk, Yk] = (0, rk.useState)(Xk.l);
      (0, rk.useEffect)((() => (Yk((0, Xk.l)()), (0, Xk.m)(Yk))), []);
      const wk = (0, tk.e)(kk);
      ! function(kk, Rk, jk) {
        const [Yk, wk] = (0, rk.useState)(0);
        (0, rk.useEffect)((() => {
          if (!Rk || null === kk) return;
          if (null !== jk) return void(0, tk.E)(kk, (0, Xk.f)());
          if (null !== (0, tk.i)(kk)) return;
          let rk, Yk = !1;
          return (0, Bk.getBillingClient)().getOfferings(Qk).then((Rk => {
            let {
              offering: jk
            } = Rk;
            (0, tk.E)(kk, null === jk ? [] : jk.packages.filter(bk.d))
          }), (kk => {
            console.error("New player deal: loading its prices failed", kk), Yk || (rk = setTimeout((() => {
              wk((kk => kk + 1))
            }), gk))
          })), () => {
            Yk = !0, clearTimeout(rk)
          }
        }), [kk, Rk, jk, Yk])
      }(wk, null !== (0, tk.m)(kk) && (Rk || null !== jk), jk);
      const Tk = (0, tk.P)();
      return wR(Tk, (0, tk.m)(kk), kk, wk, jk),
        function() {
          const {
            userContext: kk
          } = (0, Hk.d)(), {
            gameState: Rk
          } = (0, Gk.p)(["gameState"]);
          (0, rk.useEffect)((() => {
            if ("landingPage" !== Rk || !kk.isLoggedIn()) return;
            const jk = (0, tk.g)(kk),
              rk = (0, Fk.G)((kk => jk.includes(kk.item)));
            null !== rk && ((0, Ek.reportAnalyticsClick)({
              id: "store.login_resume",
              value: rk.item
            }), (0, Fk.u)({
              mode: "self",
              source: "loginResume",
              highlight: rk.item
            }))
          }), [kk, Rk])
        }(),
        function(kk, Rk, jk) {
          const Yk = (0, rk.useRef)(null);
          (0, rk.useEffect)((() => {
            if (null === jk || null === kk || null === Rk || Yk.current === jk) return;
            Yk.current = jk;
            const rk = kk.packs[0].pack;
            switch (jk.show) {
              case "popup":
                (0, tk.v)(Rk), mk(kk);
                break;
              case "store":
                (0, Fk.u)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Fk.u)({
                  mode: "self",
                  source: "loginResume",
                  highlight: rk.packageId
                });
                break;
              case "bought":
                (0, Fk.u)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, tk.u)(Rk), (0, Vk.b)(rk.gems);
                break;
              case "gift":
                (0, Fk.u)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Zk.f)()
            }
          }), [jk, kk, Rk])
        }(Tk, wk, jk), null
    }
  },
  39227: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Lk,
      c: () => bk
    });
    jk(39231);
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1606),
      ck = jk(1970),
      yk = jk(4641),
      Uk = jk(1867),
      Ak = jk(4277),
      Ck = jk(5021),
      Ek = jk(3228),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        endsAt: Rk,
        className: jk,
        children: rk
      } = kk;
      return (0, Gk.jsxs)(Tk.b, {
        level: 2,
        as: "span",
        className: Qk()("NewPlayerDealClock", jk),
        children: [(0, Gk.jsx)(Uk.e, {
          name: "hourglass"
        }), (0, Gk.jsx)(yk.e, {
          toTime: Rk
        }), rk]
      })
    }

    function Dk(kk) {
      let {
        offered: Rk,
        needsLogin: jk,
        busy: rk,
        highlight: Yk,
        lit: yk,
        onBuy: Uk
      } = kk;
      const {
        t: Lk
      } = (0, wk.D)(), {
        pack: Dk
      } = Rk, bk = (0, Ck.f)(Rk.package), Bk = Lk("newPlayerDeal:split", {
        usual: Dk.usualGems.toLocaleString(),
        bonus: (Dk.gems - Dk.usualGems).toLocaleString()
      });
      return (0, Gk.jsxs)(Tk.b, {
        level: 2,
        className: Qk()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Yk
        }),
        children: [(0, Gk.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [yk && (0, Gk.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Gk.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Gk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Gk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Gk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Gk.jsx)("img", {
            src: Ek.b[Rk.tier],
            alt: "",
            draggable: !1
          }), (0, Gk.jsx)(Tk.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Lk("newPlayerDeal:tag")
          })]
        }), (0, Gk.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Gk.jsx)(Ak.g, {
            className: "NewPlayerDealPackAmount",
            amount: Dk.gems
          }), yk && (0, Gk.jsx)(Tk.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Bk
          }), !yk && (0, Gk.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Bk
          })]
        }), (0, Gk.jsx)(ck.j, {
          className: "NewPlayerDealBuy",
          loading: rk,
          onClick: Uk,
          ariaLabel: Lk("newPlayerDeal:buyLabel", {
            amount: Dk.gems.toLocaleString(),
            price: bk
          }),
          children: Lk(jk ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: bk
          })
        })]
      })
    }

    function bk(kk) {
      let {
        view: Rk,
        needsLogin: jk,
        busy: Yk,
        highlight: ck,
        lit: yk = !1,
        limitBelow: Uk = !0,
        onBuy: Ak
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)();
      return (0, Gk.jsxs)("div", {
        className: Qk()("NewPlayerDealPacks", Rk.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Rk.packs.map(((kk, Rk) => (0, Gk.jsxs)(rk.Fragment, {
          children: [Rk > 0 && (0, Gk.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Gk.jsx)("i", {})
          }), (0, Gk.jsx)(Dk, {
            offered: kk,
            needsLogin: jk,
            busy: Yk,
            highlight: ck === kk.pack.packageId,
            lit: yk,
            onBuy: () => {
              Ak(kk)
            }
          })]
        }, kk.pack.packageId))), Uk && (0, Gk.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Gk.jsx)(Tk.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Ck("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39233: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => qk,
      f: () => Kk
    });
    jk(39231);
    var rk = jk(4712),
      Yk = jk(1995),
      Qk = jk(4706),
      wk = jk(4767),
      Tk = jk(4827),
      ck = jk(4742),
      yk = jk(1528),
      Uk = jk(1828),
      Ak = jk(1454),
      Ck = jk(1970),
      Ek = jk(1867),
      Gk = jk(4277),
      Lk = jk(4655),
      Dk = jk(4779),
      bk = jk(4619),
      Bk = jk(4622),
      Ik = jk(4624),
      dk = jk(1413);
    const lk = new Tk.d(ck.getBillingClient, ck.addPurchaseRecordListener);

    function Sk(kk, Rk) {
      return (null === kk || !(0, bk.q)(kk)) && ((0, Yk.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Rk.pack.packageId}`
      }), null !== kk && (0, bk.u)(kk), (0, Dk.t)() || qk(Rk.pack.gems), !0)
    }

    function qk(kk) {
      Uk.NotificationProvider.showCustomPopup({
        body: Rk => (0, dk.jsx)(nk, {
          gems: kk,
          close: Rk
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function nk(kk) {
      let {
        gems: Rk,
        close: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, dk.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, dk.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, dk.jsx)(Ek.e, {
            name: "circle-check"
          }), (0, dk.jsx)(Gk.g, {
            amount: Rk
          }), (0, dk.jsx)("span", {
            children: rk("newPlayerDeal:added")
          })]
        }), (0, dk.jsx)(Ck.j, {
          className: "NewPlayerDealAddedOk",
          onClick: jk,
          children: rk("general:ok")
        })]
      })
    }

    function Kk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: jk
      } = (0, Ak.d)(), Yk = (kk, jk) => {
        Rk(), (0, Qk.b)(kk, jk, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Tk,
        notice: yk,
        buy: Uk
      } = (0, wk.c)(Yk), Ck = (0, ck.usePageBillingEligible)(jk), Ek = (0, Bk.l)(), Gk = null === Ek ? !Ck : Ek.guest && !jk.isLoggedIn();
      return {
        purchaseUnderWay: Tk,
        notice: yk,
        needsLogin: Gk,
        buyPack: function(Rk, Qk) {
          (0, bk.B)("new_player_deal.buy", (0, Ik.d)(Rk.arm, kk, Qk.pack.packageId)), null === Ek ? Uk(function(kk) {
            return {
              sku: kk.pack.packageId,
              tier: kk.tier,
              amount: kk.pack.gems,
              bonusPercent: 0,
              package: kk.package
            }
          }(Qk), null, "newPlayerDeal", {
            followPending: !1
          }).then((kk => {
            ! function(kk, Rk, jk) {
              const Yk = (0, bk.e)(Rk);
              switch (kk.kind) {
                case "completed":
                  Sk(Yk, jk);
                  break;
                case "pending":
                case "blocked":
                  lk.followForPage(kk.intentId, (() => {
                    Lk.premiumCurrencyWalletStore.refresh(), Sk(Yk, jk)
                  }));
                  break;
                case "unknownPackage":
                  (0, bk.H)(Rk, null);
                  break;
                case "failed":
                  kk.errorKey === rk.g.newPlayerDealUnavailable && (0, bk.H)(Rk, null)
              }
            }(kk, jk, Qk)
          })) : Gk ? Yk(Qk.pack.packageId, null) : Sk((0, bk.e)(jk), Qk) && (0, Dk.t)() && (0, Dk.y)({
            amount: Qk.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Qk.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39231: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);