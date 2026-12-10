export const id = 259;
export const ids = [259];
export const modules = {
  40074: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => oW
    });
    var mr = or(68);
    const xr = "newPlayerDeal",
      Vr = 36e5,
      Zr = [4, 12, 20, 20, 30];
    const dr = 12 * Vr;

    function Rr(rr) {
      return rr - dr
    }

    function gr(rr, Wr, or) {
      const mr = Rr(or);
      return Wr >= mr && Wr < or && (null === rr.lastShownAt || rr.lastShownAt < mr)
    }

    function Xr(rr, Wr) {
      const {
        arrival: or,
        now: mr,
        endsAt: xr,
        playedOnDevice: dr
      } = Wr;
      return !(mr >= xr || !dr) && (!(!gr(rr, mr, xr) && 0 !== rr.shownCount && null !== rr.lastShownAt) || "open" === or && mr - rr.lastShownAt >= (Rr = rr.shownCount, Zr[Math.min(Math.max(Rr, 1), Zr.length) - 1] * Vr));
      var Rr
    }
    var nr = or(412),
      Sr = or(1776),
      Er = or(20),
      Br = or(2406),
      Nr = or(4362),
      Ur = or(4369),
      zr = or(2341),
      Dr = or(1343),
      pr = or(1270);
    var Kr = or(1604),
      Lr = or(37),
      lr = or(1135),
      Qr = or(4173),
      Fr = or(1613),
      ar = or(4181),
      Cr = or(2865),
      Ar = or(1267),
      fr = or(6075),
      wr = or(4236),
      Or = or(4241),
      kr = or(1329),
      hr = or(1733),
      cr = or(4596),
      br = or(37495),
      Gr = or(4250),
      tr = or(37506),
      er = or(1425);

    function Ir(rr) {
      let {
        shownView: Wr,
        close: or,
        shownAt: xr
      } = rr;
      const {
        t: Vr
      } = (0, kr.v)(), Zr = (0, wr.M)(), {
        purchaseUnderWay: dr,
        notice: Rr,
        needsLogin: gr,
        buyPack: Xr
      } = (0, tr.e)("popup", (() => {
        or(!1)
      })), nr = null === Zr;
      (0, mr.useEffect)((() => {
        nr && or(!1)
      }), [nr, or]);
      const Sr = null !== Zr && void 0 !== Zr ? Zr : Wr;
      (0, mr.useLayoutEffect)((() => {
        xr.current = performance.now()
      }), [xr]);
      const Er = rr => {
        (0, Gr.i)(xr.current, performance.now()) || rr()
      };
      return (0, er.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, er.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Vr("newPlayerDeal:title")
        }), (0, er.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Vr("newPlayerDeal:samePrice")
        }), (0, er.jsx)(br.e, {
          className: "NewPlayerDealClockBig",
          endsAt: Sr.endsAt,
          children: (0, er.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: Vr("newPlayerDeal:limit")
          })
        }), (0, er.jsx)(br.f, {
          view: Sr,
          needsLogin: gr,
          busy: dr,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: rr => {
            Er((() => {
              Xr(Sr, rr)
            }))
          }
        }), (0, er.jsx)(cr.g, {
          notice: Rr,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, er.jsx)(hr.g, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            Er((() => {
              or(!0)
            }))
          },
          children: Vr("newPlayerDeal:noThanks")
        })]
      })
    }

    function vr(rr) {
      let {
        arm: Wr,
        children: or
      } = rr;
      return (0, mr.useEffect)((() => {
        (0, wr.D)(!0)
      }), []), (0, wr.N)(Wr, "popup"), or
    }

    function Mr(rr) {
      let Wr = null;
      const or = {
        current: 1 / 0
      };
      let mr = () => {};
      Kr.NotificationProvider.showCustomPopup({
        body: xr => (mr = xr, (0, er.jsx)(vr, {
          arm: rr.arm,
          children: (0, er.jsx)(Ir, {
            shownView: rr,
            close: rr => {
              Wr ??= rr, xr()
            },
            shownAt: or
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Gr.i)(or.current, performance.now()) || mr()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((or => {
        (0, wr.D)(!1), !1 !== Wr && "notificationTornDown" !== or && (0, wr.z)("new_player_deal.close", (0, Gr.d)(rr.arm, "popup"))
      }))
    }
    const Jr = 2500,
      qr = 6e4;
    const Hr = 500,
      ur = 6e4;

    function Tr(rr) {
      const Wr = Date.now() + ur;
      return new Promise((or => {
        const mr = () => {
          rr() ? (0, ar.i)() || Kr.NotificationProvider.hasPopup() || (0, Fr.m)() || (0, wr.o)() || null !== Er.d.get("openEverythingMenuName") ? Date.now() > Wr ? or(!1) : setTimeout(mr, Hr) : or(!0) : or(!1)
        };
        mr()
      }))
    }
    const Yr = "newPlayerDealPointerDeferred_";
    let sr = !1,
      yr = null;

    function ir(rr, Wr) {
      var or;
      return (null === (or = yr) || void 0 === or ? void 0 : or.accountId) === Wr && yr.shownCount === rr.shownCount
    }

    function Pr(rr, Wr, or) {
      return !!ir(Wr, or) && (yr = null, (0, wr.v)(or), Mr(rr), !0)
    }
    async function jr(rr, Wr, or, mr) {
      if (sr) return !1;
      let xr;
      sr = !0;
      try {
        xr = await async function(rr) {
          const {
            newPlayerDeal: Wr,
            counted: or
          } = await (0, pr.postJsonWithMetricsCookiesAndJsonResponse)(`${Dr.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: rr
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Wr,
            counted: !0 === or
          }
        }(Wr.shownCount)
      } catch (Vr) {
        return console.error("New player deal: counting a showing of its popup failed", Vr), !1
      } finally {
        sr = !1
      }
      return (0, wr.H)(or, xr.newPlayerDeal), xr.counted && null !== xr.newPlayerDeal && (yr = {
        accountId: mr,
        shownCount: xr.newPlayerDeal.shownCount
      }, "landingPage" === Er.d.get("gameState") && Pr(rr, xr.newPlayerDeal, mr)), !0
    }
    let rW = null;

    function WW(rr, Wr, or, xr, Vr) {
      var Zr;
      const {
        gameState: dr
      } = (0, Er.s)(["gameState"]), Sr = "landingPage" === dr, {
        pointing: Br
      } = (0, Qr.g)(), Nr = (0, mr.useRef)(Br);
      Nr.current = Br;
      const Ur = (0, mr.useRef)(rr);
      Ur.current = rr;
      const Dr = (0, mr.useRef)(Wr);
      Dr.current = Wr;
      const pr = (0, mr.useRef)(or);
      pr.current = or;
      const [Kr, Fr] = (0, mr.useState)(null), ar = (0, mr.useRef)(0), Cr = (0, mr.useRef)(0), Ar = (0, mr.useRef)(!1), fr = (0, mr.useCallback)((rr => {
        "open" === function(rr) {
          const Wr = rr ? (0, lr.getVisitSessionId)() : (0, lr.peekVisitSessionId)(),
            or = null !== Wr && Wr === rW ? "return" : "open";
          return rW = Wr, or
        }(rr) && (Ar.current = !0), ar.current++, Fr({
          seq: ar.current,
          kind: Ar.current ? "open" : "return"
        })
      }), []);
      (0, mr.useEffect)((() => {
        if (!Sr) return void Fr(null);
        fr(!0);
        const rr = () => {
          "visible" === document.visibilityState && fr(!0)
        };
        return document.addEventListener("visibilitychange", rr), () => {
          document.removeEventListener("visibilitychange", rr)
        }
      }), [Sr, fr]);
      const wr = null !== (Zr = null === rr || void 0 === rr ? void 0 : rr.endsAt) && void 0 !== Zr ? Zr : null;
      (0, mr.useEffect)((() => {
        if (!Sr || null === wr) return;
        const rr = Rr(wr) - Date.now();
        if (rr <= 0 || rr > zr.e) return;
        const Wr = setTimeout((() => {
          fr(!1)
        }), rr);
        return () => {
          clearTimeout(Wr)
        }
      }), [Sr, wr, fr]);
      const Or = null !== rr && null !== xr && null === Vr;
      (0, mr.useEffect)((() => {
        if (null === Kr || !Or || Cr.current >= Kr.seq) return;
        const rr = () => ar.current === Kr.seq && "landingPage" === Er.d.get("gameState"),
          Wr = setTimeout((() => {
            const Wr = Ur.current,
              or = Dr.current;
            if (null === Wr || null === or || !rr()) return;
            Cr.current = Kr.seq;
            const mr = Date.now(),
              Vr = ir(or, xr);
            if (!(Vr || Xr(or, {
                arrival: Kr.kind,
                now: mr,
                endsAt: Wr.endsAt,
                playedOnDevice: Lr.g.getItem(nr.xb) > 0
              }))) return void(Ar.current = !1);
            const Zr = gr(or, mr, Wr.endsAt);
            Tr(rr).then((async rr => {
              const Wr = Ur.current;
              rr && null !== Wr && Dr.current === or && (!Nr.current || Zr || function(rr, Wr) {
                return Lr.g.getItem(Yr + rr) === Wr
              }(xr, or.shownCount) ? Vr ? Pr(Wr, or, xr) && (Ar.current = !1) : await jr(Wr, or, pr.current, xr) && (Ar.current = !1) : function(rr, Wr) {
                Lr.g.setItem(Yr + rr, Wr)
              }(xr, or.shownCount))
            }))
          }), Jr);
        return () => {
          clearTimeout(Wr)
        }
      }), [Kr, Or, xr])
    }

    function oW() {
      const {
        userContext: rr
      } = (0, Ar.d)(), Wr = (0, Br.usePurchasesAllowed)(), [or, Vr] = (0, mr.useState)(Or.j);
      (0, mr.useEffect)((() => (Vr((0, Or.j)()), (0, Or.n)(Vr))), []);
      const Zr = (0, wr.e)(rr);
      ! function(rr, Wr, or) {
        const [Vr, Zr] = (0, mr.useState)(0);
        (0, mr.useEffect)((() => {
          if (!Wr || null === rr) return;
          if (null !== or) return void(0, wr.C)(rr, (0, Or.d)());
          if (null !== (0, wr.j)(rr)) return;
          let mr, Vr = !1;
          return (0, Ur.getBillingClient)().getOfferings(xr).then((Wr => {
            let {
              offering: or
            } = Wr;
            (0, wr.C)(rr, null === or ? [] : or.packages.filter(Nr.isPricedPackage))
          }), (rr => {
            console.error("New player deal: loading its prices failed", rr), Vr || (mr = setTimeout((() => {
              Zr((rr => rr + 1))
            }), qr))
          })), () => {
            Vr = !0, clearTimeout(mr)
          }
        }), [rr, Wr, or, Vr])
      }(Zr, null !== (0, wr.l)(rr) && (Wr || null !== or), or);
      const dr = (0, wr.M)();
      return WW(dr, (0, wr.l)(rr), rr, Zr, or),
        function() {
          const {
            userContext: rr
          } = (0, Ar.d)(), {
            gameState: Wr
          } = (0, Er.s)(["gameState"]);
          (0, mr.useEffect)((() => {
            if ("landingPage" !== Wr || !rr.isLoggedIn()) return;
            const or = (0, wr.g)(rr),
              mr = (0, Cr.A)((rr => or.includes(rr.item)));
            null !== mr && ((0, Sr.reportAnalyticsClick)({
              id: "store.login_resume",
              value: mr.item
            }), (0, Cr.n)({
              mode: "self",
              source: "loginResume",
              highlight: mr.item
            }))
          }), [rr, Wr])
        }(),
        function(rr, Wr, or) {
          const xr = (0, mr.useRef)(null);
          (0, mr.useEffect)((() => {
            if (null === or || null === rr || null === Wr || xr.current === or) return;
            xr.current = or;
            const mr = rr.packs[0].pack;
            switch (or.show) {
              case "popup":
                (0, wr.v)(Wr), Mr(rr);
                break;
              case "store":
                (0, Cr.n)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, Cr.n)({
                  mode: "self",
                  source: "loginResume",
                  highlight: mr.packageId
                });
                break;
              case "bought":
                (0, Cr.n)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, wr.s)(Wr), (0, tr.c)(mr.gems);
                break;
              case "gift":
                (0, Cr.n)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, fr.f)()
            }
          }), [or, rr, Wr])
        }(dr, Zr, or), null
    }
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
  37502: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);