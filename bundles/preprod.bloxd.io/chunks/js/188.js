export const id = 188;
export const ids = [188];
export const modules = {
  10915: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Rk
    });
    var Xk = Ck(62),
      Sk = Ck(2092),
      Tk = Ck(2756),
      wk = Ck(1369),
      ik = Ck(1510),
      Gk = Ck(1917),
      Vk = Ck(2019),
      Yk = Ck(2079),
      dk = Ck(2007),
      uk = Ck(8035),
      Kk = Ck(1414),
      Qk = Ck(5555),
      Jk = Ck(10923),
      Pk = Ck(11057),
      xk = Ck(8030),
      ck = Ck(11060),
      Ak = Ck(6258),
      yk = Ck(11046),
      Uk = Ck(1402);

    function Rk() {
      var kk;
      const {
        t: ek
      } = (0, ik.D)(), Ck = (0, Yk.useNavigatePreserveSearch)(), Rk = (0, Sk.x)(), {
        urlId: lk = ""
      } = (0, Sk.F)(), {
        userContext: pk,
        isUserContextUpdating: nk
      } = (0, Kk.b)(), [fk, Zk] = (0, Xk.useState)({
        status: "loading"
      }), [ak, qk] = (0, Xk.useState)(0), [bk] = (0, Xk.useState)(Date.now);
      (0, Xk.useEffect)((() => {
        Tk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), wk.g.close({
          gameState: "landingPage"
        })
      }), [Rk.key]), (0, Xk.useEffect)((() => {
        if (nk) return;
        let kk = !1;
        return Zk({
          status: "loading"
        }), Qk.e.get(pk, {
          urlId: lk
        }).then((ek => {
          kk || Zk({
            status: "loaded",
            profile: ek
          })
        }), (ek => {
          console.warn("Failed to load the profile of a Match history page", ek), kk || Zk({
            status: "failed"
          })
        })), () => {
          kk = !0
        }
      }), [lk, pk, nk, ak]);
      const rk = "loaded" !== fk.status || nk ? null : fk.profile,
        Mk = null !== (kk = null === rk || void 0 === rk ? void 0 : rk.player.name) && void 0 !== kk ? kk : null,
        jk = null !== Mk && pk.getPlayerName().toLowerCase() === Mk.toLowerCase(),
        Lk = (0, Ak.f)("matchHistory"),
        zk = (0, Xk.useMemo)((() => null === Mk ? null : (0, ck.d)(pk, {
          urlId: lk
        }, jk, Lk)), [Mk, lk, pk, jk, Lk]),
        hk = (0, xk.i)(Rk.pathname),
        Dk = (0, uk.j)(hk);
      return (0, Uk.jsxs)(Pk.f, {
        title: ek("matchHistory:title"),
        owner: null === Mk || jk ? null : Mk,
        goBack: Dk,
        children: ["failed" === fk.status && (0, Uk.jsxs)(Pk.c, {
          children: [(0, Uk.jsx)(Gk.c, {
            name: "face-dizzy"
          }), (0, Uk.jsx)("div", {
            children: ek("matchHistory:loadFailed")
          }), (0, Uk.jsx)(dk.d, {
            onClick: () => {
              qk(ak + 1)
            },
            children: ek("general:tryAgain")
          })]
        }), "failed" !== fk.status && (null === Mk || null === zk) && (0, Uk.jsx)(Pk.c, {
          children: (0, Uk.jsx)(Vk.b, {})
        }), null !== Mk && null !== zk && (0, Uk.jsx)(yk.e, {
          texts: (0, Jk.b)(ek, Mk, jk),
          source: zk,
          now: bk,
          onOpen: kk => {
            null !== Mk && null !== zk && (0, Jk.f)({
              name: Mk,
              isOwnProfile: jk,
              source: zk,
              start: {
                kind: "match",
                entry: kk
              },
              goTo: Ck
            })
          }
        }, `${lk}:${String(jk)}:${String(Lk)}`)]
      })
    }
  },
  11057: (kk, ek, Ck) => {
    Ck.d(ek, {
      f: () => dk,
      c: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7963),
      wk = Ck(7969),
      ik = Ck(1510),
      Gk = Ck(2007),
      Vk = Ck(7735),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        title: ek,
        owner: Ck,
        goBack: Xk,
        children: dk
      } = kk;
      const {
        t: uk
      } = (0, ik.D)();
      return (0, Vk.c)(Xk), (0, Yk.jsxs)("div", {
        className: Sk()("MatchListPage", (0, Tk.o)()),
        children: [(0, Yk.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Yk.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${wk})`
            }
          })
        }), (0, Yk.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Yk.jsx)(Gk.b, {
            onClick: Xk,
            children: uk("general:back")
          })
        }), (0, Yk.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Yk.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [ek, null !== Ck && (0, Yk.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Ck
            })]
          }), dk]
        })]
      })
    }

    function uk(kk) {
      let {
        children: ek
      } = kk;
      return (0, Yk.jsx)("div", {
        className: "MatchListPageMessage",
        children: ek
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);