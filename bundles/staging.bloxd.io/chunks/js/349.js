export const id = 349;
export const ids = [349];
export const modules = {
  45341: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      AchievementsMenuBody: () => Fs,
      AchievementsTabLabel: () => Cs,
      AchievementsTabShown: () => Ds,
      default: () => gs
    });
    Gs(40087);
    var us = Gs(67),
      ns = Gs(405),
      cs = Gs(22),
      Es = Gs(1389),
      Ks = Gs(1781),
      bs = Gs(45350),
      os = Gs(45385),
      Zs = Gs(45389),
      Us = Gs(45410),
      Ps = Gs(45470),
      xs = Gs(45424),
      qs = Gs(45479),
      ks = Gs(40127),
      Qs = Gs(45488),
      Ms = Gs(1481);
    const ls = 9;

    function Cs() {
      var ss, ws;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, Es.B)(), {
        claimable: ns
      } = (0, os.g)(), Ks = (0, os.j)(), {
        openEverythingMenuName: bs
      } = (0, cs.t)(["openEverythingMenuName"]), Zs = (0, ks.g)(Ks || null === bs ? null : qs.g), Us = (0, qs.i)("loaded" === Zs.status ? Zs.response : null, null), Ps = Ks ? ns.length : null !== (ss = null === (ws = Us.snapshot) || void 0 === ws ? void 0 : ws.claimable.length) && void 0 !== ss ? ss : 0, xs = us.code;
      return (0, Ms.jsxs)(Ms.Fragment, {
        children: [Gs("achievements:tab"), Ps > 0 && (0, Ms.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": Gs("achievements:toClaim", {
            count: Ps.toLocaleString(xs)
          }),
          children: Ps > ls ? `${ls.toLocaleString(xs)}+` : Ps.toLocaleString(xs)
        })]
      })
    }
    const ms = {
      claim: async ss => {
        if (!bs.achievementClientState.claim(ss)) throw new Error("The claim request wasn't sent");
        (0, ks.c)()
      },
      claimAll: async () => {
        if (!bs.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, ks.c)()
      }
    };

    function gs() {
      const ss = (0, os.g)(),
        ws = (0, os.j)(),
        Gs = (0, xs.d)(),
        [ns] = (0, us.useState)(Qs.g);
      (0, us.useEffect)((() => {
        (0, Ks.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Qs.c)()
      }), []);
      const cs = (0, ks.g)(ws ? null : qs.g),
        Es = (0, qs.i)("loaded" === cs.status ? cs.response : null, qs.e);
      return ws || null !== Es.snapshot ? (0, Ms.jsx)(Fs, {
        snapshot: ws ? ss : Es.snapshot,
        canChange: ws,
        saveShowcase: ws ? ys : Es.saveShowcase,
        claims: ws ? ms : Es.claims,
        friends: Gs,
        openOnKey: ns
      }) : (0, Ms.jsx)(rs, {
        failed: "loading" !== cs.status
      })
    }

    function rs(ss) {
      let {
        failed: ws
      } = ss;
      const {
        t: Gs
      } = (0, Es.B)();
      return (0, Ms.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Ms.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Ms.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: ws && (0, Ms.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Gs("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Ds(ss) {
      let {
        children: ws
      } = ss;
      const {
        hidden: Gs
      } = (0, os.g)(), {
        openEverythingMenuName: Es
      } = (0, cs.t)(["openEverythingMenuName"]), Ks = !0 === Gs && Es === ns.C;
      return (0, us.useEffect)((() => {
        Ks && cs.e.set({
          openEverythingMenuName: ns.u.SETTINGS
        })
      }), [Ks]), !0 === Gs ? null : (0, Ms.jsx)(Ms.Fragment, {
        children: ws
      })
    }
    async function ys(ss) {
      if (!bs.achievementClientState.setShowcase(ss)) throw new Error("The showcase request wasn't sent")
    }

    function Fs(ss) {
      let {
        snapshot: ws,
        canChange: Gs,
        saveShowcase: us = (Gs ? ys : null),
        claims: ns = (Gs ? ms : null),
        friends: cs,
        openOnKey: Ks = null
      } = ss;
      const {
        t: bs
      } = (0, Es.B)(), xs = {
        claims: ns,
        saveShowcase: us,
        rarities: (0, os.c)(),
        friends: cs
      };
      return (0, Ms.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Ms.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Ms.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Ms.jsx)(Ps.d, {
              level: ws.level,
              wide: !0
            }), ns && (0, Ms.jsx)(Us.d, {
              snapshot: ws,
              claims: ns,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !ws.hasRecord && (0, Ms.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: bs("achievements:noRecordYet")
            }), !Gs && 0 === ws.claimable.length && ws.unclaimed.length > 0 && (0, Ms.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: bs("achievements:readOnly")
            })]
          }), (0, Ms.jsx)(Zs.b, {
            snapshot: ws,
            context: xs,
            openOnKey: Ks
          })]
        })
      })
    }
  },
  45488: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      g: () => Es,
      h: () => cs
    });
    const us = 5e3;
    let ns = null;

    function cs(ss) {
      ns = {
        key: ss,
        atMs: performance.now()
      }
    }

    function Es() {
      return ns && performance.now() - ns.atMs < us ? ns.key : null
    }

    function Ks() {
      ns = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);