export const id = 10;
export const ids = [10];
export const modules = {
  39694: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ws,
      g: () => qs,
      k: () => As,
      o: () => Ds,
      s: () => Xs,
      u: () => Ms
    });
    var ks = ts(36505),
      os = ts(3865),
      Es = ts(3873),
      Ps = ts(10901),
      Os = ts(1762),
      zs = ts(39702),
      hs = ts(49),
      ps = ts(66),
      xs = ts(1516);

    function Ds() {
      var ss;
      return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
        children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function qs(ss) {
      var Cs;
      let {
        show: ts
      } = ss;
      (0, Os.g)(os.i, (0, os.E)());
      const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
      return (0, hs.useEffect)((() => {
        var ss;
        ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
      }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
        showing: ts,
        globallyUniqueKey: "clientGameMenu",
        children: null === zs || void 0 === zs ? void 0 : zs.content
      })
    }
    const fs = new Map;

    function Hs(ss) {
      let Cs = fs.get(ss);
      return Cs || (Cs = new zs.c, fs.set(ss, Cs)), Cs
    }

    function Ts(ss) {
      let {
        placement: Cs = "bottom"
      } = ss;
      const ts = (0, hs.useRef)(null);
      return (0, hs.useLayoutEffect)((() => Hs(Cs).claim(ts.current)), [Cs]), (0, xs.jsx)("div", {
        ref: ts,
        id: `clientGameHud-${Cs}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, zs.d)(Hs(ss))
    }

    function ws(ss) {
      let {
        children: Cs,
        placement: ts = "bottom"
      } = ss;
      const ks = Ms(ts);
      return ks ? (0, ps.createPortal)(Cs, ks) : null
    }
    const Xs = new zs.c;

    function As() {
      const ss = (0, zs.d)(Xs);
      return (0, xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, xs.jsx)(Ts, {
          placement: "topCentre"
        })
      })
    }
  },
  39708: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => vs,
      f: () => ws,
      i: () => us
    });
    const ks = !0;
    var os = ts(881),
      Es = ts(2772),
      Ps = ts(1629),
      Os = (ts(2380), ts(2347), ts(1580)),
      zs = ts(1762),
      hs = ts(3423),
      ps = ts(3846);
    const xs = "postMatchShownChanged";
    let Ds, qs = !1,
      fs = 0,
      Hs = 0;
    const Ts = 3e4;

    function Ms(ss) {
      const Cs = ++fs;
      return (0, Os.h)("post_match_screen_v1", {
        maxAgeMs: ss
      }).catch((ss => (console.warn("Couldn't read the post-match screen's live flag", ss), null))).then((ss => {
        if (null !== ss && Cs > Hs) {
          Hs = Cs;
          const ts = Ds !== ss;
          Ds = ss, ts && Ps.c.vx(xs, !ss, !0)
        }
      }))
    }

    function ws() {
      ks && Ms(null === Xs ? Ts : 0)
    }
    let Xs = null;

    function As(ss) {
      var Cs;
      return (null === (Cs = Xs) || void 0 === Cs ? void 0 : Cs.matchKey) !== ss && (Xs = {
        matchKey: ss,
        off: Ds,
        noted: !1
      }), Xs
    }

    function Ss(ss) {
      if (qs) return !0;
      if (!ks || "results" !== os.b.post_match_screen_v1) return !1;
      const Cs = null === ss ? Ds : As(ss).off;
      return void 0 === Cs ? void 0 : !Cs
    }

    function us() {
      var ss, Cs;
      const ts = null !== (ss = null === (Cs = (0, ps.i)("postMatchReport")) || void 0 === Cs ? void 0 : Cs.matchKey) && void 0 !== ss ? ss : null,
        ks = (0, hs.e)();
      return (0, zs.e)(xs, ks), Ss(ts)
    }

    function ns(ss) {
      ss.off || ((0, os.n)("post_match_screen_v1"), (0, Es.g)("post_match_screen_v1", "post_match.reached"))
    }

    function vs(ss) {
      if (!ks) return;
      const Cs = As(ss);
      Cs.noted || (Cs.noted = !0, void 0 === Cs.off ? Ms(Ts).then((() => {
        var ts;
        Xs === Cs && (Cs.off = null !== (ts = Ds) && void 0 !== ts && ts, ns(Cs), Ps.c.vx(xs, !0 === Ss(ss), !0))
      })).catch((ss => {
        console.warn("Couldn't apply the post-match screen's live flag", ss)
      })) : ns(Cs))
    }
  },
  6763: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1778),
      Os = ts(5448),
      zs = ts(763),
      hs = ts(4445),
      ps = ts(5469),
      xs = ts(1516);

    function Ds(ss) {
      let {
        game: Cs
      } = ss;
      const ts = (0, zs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ks = (0, hs.f)(Cs, ts),
        Ds = (0, Os.f)(ks),
        qs = void 0 !== Ds.blurhash;
      return (0, xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ds.isLoading && !qs && (0, xs.jsx)(Ps.b, {
          loaderType: "Secondary"
        }), !Ds.failed && (null !== Ds.src || qs) && (0, xs.jsx)("div", {
          className: os()("SchematicImage", ps.l, {
            SchematicImageFadeIn: Ds.fadeIn && !qs
          }),
          style: (0, ps.i)(Ds),
          children: (0, xs.jsx)(ps.e, {
            image: Ds
          })
        }), Ds.failed && (0, xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xs.jsx)(Es.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6768: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1516);

    function Os(ss) {
      let {
        columns: Cs,
        rows: ts,
        getRowKey: os,
        renderRow: Os,
        className: zs
      } = ss;
      return (0, Ps.jsxs)("table", {
        className: Es()("Table", zs),
        children: [(0, Ps.jsx)("thead", {
          children: (0, Ps.jsx)("tr", {
            children: Cs.map((ss => (0, Ps.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ps.jsx)("tbody", {
          children: ts.map(((ss, Cs) => (0, Ps.jsx)(ks.Fragment, {
            children: Os(ss, Cs)
          }, os(ss))))
        })]
      })
    }
  },
  39789: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(2418),
      os = ts(1762);

    function Es(ss) {
      (0, ks.c)("shotDamageToShow", ss), (0, os.e)("yourAttackHit", ss), (0, os.e)("localGunHitmarker", ss), (0, os.e)("damagedByOtherPlayer", ss)
    }
  },
  39738: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      i: () => os,
      l: () => Es
    });
    var ks = ts(49);

    function os(ss) {
      return Os(ss, zs)
    }

    function Es(ss) {
      return Os(ss, hs)
    }

    function Ps(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Os(ss, Cs) {
      const [, ts] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        if (0 === ss) return;
        const ks = window.setInterval((() => {
          const ks = Cs(ss);
          ts((Cs => (null === Cs || void 0 === Cs ? void 0 : Cs.endsAt) === ss && Cs.value === ks ? Cs : {
            endsAt: ss,
            value: ks
          }))
        }), 250);
        return () => {
          window.clearInterval(ks)
        }
      }), [ss, Cs]), Cs(ss)
    }

    function zs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function hs(ss) {
      return Math.max(0, Math.ceil(zs(ss)))
    }
  },
  39710: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(103),
      os = ts(12),
      Es = ts(2418),
      Ps = ts(1610),
      Os = ts(1839);

    function zs() {
      const ss = (0, Os.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Cs,
          review: ts
        } = (0, Es.g)("connectedGame");
      return () => {
        ts ? (0, Os.navigateToHomePage)() : (0, Ps.$)((() => {
          (0, os.g)("inGameReplay"), ss((0, ks.b)(Cs))
        }), "video_start")
      }
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  39613: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      i: () => Es,
      k: () => Ds,
      m: () => Os,
      o: () => zs,
      s: () => qs,
      v: () => hs
    });
    var ks = ts(14),
      os = ts(1619);
    const Es = "clientGameKillfeedChanged";
    let Ps = null;

    function Os() {
      return (0, os.d)() ? null : Ps
    }

    function zs() {
      ks.j.vx(Es)
    }

    function hs(ss) {
      return Ps = ss, zs(), () => {
        Ps === ss && (Ps = null, zs())
      }
    }
    const ps = "clientGameHeldItemLabelChanged";
    let xs = null;

    function Ds() {
      return (0, os.d)() ? null : xs
    }

    function qs(ss) {
      return xs = ss, ks.j.vx(ps), () => {
        xs === ss && (xs = null, ks.j.vx(ps))
      }
    }
  },
  39702: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => Es
    });
    var ks = ts(49);
    class os {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function Es(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }
  },
  40022: (ss, Cs, ts) => {
    function ks(ss) {
      return ss.includes("Leaf Bed")
    }

    function os(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !ks(ss)
    }

    function Es(ss) {
      return ss.includes(" Strongbed")
    }

    function Ps(ss) {
      return ks(ss) || os(ss) || Es(ss)
    }
    ts.d(Cs, {
      e: () => Ps,
      i: () => ks,
      k: () => Es,
      n: () => os
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);