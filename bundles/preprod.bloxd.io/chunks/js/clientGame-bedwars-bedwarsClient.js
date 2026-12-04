export const id = 10;
export const ids = [10];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  39815: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ss,
      g: () => Os,
      j: () => es
    });
    const fs = !0;
    var Bs = xs(910),
      Gs = xs(2771),
      Ys = xs(1630),
      Xs = (xs(2396), xs(2367), xs(1580)),
      rs = xs(1765),
      Es = xs(3426),
      qs = xs(3847);
    const Ns = "postMatchShownChanged";
    let Ks, ws = !1,
      Ls = 0,
      Vs = 0;
    const Fs = 3e4;

    function is(ss) {
      const ds = ++Ls;
      return (0, Xs.c)("post_match_screen_v1", {
        maxAgeMs: ss
      }).catch((ss => (console.warn("Couldn't read the post-match screen's live flag", ss), null))).then((ss => {
        if (null !== ss && ds > Vs) {
          Vs = ds;
          const xs = Ks !== ss;
          Ks = ss, xs && Ys.e.EE(Ns, !ss, !0)
        }
      }))
    }

    function Os() {
      fs && is(null === ps ? Fs : 0)
    }
    let ps = null;

    function us(ss) {
      var ds;
      return (null === (ds = ps) || void 0 === ds ? void 0 : ds.matchKey) !== ss && (ps = {
        matchKey: ss,
        off: Ks,
        noted: !1
      }), ps
    }

    function gs(ss) {
      if (ws) return !0;
      if (!fs || "results" !== Bs.d.post_match_screen_v1) return !1;
      const ds = null === ss ? Ks : us(ss).off;
      return void 0 === ds ? void 0 : !ds
    }

    function es() {
      var ss, ds;
      const xs = null !== (ss = null === (ds = (0, qs.g)("postMatchReport")) || void 0 === ds ? void 0 : ds.matchKey) && void 0 !== ss ? ss : null,
        fs = (0, Es.b)();
      return (0, rs.e)(Ns, fs), gs(xs)
    }

    function Rs(ss) {
      ss.off || ((0, Bs.l)("post_match_screen_v1"), (0, Gs.i)("post_match_screen_v1", "post_match.reached"))
    }

    function Ss(ss) {
      if (!fs) return;
      const ds = us(ss);
      ds.noted || (ds.noted = !0, void 0 === ds.off ? is(Fs).then((() => {
        var xs;
        ps === ds && (ds.off = null !== (xs = Ks) && void 0 !== xs && xs, Rs(ds), Ys.e.EE(Ns, !0 === gs(ss), !0))
      })).catch((ss => {
        console.warn("Couldn't apply the post-match screen's live flag", ss)
      })) : Rs(ds))
    }
  },
  6705: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1787),
      Xs = xs(5402),
      rs = xs(803),
      Es = xs(4400),
      qs = xs(5422),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        game: ds
      } = ss;
      const xs = (0, rs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fs = (0, Es.e)(ds, xs),
        Ks = (0, Xs.d)(fs),
        ws = void 0 !== Ks.blurhash;
      return (0, Ns.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ks.isLoading && !ws && (0, Ns.jsx)(Ys.d, {
          loaderType: "Secondary"
        }), !Ks.failed && (null !== Ks.src || ws) && (0, Ns.jsx)("div", {
          className: Bs()("SchematicImage", qs.m, {
            SchematicImageFadeIn: Ks.fadeIn && !ws
          }),
          style: (0, qs.i)(Ks),
          children: (0, Ns.jsx)(qs.e, {
            image: Ks
          })
        }), Ks.failed && (0, Ns.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ns.jsx)(Gs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6708: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        columns: ds,
        rows: xs,
        getRowKey: Bs,
        renderRow: Xs,
        className: rs
      } = ss;
      return (0, Ys.jsxs)("table", {
        className: Gs()("Table", rs),
        children: [(0, Ys.jsx)("thead", {
          children: (0, Ys.jsx)("tr", {
            children: ds.map((ss => (0, Ys.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ys.jsx)("tbody", {
          children: xs.map(((ss, ds) => (0, Ys.jsx)(fs.Fragment, {
            children: Xs(ss, ds)
          }, Bs(ss))))
        })]
      })
    }
  },
  39876: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(2421),
      Bs = xs(1765);

    function Gs(ss) {
      (0, fs.d)("shotDamageToShow", ss), (0, Bs.e)("yourAttackHit", ss), (0, Bs.e)("localGunHitmarker", ss), (0, Bs.e)("damagedByOtherPlayer", ss)
    }
  },
  39838: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Bs,
      f: () => Gs
    });
    var fs = xs(66);

    function Bs(ss) {
      return Xs(ss, rs)
    }

    function Gs(ss) {
      return Xs(ss, Es)
    }

    function Ys(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Xs(ss, ds) {
      const [, xs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (0 === ss) return;
        const fs = window.setInterval((() => {
          const fs = ds(ss);
          xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
            endsAt: ss,
            value: fs
          }))
        }), 250);
        return () => {
          window.clearInterval(fs)
        }
      }), [ss, ds]), ds(ss)
    }

    function rs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Es(ss) {
      return Math.max(0, Math.ceil(rs(ss)))
    }
  },
  39821: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs
    });
    var fs = xs(133),
      Bs = xs(16),
      Gs = xs(2421),
      Ys = xs(1607),
      Xs = xs(1852);

    function rs() {
      const ss = (0, Xs.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: ds,
          review: xs
        } = (0, Gs.j)("connectedGame");
      return () => {
        xs ? (0, Xs.navigateToHomePage)() : (0, Ys.ib)((() => {
          (0, Bs.l)("inGameReplay"), ss((0, fs.c)(ds))
        }), "video_start")
      }
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  39711: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      d: () => Gs,
      e: () => Ks,
      f: () => Xs,
      g: () => rs,
      i: () => ws,
      k: () => Es
    });
    var fs = xs(19),
      Bs = xs(1621);
    const Gs = "clientGameKillfeedChanged";
    let Ys = null;

    function Xs() {
      return (0, Bs.e)() ? null : Ys
    }

    function rs() {
      fs.k.EE(Gs)
    }

    function Es(ss) {
      return Ys = ss, rs(), () => {
        Ys === ss && (Ys = null, rs())
      }
    }
    const qs = "clientGameHeldItemLabelChanged";
    let Ns = null;

    function Ks() {
      return (0, Bs.e)() ? null : Ns
    }

    function ws(ss) {
      return Ns = ss, fs.k.EE(qs), () => {
        Ns === ss && (Ns = null, fs.k.EE(qs))
      }
    }
  },
  40110: (ss, ds, xs) => {
    function fs(ss) {
      return ss.includes("Leaf Bed")
    }

    function Bs(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !fs(ss)
    }

    function Gs(ss) {
      return ss.includes(" Strongbed")
    }

    function Ys(ss) {
      return fs(ss) || Bs(ss) || Gs(ss)
    }
    xs.d(ds, {
      c: () => Ys,
      e: () => fs,
      h: () => Gs,
      k: () => Bs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);