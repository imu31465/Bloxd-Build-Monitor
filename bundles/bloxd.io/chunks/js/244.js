export const id = 244;
export const ids = [244];
export const modules = {
  38551: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => tL
    });
    var pr = tr(72);
    const sr = "newPlayerDeal",
      Kr = 36e5,
      Cr = [4, 12, 20, 20, 30];
    const br = 12 * Kr;

    function kr(rr) {
      return rr - br
    }

    function Sr(rr, Lr, tr) {
      const pr = kr(tr);
      return Lr >= pr && Lr < tr && (null === rr.lastShownAt || rr.lastShownAt < pr)
    }

    function Rr(rr, Lr) {
      const {
        arrival: tr,
        now: pr,
        endsAt: sr,
        playedOnDevice: br
      } = Lr;
      return !(pr >= sr || !br) && (!(!Sr(rr, pr, sr) && 0 !== rr.shownCount && null !== rr.lastShownAt) || "open" === tr && pr - rr.lastShownAt >= (kr = rr.shownCount, Cr[Math.min(Math.max(kr, 1), Cr.length) - 1] * Kr));
      var kr
    }
    var Nr = tr(375),
      yr = tr(1703),
      qr = tr(26),
      Br = tr(3215),
      ar = tr(4467),
      er = tr(4472),
      Zr = tr(2262),
      vr = tr(1330),
      wr = tr(1244);
    var xr = tr(1583),
      jr = tr(50),
      gr = tr(713),
      cr = tr(3823),
      lr = tr(1589),
      fr = tr(3826),
      ur = tr(3232),
      Hr = tr(1239),
      Er = tr(5389),
      Yr = tr(3867),
      Fr = tr(3873),
      ir = tr(1317),
      nr = tr(1678),
      Dr = tr(4530),
      Tr = tr(36027),
      Jr = tr(3875),
      Wr = tr(36037),
      Pr = tr(1423);

    function or(rr) {
      let {
        shownView: Lr,
        close: tr,
        shownAt: sr
      } = rr;
      const {
        t: Kr
      } = (0, ir.z)(), Cr = (0, Yr.N)(), {
        purchaseUnderWay: br,
        notice: kr,
        needsLogin: Sr,
        buyPack: Rr
      } = (0, Wr.g)("popup", (() => {
        tr(!1)
      })), Nr = null === Cr;
      (0, pr.useEffect)((() => {
        Nr && tr(!1)
      }), [Nr, tr]);
      const yr = null !== Cr && void 0 !== Cr ? Cr : Lr;
      (0, pr.useLayoutEffect)((() => {
        sr.current = performance.now()
      }), [sr]);
      const qr = rr => {
        (0, Jr.i)(sr.current, performance.now()) || rr()
      };
      return (0, Pr.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, Pr.jsx)("div", {
          className: "NewPlayerDealPopupTitle",
          children: Kr("newPlayerDeal:title")
        }), (0, Pr.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: Kr("newPlayerDeal:samePrice")
        }), (0, Pr.jsx)(Tr.b, {
          className: "NewPlayerDealClockBig",
          endsAt: yr.endsAt
        }), (0, Pr.jsx)(Tr.c, {
          view: yr,
          needsLogin: Sr,
          busy: br,
          highlight: null,
          onBuy: rr => {
            qr((() => {
              Rr(yr, rr)
            }))
          }
        }), (0, Pr.jsx)(Dr.e, {
          notice: kr,
          className: "SmallTextBold NewPlayerDealNotice"
        }), (0, Pr.jsx)(nr.F, {
          className: "NewPlayerDealNoThanks",
          onClick: () => {
            qr((() => {
              tr(!0)
            }))
          },
          children: Kr("newPlayerDeal:noThanks")
        })]
      })
    }

    function Or(rr) {
      let {
        arm: Lr,
        children: tr
      } = rr;
      return (0, pr.useEffect)((() => {
        (0, Yr.G)(!0)
      }), []), (0, Yr.Q)(Lr, "popup"), tr
    }

    function Ar(rr) {
      let Lr = null;
      const tr = {
        current: 1 / 0
      };
      let pr = () => {};
      xr.NotificationProvider.showCustomPopup({
        body: sr => (pr = sr, (0, Pr.jsx)(Or, {
          arm: rr.arm,
          children: (0, Pr.jsx)(or, {
            shownView: rr,
            close: rr => {
              Lr ??= rr, sr()
            },
            shownAt: tr
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, Jr.i)(tr.current, performance.now()) || pr()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((tr => {
        (0, Yr.G)(!1), !1 !== Lr && "notificationTornDown" !== tr && (0, Yr.E)("new_player_deal.close", (0, Jr.d)(rr.arm, "popup"))
      }))
    }
    const dr = 2500,
      Ir = 6e4;
    const Xr = 500,
      Mr = 6e4;

    function hr(rr) {
      const Lr = Date.now() + Mr;
      return new Promise((tr => {
        const pr = () => {
          rr() ? (0, fr.d)() || xr.NotificationProvider.hasPopup() || (0, lr.g)() || (0, Yr.r)() || null !== qr.d.get("openEverythingMenuName") ? Date.now() > Lr ? tr(!1) : setTimeout(pr, Xr) : tr(!0) : tr(!1)
        };
        pr()
      }))
    }
    const mr = "newPlayerDealPointerDeferred_";
    let Gr = !1,
      Qr = null;

    function Vr(rr, Lr) {
      var tr;
      return (null === (tr = Qr) || void 0 === tr ? void 0 : tr.accountId) === Lr && Qr.shownCount === rr.shownCount
    }

    function zr(rr, Lr, tr) {
      return !!Vr(Lr, tr) && (Qr = null, (0, Yr.z)(tr), Ar(rr), !0)
    }
    async function Ur(rr, Lr, tr, pr) {
      if (Gr) return !1;
      let sr;
      Gr = !0;
      try {
        sr = await async function(rr) {
          const {
            newPlayerDeal: Lr,
            counted: tr
          } = await (0, wr.postJsonWithMetricsCookiesAndJsonResponse)(`${vr.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: rr
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: Lr,
            counted: !0 === tr
          }
        }(Lr.shownCount)
      } catch (Kr) {
        return console.error("New player deal: counting a showing of its popup failed", Kr), !1
      } finally {
        Gr = !1
      }
      return (0, Yr.J)(tr, sr.newPlayerDeal), sr.counted && null !== sr.newPlayerDeal && (Qr = {
        accountId: pr,
        shownCount: sr.newPlayerDeal.shownCount
      }, "landingPage" === qr.d.get("gameState") && zr(rr, sr.newPlayerDeal, pr)), !0
    }
    let rL = null;

    function LL(rr, Lr, tr, sr, Kr) {
      var Cr;
      const {
        gameState: br
      } = (0, qr.q)(["gameState"]), yr = "landingPage" === br, {
        pointing: Br
      } = (0, cr.h)(), ar = (0, pr.useRef)(Br);
      ar.current = Br;
      const er = (0, pr.useRef)(rr);
      er.current = rr;
      const vr = (0, pr.useRef)(Lr);
      vr.current = Lr;
      const wr = (0, pr.useRef)(tr);
      wr.current = tr;
      const [xr, lr] = (0, pr.useState)(null), fr = (0, pr.useRef)(0), ur = (0, pr.useRef)(0), Hr = (0, pr.useRef)(!1), Er = (0, pr.useCallback)((rr => {
        "open" === function(rr) {
          const Lr = rr ? (0, gr.getVisitSessionId)() : (0, gr.peekVisitSessionId)(),
            tr = null !== Lr && Lr === rL ? "return" : "open";
          return rL = Lr, tr
        }(rr) && (Hr.current = !0), fr.current++, lr({
          seq: fr.current,
          kind: Hr.current ? "open" : "return"
        })
      }), []);
      (0, pr.useEffect)((() => {
        if (!yr) return void lr(null);
        Er(!0);
        const rr = () => {
          "visible" === document.visibilityState && Er(!0)
        };
        return document.addEventListener("visibilitychange", rr), () => {
          document.removeEventListener("visibilitychange", rr)
        }
      }), [yr, Er]);
      const Yr = null !== (Cr = null === rr || void 0 === rr ? void 0 : rr.endsAt) && void 0 !== Cr ? Cr : null;
      (0, pr.useEffect)((() => {
        if (!yr || null === Yr) return;
        const rr = kr(Yr) - Date.now();
        if (rr <= 0 || rr > Zr.e) return;
        const Lr = setTimeout((() => {
          Er(!1)
        }), rr);
        return () => {
          clearTimeout(Lr)
        }
      }), [yr, Yr, Er]);
      const Fr = null !== rr && null !== sr && null === Kr;
      (0, pr.useEffect)((() => {
        if (null === xr || !Fr || ur.current >= xr.seq) return;
        const rr = () => fr.current === xr.seq && "landingPage" === qr.d.get("gameState"),
          Lr = setTimeout((() => {
            const Lr = er.current,
              tr = vr.current;
            if (null === Lr || null === tr || !rr()) return;
            ur.current = xr.seq;
            const pr = Date.now(),
              Kr = Vr(tr, sr);
            if (!(Kr || Rr(tr, {
                arrival: xr.kind,
                now: pr,
                endsAt: Lr.endsAt,
                playedOnDevice: jr.h.getItem(Nr.Fb) > 0
              }))) return void(Hr.current = !1);
            const Cr = Sr(tr, pr, Lr.endsAt);
            hr(rr).then((async rr => {
              const Lr = er.current;
              rr && null !== Lr && vr.current === tr && (!ar.current || Cr || function(rr, Lr) {
                return jr.h.getItem(mr + rr) === Lr
              }(sr, tr.shownCount) ? Kr ? zr(Lr, tr, sr) && (Hr.current = !1) : await Ur(Lr, tr, wr.current, sr) && (Hr.current = !1) : function(rr, Lr) {
                jr.h.setItem(mr + rr, Lr)
              }(sr, tr.shownCount))
            }))
          }), dr);
        return () => {
          clearTimeout(Lr)
        }
      }), [xr, Fr, sr])
    }

    function tL() {
      const {
        userContext: rr
      } = (0, Hr.b)(), Lr = (0, Br.usePurchasesAllowed)(), [tr, Kr] = (0, pr.useState)(Fr.l);
      (0, pr.useEffect)((() => (Kr((0, Fr.l)()), (0, Fr.n)(Kr))), []);
      const Cr = (0, Yr.d)(rr);
      ! function(rr, Lr, tr) {
        const [Kr, Cr] = (0, pr.useState)(0);
        (0, pr.useEffect)((() => {
          if (!Lr || null === rr) return;
          if (null !== tr) return void(0, Yr.F)(rr, (0, Fr.g)());
          if (null !== (0, Yr.i)(rr)) return;
          let pr, Kr = !1;
          return (0, er.getBillingClient)().getOfferings(sr).then((Lr => {
            let {
              offering: tr
            } = Lr;
            (0, Yr.F)(rr, null === tr ? [] : tr.packages.filter(ar.isPricedPackage))
          }), (rr => {
            console.error("New player deal: loading its prices failed", rr), Kr || (pr = setTimeout((() => {
              Cr((rr => rr + 1))
            }), Ir))
          })), () => {
            Kr = !0, clearTimeout(pr)
          }
        }), [rr, Lr, tr, Kr])
      }(Cr, null !== (0, Yr.l)(rr) && (Lr || null !== tr), tr);
      const br = (0, Yr.N)();
      return LL(br, (0, Yr.l)(rr), rr, Cr, tr),
        function() {
          const {
            userContext: rr
          } = (0, Hr.b)(), {
            gameState: Lr
          } = (0, qr.q)(["gameState"]);
          (0, pr.useEffect)((() => {
            if ("landingPage" !== Lr || !rr.isLoggedIn() && !(0, Br.guestsMayBuy)()) return;
            const tr = (0, Yr.h)(rr),
              pr = (0, ur.B)((rr => tr.includes(rr.item)));
            null !== pr && ((0, yr.reportAnalyticsClick)({
              id: "store.login_resume",
              value: pr.item
            }), (0, ur.o)({
              mode: "self",
              source: "loginResume",
              highlight: pr.item
            }))
          }), [rr, Lr])
        }(),
        function(rr, Lr, tr) {
          const sr = (0, pr.useRef)(null);
          (0, pr.useEffect)((() => {
            if (null === tr || null === rr || null === Lr || sr.current === tr) return;
            sr.current = tr;
            const pr = rr.packs[0].pack;
            switch (tr.show) {
              case "popup":
                (0, Yr.z)(Lr), Ar(rr);
                break;
              case "store":
                (0, ur.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, ur.o)({
                  mode: "self",
                  source: "loginResume",
                  highlight: pr.packageId
                });
                break;
              case "bought":
                (0, ur.o)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, Yr.v)(Lr), (0, Wr.d)(pr.gems);
                break;
              case "gift":
                (0, ur.o)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, Er.g)()
            }
          }), [tr, rr, Lr])
        }(br, Cr, tr), null
    }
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
  36035: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);