export const id = 10;
export const ids = [10];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  39595: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Es,
      f: () => ts,
      h: () => Qs
    });
    const Ps = !0;
    var as = qs(964),
      Ys = qs(2750),
      bs = qs(1662),
      gs = (qs(2402), qs(2375), qs(1617)),
      vs = qs(1777),
      Fs = qs(3391),
      zs = qs(3819);
    const Xs = "postMatchShownChanged";
    let ds, os = !1,
      Bs = 0,
      Os = 0;
    const is = 3e4;

    function Ds(ss) {
      const Ms = ++Bs;
      return (0, gs.e)("post_match_screen_v1", {
        maxAgeMs: ss
      }).catch((ss => (console.warn("Couldn't read the post-match screen's live flag", ss), null))).then((ss => {
        if (null !== ss && Ms > Os) {
          Os = Ms;
          const qs = ds !== ss;
          ds = ss, qs && bs.c.ez(Xs, !ss, !0)
        }
      }))
    }

    function ts() {
      Ps && Ds(null === Gs ? is : 0)
    }
    let Gs = null;

    function Zs(ss) {
      var Ms;
      return (null === (Ms = Gs) || void 0 === Ms ? void 0 : Ms.matchKey) !== ss && (Gs = {
        matchKey: ss,
        off: ds,
        noted: !1
      }), Gs
    }

    function Us(ss) {
      if (os) return !0;
      if (!Ps || "results" !== as.e.post_match_screen_v1) return !1;
      const Ms = null === ss ? ds : Zs(ss).off;
      return void 0 === Ms ? void 0 : !Ms
    }

    function Qs() {
      var ss, Ms;
      const qs = null !== (ss = null === (Ms = (0, zs.i)("postMatchReport")) || void 0 === Ms ? void 0 : Ms.matchKey) && void 0 !== ss ? ss : null,
        Ps = (0, Fs.b)();
      return (0, vs.f)(Xs, Ps), Us(qs)
    }

    function Ws(ss) {
      ss.off || ((0, as.p)("post_match_screen_v1"), (0, Ys.f)("post_match_screen_v1", "post_match.reached"))
    }

    function Es(ss) {
      if (!Ps) return;
      const Ms = Zs(ss);
      Ms.noted || (Ms.noted = !0, void 0 === Ms.off ? Ds(is).then((() => {
        var qs;
        Gs === Ms && (Ms.off = null !== (qs = ds) && void 0 !== qs && qs, Ws(Ms), bs.c.ez(Xs, !0 === Us(ss), !0))
      })).catch((ss => {
        console.warn("Couldn't apply the post-match screen's live flag", ss)
      })) : Ws(Ms))
    }
  },
  6597: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1796),
      gs = qs(5353),
      vs = qs(830),
      Fs = qs(4367),
      zs = qs(5374),
      Xs = qs(1552);

    function ds(ss) {
      let {
        game: Ms
      } = ss;
      const qs = (0, vs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ps = (0, Fs.e)(Ms, qs),
        ds = (0, gs.g)(Ps),
        os = void 0 !== ds.blurhash;
      return (0, Xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ds.isLoading && !os && (0, Xs.jsx)(bs.c, {
          loaderType: "Secondary"
        }), !ds.failed && (null !== ds.src || os) && (0, Xs.jsx)("div", {
          className: as()("SchematicImage", zs.l, {
            SchematicImageFadeIn: ds.fadeIn && !os
          }),
          style: (0, zs.i)(ds),
          children: (0, Xs.jsx)(zs.e, {
            image: ds
          })
        }), ds.failed && (0, Xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Xs.jsx)(Ys.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6604: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1552);

    function gs(ss) {
      let {
        columns: Ms,
        rows: qs,
        getRowKey: as,
        renderRow: gs,
        className: vs
      } = ss;
      return (0, bs.jsxs)("table", {
        className: Ys()("Table", vs),
        children: [(0, bs.jsx)("thead", {
          children: (0, bs.jsx)("tr", {
            children: Ms.map((ss => (0, bs.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, bs.jsx)("tbody", {
          children: qs.map(((ss, Ms) => (0, bs.jsx)(Ps.Fragment, {
            children: gs(ss, Ms)
          }, as(ss))))
        })]
      })
    }
  },
  39677: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(2431),
      as = qs(1777);

    function Ys(ss) {
      (0, Ps.c)("shotDamageToShow", ss), (0, as.f)("yourAttackHit", ss), (0, as.f)("localGunHitmarker", ss), (0, as.f)("damagedByOtherPlayer", ss)
    }
  },
  39622: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => as,
      l: () => Ys
    });
    var Ps = qs(60);

    function as(ss) {
      return gs(ss, vs)
    }

    function Ys(ss) {
      return gs(ss, Fs)
    }

    function bs(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function gs(ss, Ms) {
      const [, qs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (0 === ss) return;
        const Ps = window.setInterval((() => {
          const Ps = Ms(ss);
          qs((Ms => (null === Ms || void 0 === Ms ? void 0 : Ms.endsAt) === ss && Ms.value === Ps ? Ms : {
            endsAt: ss,
            value: Ps
          }))
        }), 250);
        return () => {
          window.clearInterval(Ps)
        }
      }), [ss, Ms]), Ms(ss)
    }

    function vs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Fs(ss) {
      return Math.max(0, Math.ceil(vs(ss)))
    }
  },
  39598: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs
    });
    var Ps = qs(105),
      as = qs(25),
      Ys = qs(2431),
      bs = qs(1644),
      gs = qs(1855);

    function vs() {
      const ss = (0, gs.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Ms,
          review: qs
        } = (0, Ys.h)("connectedGame");
      return () => {
        qs ? (0, gs.navigateToHomePage)() : (0, bs.cb)((() => {
          (0, as.l)("inGameReplay"), ss((0, Ps.e)(Ms))
        }), "video_start")
      }
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  39512: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs,
      f: () => Ys,
      g: () => ds,
      h: () => gs,
      k: () => vs,
      n: () => os,
      p: () => Fs
    });
    var Ps = qs(28),
      as = qs(1654);
    const Ys = "clientGameKillfeedChanged";
    let bs = null;

    function gs() {
      return (0, as.h)() ? null : bs
    }

    function vs() {
      Ps.l.ez(Ys)
    }

    function Fs(ss) {
      return bs = ss, vs(), () => {
        bs === ss && (bs = null, vs())
      }
    }
    const zs = "clientGameHeldItemLabelChanged";
    let Xs = null;

    function ds() {
      return (0, as.h)() ? null : Xs
    }

    function os(ss) {
      return Xs = ss, Ps.l.ez(zs), () => {
        Xs === ss && (Xs = null, Ps.l.ez(zs))
      }
    }
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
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

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  },
  39919: (ss, Ms, qs) => {
    function Ps(ss) {
      return ss.includes("Leaf Bed")
    }

    function as(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ps(ss)
    }

    function Ys(ss) {
      return ss.includes(" Strongbed")
    }

    function bs(ss) {
      return Ps(ss) || as(ss) || Ys(ss)
    }
    qs.d(Ms, {
      c: () => bs,
      e: () => Ps,
      g: () => Ys,
      k: () => as
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);