export const id = 195;
export const ids = [195];
export const modules = {
  40495: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf,
      i: () => Uf,
      j: () => uf,
      k: () => rf,
      o: () => zf,
      q: () => Jf,
      s: () => wf
    });
    var bf = If(37375),
      ef = If(3982),
      Lf = If(3984),
      nf = If(11211),
      Ef = If(1761),
      af = If(40070),
      df = If(77),
      sf = If(88),
      Df = If(1474);

    function zf() {
      var ff;
      return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
        children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
      })
    }

    function uf(ff) {
      var tf;
      let {
        show: If
      } = ff;
      (0, Ef.f)(ef.h, (0, ef.D)());
      const af = null === (tf = (0, ef.D)()) || void 0 === tf ? void 0 : tf.menu;
      return (0, df.useEffect)((() => {
        var ff;
        If || (null === af || void 0 === af || null === (ff = af.onClose) || void 0 === ff || ff.call(af), (0, Lf.o)())
      }), [If, af]), (0, df.useEffect)((() => If ? (0, nf.e)(Lf.w, Lf.h) : void 0), [If]), (0, Df.jsx)(bf.c, {
        showing: If,
        globallyUniqueKey: "clientGameMenu",
        children: null === af || void 0 === af ? void 0 : af.content
      })
    }
    const Xf = new Map;

    function of(ff) {
      let tf = Xf.get(ff);
      return tf || (tf = new af.d, Xf.set(ff, tf)), tf
    }

    function Cf(ff) {
      let {
        placement: tf = "bottom"
      } = ff;
      const If = (0, df.useRef)(null);
      return (0, df.useLayoutEffect)((() => of(tf).claim(If.current)), [tf]), (0, Df.jsx)("div", {
        ref: If,
        id: `clientGameHud-${tf}`,
        style: {
          display: "contents"
        }
      })
    }

    function wf(ff) {
      return (0, af.g)(of(ff))
    }

    function Uf(ff) {
      let {
        children: tf,
        placement: If = "bottom"
      } = ff;
      const bf = wf(If);
      return bf ? (0, sf.createPortal)(tf, bf) : null
    }
    const Jf = new af.d;

    function rf() {
      const ff = (0, af.g)(Jf);
      return (0, Df.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ff ? void 0 : {
          "--top-hud-floor": `${ff}px`
        },
        children: (0, Df.jsx)(Cf, {
          placement: "topCentre"
        })
      })
    }
  },
  37375: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(6279),
      ef = If(6282);

    function Lf(ff) {
      let {
        children: tf,
        showing: If,
        globallyUniqueKey: Lf,
        alwaysMountChildren: nf = !1,
        doGameplayStartStopOnShow: Ef = !0,
        keepsMovement: af = !1
      } = ff;
      return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
    }
  },
  11211: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      e: () => ef
    });
    let bf = null;
    const ef = function(ff) {
        const tf = {
          cycle: ff,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return bf = tf, () => {
          bf === tf && (bf = null)
        }
      },
      Lf = () => {
        var ff;
        return null !== (ff = bf) && void 0 !== ff && ff.canCycle() ? bf.cycle : null
      }
  },
  66658: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      Smp2OnboardingUi: () => of
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(64332),
      Ef = If(28),
      af = If(40495),
      df = If(3716),
      sf = If(2535),
      Df = If(4828),
      zf = If(22),
      uf = If(64323),
      Xf = If(1474);

    function of(ff) {
      let {
        store: tf
      } = ff;
      const If = function(ff) {
          const [tf, If] = (0, bf.useState)((() => ff.get()));
          return (0, bf.useEffect)((() => {
            const tf = Ef.f.subscribe(uf.e, (ff => {
              If(ff)
            }));
            return If(ff.get()), () => {
              Ef.f.unsubscribe(tf)
            }
          }), [ff]), tf
        }(tf),
        ef = (0, Df.e)(),
        {
          openInGameMenuName: Lf,
          openEverythingMenuName: nf
        } = (0, zf.m)(["openInGameMenuName", "openEverythingMenuName"]),
        of = !ef && null === Lf && null === nf;
      (0, bf.useEffect)((() => {
        tf.setShowing(of)
      }), [tf, of]);
      const wf = Boolean(If.path);
      return (0, bf.useEffect)((() => {
        if (wf) return (0, df.e)()
      }), [wf]), of ? (0, Xf.jsxs)(Xf.Fragment, {
        children: [If.path && (0, Xf.jsx)(af.i, {
          placement: "topRight",
          children: (0, Xf.jsx)(Cf, {
            path: If.path
          })
        }), If.reward && (0, Xf.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${uf.g}ms`
          },
          children: [(0, Xf.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Xf.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Xf.jsx)(sf.c, {
              itemName: If.reward.icon,
              amount: 1
            })
          }), (0, Xf.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Xf.jsx)("strong", {
              children: If.reward.title
            }), (0, Xf.jsx)("span", {
              children: If.reward.text
            })]
          })]
        }, If.reward.id)]
      }) : null
    }

    function Cf(ff) {
      let {
        path: tf
      } = ff;
      const If = tf.steps[tf.step],
        bf = (0, nf.m)(If);
      return (0, Xf.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Xf.jsx)("span", {
          className: "Smp2PathTitle",
          children: tf.title
        }), (0, Xf.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: tf.steps.map(((ff, If) => (0, Xf.jsx)("span", {
            className: Lf()("Smp2PathSegment", {
              Filled: If < tf.step,
              Current: If === tf.step
            })
          }, ff.key)))
        }), (0, Xf.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Xf.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Xf.jsx)(sf.c, {
              itemName: If.icon,
              amount: 1
            })
          }), (0, Xf.jsx)("span", {
            className: "Smp2PathStepText",
            children: If.text
          }), bf > 1 && (0, Xf.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [tf.progress, "/", bf]
          })]
        }, `${tf.step}`)]
      })
    }
  },
  40070: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      g: () => Lf
    });
    var bf = If(77);
    class ef {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ff) {
        if (ff !== this.value) {
          this.value = ff;
          for (const ff of this.listeners) ff()
        }
      }
      claim(ff) {
        return this.set(ff), () => {
          this.value === ff && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function Lf(ff) {
      const [tf, If] = (0, bf.useState)((() => ff.get()));
      return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
        If(ff.get())
      })))), [ff]), tf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);