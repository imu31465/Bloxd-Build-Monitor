export const id = 33;
export const ids = [33];
export const modules = {
  38839: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Zr,
      j: () => yr,
      l: () => Nr
    });
    var pr = tr(35935),
      sr = tr(3672),
      Kr = tr(3677),
      Cr = tr(10141),
      br = tr(1669),
      kr = tr(72),
      Sr = tr(88),
      Rr = tr(1423);

    function Nr() {
      var rr;
      return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
        children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function yr(rr) {
      var Lr;
      let {
        show: tr
      } = rr;
      (0, br.g)(sr.g, (0, sr.A)());
      const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
      return (0, kr.useEffect)((() => {
        var rr;
        tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
      }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
        showing: tr,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sr || void 0 === Sr ? void 0 : Sr.content
      })
    }
    const qr = new Map,
      Br = new Set;

    function ar(rr, Lr) {
      Lr ? qr.set(rr, Lr) : qr.delete(rr);
      for (const tr of Br) tr()
    }

    function er(rr) {
      let {
        placement: Lr = "bottom"
      } = rr;
      const tr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        const rr = tr.current;
        return ar(Lr, rr), () => {
          qr.get(Lr) === rr && ar(Lr, null)
        }
      }), [Lr]), (0, Rr.jsx)("div", {
        ref: tr,
        id: `clientGameHud-${Lr}`,
        style: {
          display: "contents"
        }
      })
    }

    function Zr(rr) {
      let {
        children: Lr,
        placement: tr = "bottom"
      } = rr;
      const [pr, sr] = (0, kr.useState)((() => {
        var rr;
        return null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null
      }));
      return (0, kr.useEffect)((() => {
        const rr = () => {
          var rr;
          sr(null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null)
        };
        return Br.add(rr), rr(), () => {
          Br.delete(rr)
        }
      }), [tr]), pr ? (0, Sr.createPortal)(Lr, pr) : null
    }
  },
  35935: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(5678),
      sr = tr(5684);

    function Kr(rr) {
      let {
        children: Lr,
        showing: tr,
        globallyUniqueKey: Kr,
        alwaysMountChildren: Cr = !1,
        doGameplayStartStopOnShow: br = !0,
        keepsMovement: kr = !1
      } = rr;
      return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
    }
  },
  36100: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      g: () => Sr,
      i: () => Rr,
      k: () => Nr,
      o: () => ar
    });
    var pr = tr(72),
      sr = tr(4643),
      Kr = tr(2441),
      Cr = tr(3754),
      br = tr(33);
    const kr = 8,
      Sr = "InGameHeaderContainer",
      Rr = "TopRightElements";

    function Nr(rr) {
      const [Lr] = (0, sr.d)(), [tr, Cr] = (0, pr.useState)(!1);
      return (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const Lr = document.querySelector(`.${Sr}`),
          tr = document.querySelector(`.${Rr}`),
          pr = () => {
            const pr = rr.getBoundingClientRect(),
              sr = Lr ? Lr.getBoundingClientRect().right : 0,
              Kr = tr ? tr.getBoundingClientRect().left : window.innerWidth,
              br = pr.left < sr + kr,
              Sr = pr.right > Kr - kr;
            Cr(br || Sr)
          };
        pr();
        const sr = new ResizeObserver(pr);
        return sr.observe(rr), Lr && sr.observe(Lr), tr && sr.observe(tr), () => {
          sr.disconnect()
        }
      }), [rr, Lr]), (0, Kr.f)(rr, {
        placement: tr
      }), tr
    }
    const yr = `.InGameUi .${Sr}`,
      qr = [yr, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Br = 1e3;

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
        tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sr, Sr] = (0, pr.useState)(null);
      return (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const pr = new ResizeObserver((() => {
          Kr()
        }));
        pr.observe(rr), Lr && Lr !== rr && pr.observe(Lr);
        let sr = [];

        function Kr() {
          var Kr, Cr, br;
          const Rr = rr.getBoundingClientRect(),
            Nr = function() {
              const rr = qr.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
              for (const Lr of rr) sr.includes(Lr) || pr.observe(Lr);
              for (const Lr of sr) rr.includes(Lr) || pr.unobserve(Lr);
              return sr = rr, rr
            }(),
            Br = Nr.filter((rr => {
              const Lr = rr.getBoundingClientRect();
              return Lr.width > 0 && Lr.height > 0 && Rr.left < Lr.right + kr && Rr.right > Lr.left - kr
            }));
          if (0 === Br.length && !tr) return void Sr(null);
          const ar = Nr.find((rr => rr.matches(yr))),
            er = Math.max(null !== (Kr = null === ar || void 0 === ar ? void 0 : ar.getBoundingClientRect().bottom) && void 0 !== Kr ? Kr : 0, ...Br.map((rr => rr.getBoundingClientRect().bottom))),
            Zr = null !== (Cr = null === Lr || void 0 === Lr || null === (br = Lr.offsetParent) || void 0 === br ? void 0 : br.getBoundingClientRect().top) && void 0 !== Cr ? Cr : 0;
          Sr(Math.ceil(er + kr / 2) - Math.round(Zr))
        }
        const Rr = setInterval(Kr, Br);
        Kr(), window.addEventListener("resize", Kr);
        const Nr = (0, br.o)(Cr.g, Kr);
        return () => {
          pr.disconnect(), clearInterval(Rr), window.removeEventListener("resize", Kr), Nr()
        }
      }), [rr, Lr, tr]), (0, Kr.f)(rr, {
        placement: sr
      }), sr
    }
  },
  38865: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => sr,
      h: () => Kr
    });
    var pr = tr(72);

    function sr(rr) {
      return br(rr, kr)
    }

    function Kr(rr) {
      return br(rr, Sr)
    }

    function Cr(rr) {
      return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
    }

    function br(rr, Lr) {
      const [, tr] = (0, pr.useState)(null);
      return (0, pr.useEffect)((() => {
        if (0 === rr) return;
        const pr = window.setInterval((() => {
          const pr = Lr(rr);
          tr((Lr => (null === Lr || void 0 === Lr ? void 0 : Lr.endsAt) === rr && Lr.value === pr ? Lr : {
            endsAt: rr,
            value: pr
          }))
        }), 250);
        return () => {
          window.clearInterval(pr)
        }
      }), [rr, Lr]), Lr(rr)
    }

    function kr(rr) {
      return (rr - performance.now()) / 1e3
    }

    function Sr(rr) {
      return Math.max(0, Math.ceil(kr(rr)))
    }
  },
  10141: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => sr
    });
    let pr = null;
    const sr = function(rr) {
        const Lr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pr = Lr, () => {
          pr === Lr && (pr = null)
        }
      },
      Kr = () => {
        var rr;
        return null !== (rr = pr) && void 0 !== rr && rr.canCycle() ? pr.cycle : null
      }
  },
  40825: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      var pr;
      const {
        width: sr,
        height: Kr
      } = tr, Cr = null !== (pr = rr.text) && void 0 !== pr ? pr : rr, br = (Cr.x / 100 - .5) * sr, kr = (Cr.y / 100 - .5) * Kr, Sr = sr / 2 - Lr.x;
      if (null !== rr.text && Math.abs(br) <= Sr && kr >= Lr.top - Kr / 2 && kr <= Kr / 2 - Lr.bottom) return {
        x: Cr.x,
        y: Cr.y
      };
      const Rr = Math.min(0 === br ? 1 / 0 : Sr / Math.abs(br), kr > 0 ? (Kr / 2 - Lr.bottom) / kr : kr < 0 ? (Lr.top - Kr / 2) / kr : 1 / 0);
      return !Number.isFinite(Rr) || Rr < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + br * Rr / sr * 100,
        y: 50 + kr * Rr / Kr * 100
      }
    }
    tr.d(Lr, {
      e: () => pr
    })
  },
  40768: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      c: () => Kr
    });
    const pr = new WeakMap;

    function sr(rr) {
      let Lr = pr.get(rr);
      return Lr || (Lr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, pr.set(rr, Lr)), Lr
    }

    function Kr(rr, Lr) {
      const tr = sr(rr);
      tr.hidden !== Lr && (tr.hidden = Lr, rr.hidden = Lr)
    }

    function Cr(rr, Lr, tr) {
      const pr = sr(rr);
      pr.x === Lr && pr.y === tr || (pr.x = Lr, pr.y = tr, rr.style.translate = `${Lr}vw ${tr}vh`)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);