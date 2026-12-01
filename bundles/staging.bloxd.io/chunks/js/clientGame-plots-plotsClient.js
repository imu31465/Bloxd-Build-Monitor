export const id = 27;
export const ids = [27];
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
  39067: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => lr,
      h: () => gr,
      l: () => cr,
      o: () => Br
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(72),
      Cr = tr(88),
      br = tr(1601),
      kr = tr(1678),
      Sr = tr(1595),
      Rr = tr(1415),
      Nr = tr(1317),
      yr = tr(39072),
      qr = tr(1423);

    function Br(rr) {
      const [Lr, tr] = (0, Kr.useState)((() => (0, yr.p)(rr)));
      return (0, Kr.useEffect)((() => (tr((0, yr.p)(rr)), (0, yr.J)((() => {
        tr((0, yr.p)(rr))
      })))), [rr]), Lr
    }

    function ar(rr, Lr) {
      "function" === typeof rr ? rr(Lr) : rr && (rr.current = Lr)
    }

    function er(rr) {
      let {
        tutorial: Lr,
        step: tr,
        enabled: pr = !0
      } = rr;
      const sr = Br(Lr);
      return pr && sr === tr
    }

    function Zr(rr, Lr) {
      const tr = (0, yr.q)(rr),
        pr = tr.indexOf(Lr);
      return !tr.slice(pr + 1).some((Lr => (0, yr.z)(rr, Lr)))
    }

    function vr(rr, Lr, tr, pr) {
      let {
        tutorial: sr,
        step: Kr,
        waitForClick: Cr = !1,
        onPrevious: br
      } = rr;
      const kr = Lr && (0, yr.v)(sr, Kr),
        Sr = Lr && !Zr(sr, Kr),
        Nr = Cr ? pr : tr;
      let qr = null;
      kr ? qr = () => {
        null === br || void 0 === br || br(), (0, yr.s)(sr, Kr)
      } : Sr && (qr = () => {
        (0, yr.n)(sr)
      }), (0, Rr.u)("popup", null !== Nr && void 0 !== Nr ? Nr : tr, qr, Lr && null !== Nr, null, kr ? void 0 : "controller:menusSkipTutorial")
    }

    function wr(rr) {
      let {
        tutorial: Lr,
        step: tr,
        text: pr,
        waitForClick: sr = !1,
        onPrevious: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Nr.z)(), br = Zr(Lr, tr);
      return (0, qr.jsxs)(qr.Fragment, {
        children: [(0, qr.jsx)("div", {
          className: "TutorialStepText",
          children: pr
        }), (0, qr.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, yr.v)(Lr, tr) && (0, qr.jsx)(kr.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Kr || void 0 === Kr || Kr(), (0, yr.s)(Lr, tr)
            },
            children: Cr("tutorial:back")
          }), !sr && (0, qr.jsx)(kr.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yr.f)(tr)
            },
            padDefaultFocus: !0,
            children: Cr(br ? "tutorial:done" : "tutorial:next")
          }), !br && (0, qr.jsx)(kr.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yr.n)(Lr)
            },
            children: Cr("tutorial:skip")
          })]
        })]
      })
    }
    const xr = 6;

    function jr(rr) {
      let {
        rect: Lr,
        margin: tr
      } = rr;
      const pr = Math.max(0, Lr.top - tr),
        sr = Lr.bottom + tr,
        Kr = Math.max(0, Lr.left - tr),
        Cr = Lr.right + tr;
      return (0, qr.jsxs)(qr.Fragment, {
        children: [(0, qr.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pr
          }
        }), (0, qr.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sr,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, qr.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pr,
            left: 0,
            width: Kr,
            height: sr - pr
          }
        }), (0, qr.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pr,
            left: Cr,
            right: 0,
            height: sr - pr
          }
        })]
      })
    }

    function gr(rr) {
      let {
        target: Lr,
        placement: tr,
        boxRef: pr,
        className: kr,
        spotlight: Rr = !0,
        spotlightMargin: Nr = xr,
        children: yr
      } = rr;
      const {
        getArrowProps: Br,
        getTooltipProps: ar,
        setTooltipRef: er,
        setTriggerRef: Zr,
        update: vr
      } = (0, br.e)({
        placement: tr,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Nr]
      });
      (0, Kr.useLayoutEffect)((() => {
        Zr(Lr)
      }), [Lr, Zr]);
      const wr = function(rr, Lr) {
        const [tr, pr] = (0, Kr.useState)(null);
        return (0, Kr.useEffect)((() => {
          if (!Lr || !rr) return void pr(null);
          let tr = 0,
            sr = null;
          const Kr = () => {
            const Lr = rr.getBoundingClientRect();
            sr && Lr.left === sr.left && Lr.top === sr.top && Lr.width === sr.width && Lr.height === sr.height || (sr = Lr, pr(Lr)), tr = requestAnimationFrame(Kr)
          };
          return Kr(), () => {
            cancelAnimationFrame(tr)
          }
        }), [rr, Lr]), tr
      }(Lr, Rr);
      (0, Kr.useEffect)((() => {
        null === vr || void 0 === vr || vr()
      }), [wr, vr]), (0, Kr.useEffect)((() => {
        if (Rr || !Lr || !vr) return;
        const rr = new ResizeObserver((() => {
          vr()
        }));
        return rr.observe(Lr), Lr.parentElement && rr.observe(Lr.parentElement), () => {
          rr.disconnect()
        }
      }), [Lr, Rr, vr]), (0, Kr.useEffect)((() => {
        Rr && (null === Lr || void 0 === Lr || Lr.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Lr, Rr]);
      const gr = (0, Kr.useCallback)((rr => {
        er(rr), pr && (pr.current = rr)
      }), [er, pr]);
      return (0, Cr.createPortal)((0, qr.jsxs)(qr.Fragment, {
        children: [wr && (0, qr.jsx)(jr, {
          rect: wr,
          margin: Nr
        }), (0, qr.jsxs)("div", {
          ref: gr,
          ...ar({
            className: sr()("tooltip-container SmallTextLight TutorialStep", kr)
          }),
          children: [yr, (0, qr.jsx)("div", {
            ...Br({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Sr.q)())
    }
    const cr = (0, Kr.forwardRef)((function(rr, Lr) {
      let {
        placement: tr = "right",
        children: pr,
        ...sr
      } = rr;
      const Cr = er(sr),
        br = (0, Kr.useRef)(null),
        kr = (0, Kr.useRef)(null);
      vr(sr, Cr, br, kr);
      const [Sr, Rr] = (0, Kr.useState)(null), Nr = pr.ref, yr = (0, Kr.useCallback)((rr => {
        kr.current = rr, Rr(rr), ar(Lr, rr), ar(Nr, rr)
      }), [Lr, Nr]);
      return (0, qr.jsxs)(qr.Fragment, {
        children: [(0, Kr.cloneElement)(pr, {
          ref: yr
        }), Cr && (0, qr.jsx)(gr, {
          target: Sr,
          placement: tr,
          boxRef: br,
          children: (0, qr.jsx)(wr, {
            ...sr
          })
        })]
      })
    }));

    function lr(rr) {
      const Lr = er(rr),
        tr = (0, Kr.useRef)(null);
      return vr(rr, Lr, tr, null), Lr ? (0, Cr.createPortal)((0, qr.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, qr.jsx)("div", {
          ref: tr,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, qr.jsx)(wr, {
            ...rr
          })
        })
      }), (0, Sr.q)()) : null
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
  40288: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr,
      i: () => pr,
      m: () => br,
      q: () => sr,
      s: () => Cr,
      u: () => Kr
    });
    const pr = 1.001,
      sr = .501,
      Kr = .025,
      Cr = .75,
      br = .08,
      kr = 4;

    function Sr() {
      const rr = sr,
        Lr = Kr,
        tr = rr - Lr / 2,
        pr = (2 * rr - 2 * Lr) / (2 * kr - 1),
        Cr = [];
      for (const sr of [-tr, tr])
        for (const Kr of [-tr, tr])
          for (let tr = 0; tr < kr; tr++) {
            const br = -rr + Lr + pr * (2 * tr + .5);
            Cr.push([pr, Lr, Lr, br, sr, Kr]), Cr.push([Lr, pr, Lr, sr, br, Kr]), Cr.push([Lr, Lr, pr, sr, Kr, br])
          }
      for (const sr of [-tr, tr])
        for (const rr of [-tr, tr])
          for (const pr of [-tr, tr]) Cr.push([Lr, Lr, Lr, sr, rr, pr]);
      return Cr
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
  40800: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      g: () => br,
      h: () => kr
    });
    const pr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sr = [0, 1, 2, 0, 2, 3],
      Kr = [4, 5];

    function Cr(rr, Lr, tr, pr, sr) {
      for (let Cr = 0; Cr < 6; Cr++) Kr.includes(Cr) === sr && Sr(rr, Lr, tr, pr, Cr)
    }

    function br(rr, Lr, tr, pr) {
      for (let sr = 0; sr < 6; sr++) Sr(rr, Lr, tr, pr, sr)
    }

    function kr(rr, Lr, tr, Kr, Cr) {
      for (let br = 0; br < 6; br++)
        for (const kr of [0, 1]) {
          const [Sr, Rr, Nr] = [kr + 2, kr + 1, (kr + 3) % 4], yr = rr.length / 3;
          for (const [Lr, sr] of [
              [kr, Rr],
              [Sr, Rr],
              [Sr, Nr],
              [kr, Nr]
            ])
            for (let kr = 0; kr < 3; kr++) {
              const Sr = pr[3 * (4 * br + Lr) + kr],
                Rr = pr[3 * (4 * br + sr) + kr];
              rr.push((Sr + (Rr - Sr) * Cr) * Kr / 2 + tr[kr])
            }
          for (const rr of sr) Lr.push(yr + rr)
        }
    }

    function Sr(rr, Lr, tr, Kr, Cr) {
      let [br, kr, Sr] = tr, [Rr, Nr, yr] = Kr;
      const qr = rr.length / 3;
      for (let sr = 4 * Cr; sr < 4 * Cr + 4; sr++) rr.push(pr[3 * sr] * Rr / 2 + br, pr[3 * sr + 1] * Nr / 2 + kr, pr[3 * sr + 2] * yr / 2 + Sr);
      for (const pr of sr) Lr.push(qr + pr)
    }
  },
  42029: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      e: () => kr,
      i: () => Cr,
      k: () => Sr,
      n: () => Rr
    });
    var pr = tr(42038),
      sr = tr(40800);
    const Kr = .35,
      Cr = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      br = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      kr = [.95, .2, .15];
    class Sr {
      constructor() {
        this.groups = []
      }
      add(rr, Lr, tr, sr, Kr) {
        let Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pr.c;
        for (const pr of this.groups)
          if (yr(pr, sr, Kr)) return pr.cells.push(rr, Lr, tr), void pr.boxes.push(Cr);
        this.groups.push({
          rgb: sr,
          look: Kr,
          cells: [rr, Lr, tr],
          boxes: [Cr]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Rr {
      constructor(rr) {
        this.api = rr, this.shown = []
      }
      show(rr) {
        const Lr = [];
        for (const tr of rr) {
          const rr = this.shown.findIndex((rr => {
            let {
              group: Lr
            } = rr;
            return yr(Lr, tr.rgb, tr.look) && qr(Lr, tr)
          })); - 1 === rr ? Lr.push(this.build(tr)) : (Lr.push(this.shown[rr]), this.shown.splice(rr, 1))
        }
        this.dispose(), this.shown = Lr
      }
      dispose() {
        for (const {
            meshes: rr
          }
          of this.shown)
          for (const Lr of rr) this.api.disposeGameMesh(Lr);
        this.shown = []
      }
      build(rr) {
        const {
          rgb: Lr,
          look: tr,
          boxes: pr
        } = rr, Cr = [Lr[0] + (1 - Lr[0]) * Kr, Lr[1] + (1 - Lr[1]) * Kr, Lr[2] + (1 - Lr[2]) * Kr], br = [this.buildMesh(rr.cells, Lr, tr.alpha, ((rr, Lr, sr, Kr) => {
          Nr(rr, Lr, sr, pr[Kr], tr.size, !1)
        })), this.buildMesh(rr.cells, Cr, tr.alpha, ((rr, Lr, sr, Kr) => {
          Nr(rr, Lr, sr, pr[Kr], tr.size, !0)
        }))];
        return tr.crossed && br.push(this.buildMesh(rr.cells, Lr, .9, ((rr, Lr, pr) => {
          (0, sr.h)(rr, Lr, pr, tr.size + .01, .12)
        }))), {
          group: rr,
          meshes: br
        }
      }
      buildMesh(rr, Lr, tr, pr) {
        const sr = [rr[0], rr[1], rr[2]],
          Kr = [],
          Cr = [];
        for (let br = 0; br < rr.length; br += 3) pr(Kr, Cr, [rr[br] - sr[0] + .5, rr[br + 1] - sr[1] + .5, rr[br + 2] - sr[2] + .5], br / 3);
        return this.api.createGameMesh({
          positions: Kr,
          indices: Cr
        }, {
          rgb: [Lr[0], Lr[1], Lr[2]],
          alpha: tr
        }, sr)
      }
    }

    function Nr(rr, Lr, tr, pr, Kr, Cr) {
      for (let br = 0; br < pr.length; br += 6) {
        const kr = [0, 0, 0],
          Sr = [0, 0, 0];
        for (let rr = 0; rr < 3; rr++) kr[rr] = tr[rr] + ((pr[br + rr] + pr[br + rr + 3]) / 2 - .5) * Kr, Sr[rr] = (pr[br + rr + 3] - pr[br + rr]) * Kr;
        (0, sr.e)(rr, Lr, kr, Sr, Cr)
      }
    }

    function yr(rr, Lr, tr) {
      return rr.rgb[0] === Lr[0] && rr.rgb[1] === Lr[1] && rr.rgb[2] === Lr[2] && rr.look === tr
    }

    function qr(rr, Lr) {
      if (rr.cells.length !== Lr.cells.length) return !1;
      for (let tr = 0; tr < rr.cells.length; tr++)
        if (rr.cells[tr] !== Lr.cells[tr]) return !1;
      return rr.boxes.every(((rr, tr) => rr === Lr.boxes[tr]))
    }
  },
  42041: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => qp
    });
    const pr = [0, 90, 180, 270],
      sr = "plotsblueprint";
    var Kr = tr(72),
      Cr = tr(3672),
      br = tr(26),
      kr = tr(1669),
      Sr = tr(2309),
      Rr = tr(1317),
      Nr = tr(1218),
      yr = tr.n(Nr),
      qr = tr(1864),
      Br = tr(42050),
      ar = tr(38839),
      er = tr(1554),
      Zr = tr(2227),
      vr = tr(2299),
      wr = tr(4978),
      xr = tr(1995);

    function jr() {}
    const gr = (0, Kr.createContext)({
      hint: null,
      journalRef: jr,
      placementCardRef: jr,
      buildRef: jr
    });
    var cr = tr(33);
    const lr = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      fr = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      ur = ["small", "medium", "large"].flatMap((rr => lr.flat().filter((Lr => fr[Lr].tier === rr))));

    function Hr(rr) {
      return fr[rr]
    }
    const Er = new Map(lr.flatMap((rr => rr.slice(1).map(((Lr, tr) => [Lr, rr[tr]])))));

    function Yr(rr) {
      var Lr;
      return null !== (Lr = Er.get(rr)) && void 0 !== Lr ? Lr : null
    }
    const Fr = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function ir(rr, Lr) {
      const tr = new Set(rr),
        pr = function(rr) {
          const Lr = new Set(rr);
          return new Set(ur.filter((rr => {
            const tr = Yr(rr);
            return null === tr || Lr.has(tr)
          })))
        }(tr);
      return ur.map((rr => {
        const sr = rr === Lr;
        if (tr.has(rr)) return {
          id: rr,
          active: sr,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Kr = Fr[rr],
          Cr = void 0 === Kr || Kr.firstBuild && tr.size > 0 ? null : Kr.key;
        return pr.has(rr) ? {
          id: rr,
          active: sr,
          note: Cr,
          state: "open",
          unlockedBy: null
        } : {
          id: rr,
          active: sr,
          note: Cr,
          state: "locked",
          unlockedBy: Yr(rr)
        }
      }))
    }
    const nr = "plotsJournalChanged";
    class Dr {
      constructor(rr, Lr) {
        this.api = rr, this.placement = Lr, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.jN(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = rr => {
          this.placement.start(rr), (0, Cr.i)()
        }, this.putAway = () => {
          this.api.sendCommand(`${sr} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      WN(rr) {
        let [, Lr, tr] = rr;
        this.pages = ir(Lr, tr), cr.l.qN(nr, this.pages, !0)
      }
      openFromServer(rr) {
        let [, Lr] = rr;
        this.openRequested = Lr, this.ON()
      }
      ON() {
        const rr = this.openRequested;
        null === rr || br.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, qr.s)() || (0, xr.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = rr, (0, Cr.C)()))
      }
      jN(rr) {
        this.reported.has(rr) || (this.reported.add(rr), this.api.sendCommand(`${sr} report ${rr}`))
      }
    }
    var Tr = tr(1423);
    const Jr = "KeyJ";

    function Wr(rr) {
      let {
        journal: Lr
      } = rr;
      const tr = (0, kr.g)(nr, Lr.getPages()),
        {
          isTouchScreen: pr
        } = (0, br.q)(["isTouchScreen"]),
        {
          t: sr
        } = (0, Rr.z)(),
        Sr = (0, Kr.useContext)(gr),
        Nr = null !== tr;
      return (0, Kr.useEffect)((() => Nr ? (0, Br.b)(Jr) : void 0), [Nr]), (0, wr.e)((rr => Nr && rr.code === Jr && !rr.repeat && !(0, xr.isTypingInInput)()), (rr => {
        (0, qr.V)(rr, !0, Cr.C)
      })), null === tr ? null : (0, Tr.jsx)(ar.g, {
        placement: "topRight",
        children: (0, Tr.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Tr.jsxs)("button", {
            ref: Sr.journalRef,
            type: "button",
            className: yr()("PlotsJournalButton SmallTextBold", {
              Touch: pr
            }),
            onClick: Cr.C,
            children: [(0, Tr.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Tr.jsx)(Zr.b, {
                itemName: "Book",
                amount: 0
              })
            }), sr("plotsGame:journalButton"), !pr && (0, Tr.jsx)(vr.d, {
              className: "PlotsJournalButtonKey",
              keyCode: Jr
            }), "openJournal" === Sr.hint && (0, Tr.jsx)(er.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Pr = tr(10657);
    const or = [0, 90, 180, 270],
      Or = /^(meta\|rot\d)\|([lrud]+)$/,
      Ar = "nesw",
      dr = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Ir = function(rr) {
        const Lr = new WeakMap;
        return (tr, pr) => {
          let sr = Lr.get(tr);
          return void 0 === sr && (sr = rr(tr, pr), Lr.set(tr, sr)), sr
        }
      }((rr => new Xr(rr)));
    class Xr {
      constructor(rr) {
        this.blockMetadata = rr, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Lr = new Set(Object.keys(rr).map((Lr => rr[Lr].id)));
        Lr.add(0), this.maxBlockId = Math.max(...Lr)
      }
      static
      for (rr) {
        return Ir(rr)
      }
      getBlockIdMapping(rr, Lr) {
        const tr = this.getBlockIdMappingKey(rr, Lr);
        let pr = this.blockIdMappings.get(tr);
        return void 0 === pr && or.includes(rr) && (pr = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, rr, Lr), this.blockIdMappings.set(tr, pr)), pr
      }
      turnBlockId(rr, Lr, tr) {
        return this.mapBlockId(this.blockMetadata[rr], Lr, this.getRotationMapping(Lr, tr), tr)
      }
      getBlockIdMappingKey(rr, Lr) {
        return `r${rr}|m${Number(Lr)}`
      }
      createBlockIdMapping(rr, Lr, tr, pr) {
        const sr = new Uint16Array(Lr + 1),
          Kr = this.getRotationMapping(tr, pr);
        for (const Cr in rr) {
          const Lr = rr[Cr];
          sr[Lr.id] = this.mapBlockId(Lr, tr, Kr, pr)
        }
        return sr
      }
      getRotationMapping(rr, Lr) {
        const tr = Math.round(rr / 90),
          pr = new Uint8Array(4);
        for (let sr = 0; sr < 4; sr++) pr[sr] = (4 + sr - tr) % 4;
        if (Lr) {
          let rr = pr[0];
          pr[0] = pr[1], pr[1] = rr, rr = pr[2], pr[2] = pr[3], pr[3] = rr
        }
        return pr
      }
      mapBlockId(rr, Lr, tr, pr) {
        var sr;
        const {
          blockMetadata: Kr
        } = this, Cr = Math.round(Lr / 90), {
          id: br,
          meta: kr
        } = rr, {
          rot: Sr,
          rootName: Rr,
          metaStr: Nr
        } = kr;
        let yr;
        const [, qr, Br] = null !== (sr = dr.exec(Nr)) && void 0 !== sr ? sr : [];
        if (void 0 !== qr) {
          var ar, er;
          yr = null !== (ar = null === (er = Kr[`${Rr}|meta|${[Ar.split("").filter(((rr,Lr)=>qr.split("").some((rr=>{const tr=Ar.indexOf(rr);return((pr?3-tr:tr)+Cr)%4===Lr})))).join(""),Br].filter(Boolean).join("|")}`]) || void 0 === er ? void 0 : er.id) && void 0 !== ar ? ar : br
        } else if (null === Sr) yr = br;
        else {
          var Zr, vr;
          const rr = tr[Sr - 1] + 1;
          let Lr = Nr.replace(`rot${Sr}`, `rot${rr}`);
          pr && kr.stairsCorner && (Lr = Lr.replace(/(Left|Right)$/, (rr => "Left" === rr ? "Right" : "Left"))), pr && "Chest" === Rr && (Lr = Lr.replace(/\|(left|right)$/, ((rr, Lr) => "left" === Lr ? "|right" : "|left")));
          const sr = Or.exec(Lr);
          if (pr && null !== sr) {
            const rr = "lrud".split("").filter((rr => sr[2].includes("l" === rr ? "r" : "r" === rr ? "l" : rr)));
            Lr = `${sr[1]}|${rr.join("")}`
          }
          const Cr = `${Rr}|${Lr}`;
          if (yr = null !== (Zr = null === (vr = Kr[Cr]) || void 0 === vr ? void 0 : vr.id) && void 0 !== Zr ? Zr : null, null === yr) {
            const rr = Kr[Rr];
            yr = rr.rootMetaDesc === Cr ? rr.id : br
          }
        }
        return yr
      }
    }

    function Mr(rr, Lr, tr) {
      let {
        xRotationMappedOrigin: pr,
        shouldSwapXZ: sr
      } = tr;
      const Kr = sr ? Lr : rr;
      return null === pr ? Kr : pr - Kr
    }

    function hr(rr, Lr, tr) {
      let {
        zRotationMappedOrigin: pr,
        shouldSwapXZ: sr
      } = tr;
      const Kr = sr ? rr : Lr;
      return null === pr ? Kr : pr - Kr
    }
    const mr = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      Gr = new Map;

    function Qr(rr, Lr) {
      const tr = `${rr}|${Lr}`;
      let pr = Gr.get(tr);
      if (void 0 === pr) {
        const {
          size: sr,
          palette: Kr,
          layers: Cr
        } = mr[rr], br = 90 === Lr || 270 === Lr, [kr, Sr] = br ? [sr[2], sr[0]] : [sr[0], sr[2]], Rr = function(rr, Lr, tr) {
          let pr = null,
            sr = null,
            Kr = !1;
          switch (rr) {
            case 0:
              break;
            case 90:
              pr = Lr - 1, Kr = !0;
              break;
            case 180:
              pr = Lr - 1, sr = tr - 1;
              break;
            case 270:
              sr = tr - 1, Kr = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${rr}`)
          }
          return {
            xRotationMappedOrigin: pr,
            zRotationMappedOrigin: sr,
            shouldSwapXZ: Kr
          }
        }(Lr, kr, Sr), Nr = Xr.for(Pr.i), yr = Kr.map((rr => (0, Pr.f)(Nr.turnBlockId((0, Pr.m)(rr), Lr, !1)))), qr = [];
        Cr.forEach(((rr, Lr) => {
          rr.split(" ").forEach(((rr, tr) => {
            for (let pr = 0; pr < rr.length; pr++)
              if ("." !== rr[pr]) {
                const sr = [Mr(pr, tr, Rr), Lr, hr(pr, tr, Rr)];
                qr.push({
                  offset: sr,
                  block: yr[rr.charCodeAt(pr) - "a".charCodeAt(0)]
                })
              }
          }))
        })), pr = {
          size: [kr, sr[1], Sr],
          cells: qr
        }, Gr.set(tr, pr)
      }
      return pr
    }
    const Vr = "plotsBuildProgressChanged",
      zr = new Map;

    function Ur(rr, Lr, tr) {
      let pr = 0,
        sr = 0;
      return function(rr) {
        let Lr = zr.get(rr);
        if (void 0 === Lr) {
          const pr = [];
          for (const {
              offset: Lr
            }
            of Qr(rr, 0).cells) {
            var tr;
            pr[Lr[1]] = (null !== (tr = pr[Lr[1]]) && void 0 !== tr ? tr : 0) + 1
          }
          Lr = pr, zr.set(rr, Lr)
        }
        return Lr
      }(rr).forEach(((rr, tr) => {
        pr += rr, tr > Lr && (sr += rr)
      })), {
        id: rr,
        filled: pr - sr - tr,
        total: pr
      }
    }
    class rL {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(rr) {
        this.shown = rr, this.topOpen = 0, null === rr && this.qN(null)
      }
      update(rr, Lr, tr) {
        const pr = this.shown;
        null !== pr && (rr >= Lr && (this.topOpen = tr), this.qN(Ur(pr.id, Lr - pr.y, rr >= Lr ? tr : this.topOpen + tr)))
      }
      qN(rr) {
        const Lr = this.progress;
        (null === rr || void 0 === rr ? void 0 : rr.id) === (null === Lr || void 0 === Lr ? void 0 : Lr.id) && (null === rr || void 0 === rr ? void 0 : rr.filled) === (null === Lr || void 0 === Lr ? void 0 : Lr.filled) && (null === rr || void 0 === rr ? void 0 : rr.total) === (null === Lr || void 0 === Lr ? void 0 : Lr.total) || (this.progress = rr, cr.l.qN(Vr, rr, !0))
      }
    }
    const LL = "plotsPlotChanged",
      tL = "plotsGuideChanged",
      pL = "plotsGuideDone";
    class sL {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(rr) {
        this.plot = rr, cr.l.qN(LL, rr, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(rr) {
        this.guide = rr, cr.l.qN(tL, rr, !0)
      }
      receiveGuideDone() {
        cr.l.qN(pL, void 0, !0)
      }
    }
    var KL = tr(1415),
      CL = tr(40850),
      bL = tr(39067),
      kL = tr(1696);

    function SL(rr) {
      let {
        onSkip: Lr,
        className: tr
      } = rr;
      const {
        t: pr
      } = (0, Rr.z)();
      return (0, Tr.jsx)("button", {
        type: "button",
        className: yr()("PlotsGuideSkipButton", tr),
        ...(0, kL.e)(Lr, "pointerup"),
        children: pr("tutorial:skip")
      })
    }

    function RL(rr) {
      let {
        target: Lr,
        placement: tr,
        spotlight: pr = null,
        children: sr
      } = rr;
      const {
        t: Cr
      } = (0, Rr.z)(), br = (0, Kr.useRef)(Lr);
      return br.current = Lr, (0, KL.u)("popup", br, null === pr ? null : pr.onSkip, null !== pr, null, "controller:menusSkipTutorial"), (0, Tr.jsxs)(bL.h, {
        target: Lr,
        placement: tr,
        className: yr()("PlotsGuideBubble", {
          Passive: null === pr
        }),
        spotlight: null !== pr,
        spotlightMargin: 30,
        children: [(0, Tr.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Tr.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: CL,
            alt: "",
            draggable: !1
          }), (0, Tr.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Cr("plotsGame:maverickName")
          }), null !== pr && (0, Tr.jsx)(SL, {
            onSkip: pr.onSkip
          })]
        }), (0, Tr.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: sr
        })]
      })
    }

    function NL(rr) {
      let {
        className: Lr,
        icon: tr,
        title: pr,
        children: sr
      } = rr;
      return (0, Tr.jsxs)("div", {
        className: yr()("PlotsCard", Lr),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Tr.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Tr.jsx)(er.d, {
            name: tr
          })
        }), (0, Tr.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Tr.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: pr
          }), sr]
        })]
      })
    }

    function yL(rr) {
      let {
        progress: Lr,
        goal: tr
      } = rr;
      const pr = Math.min(Lr, tr);
      return (0, Tr.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Tr.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": tr,
          "aria-valuenow": pr,
          children: (0, Tr.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${pr/tr})`
            }
          })
        }), (0, Tr.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [pr, "/", tr]
        })]
      })
    }

    function qL(rr) {
      let {
        progress: Lr,
        guide: tr
      } = rr;
      const {
        t: pr
      } = (0, Rr.z)(), {
        isTouchScreen: sr
      } = (0, br.q)(["isTouchScreen"]), Kr = Lr.filled < 5;
      return (0, Tr.jsxs)(Tr.Fragment, {
        children: [(Kr || Lr.total - Lr.filled <= 5) && (0, Tr.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Tr.jsx)("div", {
            ref: tr.bindHand,
            className: "PlotsGuideHand",
            children: (0, Tr.jsx)(er.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Tr.jsx)(ar.g, {
          placement: "bottom",
          children: (0, Tr.jsxs)(NL, {
            icon: "hammer",
            title: pr(Hr(Lr.id).displayName.translationKey),
            children: [Kr && (0, Tr.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: sr ? pr("plotsGame:guideBuildTouch") : BL(pr)
            }), (0, Tr.jsx)(yL, {
              progress: Lr.filled,
              goal: Lr.total
            })]
          })
        })]
      })
    }

    function BL(rr) {
      const Lr = Sr.u["alt-fire"][0];
      return "Mouse3" === Lr ? rr("plotsGame:guideBuildRightClick") : rr("plotsGame:guideBuildKeys", {
        key: (0, Sr.m)(Lr)
      })
    }

    function aL() {
      return (0, Tr.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Tr.jsx)(er.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var eL = tr(1429),
      ZL = tr(3939),
      vL = tr(40668),
      wL = tr(40401),
      xL = tr(39103),
      jL = tr(10687),
      gL = tr(10706),
      cL = tr(388),
      lL = tr(40049);
    const fL = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      uL = [...xL.c.blockRemoveActionRoots, ...wL.e, ...jL.f, "Board", "Code Block", "Custom Lobby Block"],
      HL = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let EL = null;

    function YL() {
      return EL ??= function() {
        const rr = FL(),
          Lr = Math.max(...rr.map((rr => Pr.i[rr].id))) + 1,
          tr = new Int32Array(Lr),
          pr = new Int32Array(Lr),
          sr = new Uint8Array(Lr).fill(1),
          Kr = new Uint8Array(Lr),
          Cr = new Uint8Array(Lr),
          br = new Array(Lr).fill("Air"),
          kr = new Map,
          Sr = rr => {
            let Lr = kr.get(rr);
            return void 0 === Lr && (Lr = kr.size + 1, kr.set(rr, Lr)), Lr
          },
          Rr = new Set(uL);
        for (const yr of rr) {
          var Nr;
          const {
            id: rr,
            meta: Lr,
            altActionable: kr,
            canBePlacedOver: qr
          } = Pr.i[yr];
          tr[rr] = Sr(iL(yr));
          const Br = Lr.stairsCorner;
          if (null === Br) pr[rr] = tr[rr];
          else {
            const tr = Br.endsWith("Right");
            pr[rr] = Sr(`${Lr.rootName}|rot${tr?Lr.rot%4+1:Lr.rot}|${Lr.halfblockPlacement}|${Br.replace("Right","Left")}`)
          }
          sr[rr] = qr ? 1 : 0, Kr[rr] = kr || null !== Lr.open || yr in lL.e || Rr.has(Lr.rootName) || void 0 !== (0, wL.g)(Lr.rootName) ? 1 : 0;
          const {
            rootName: ar
          } = Lr;
          Cr[rr] = null !== Lr.open || wL.e.includes(ar) || ar.includes("Bookshelf") || ar.includes("Mailbox") ? 1 : 0, br[rr] = null !== (Nr = (0, vL.g)(rr)) && void 0 !== Nr ? Nr : ar
        }
        return {
          kinds: tr,
          shapes: pr,
          empty: sr,
          inUse: Kr,
          ownAltActionMessage: Cr,
          placingItems: br
        }
      }(), EL
    }

    function FL() {
      return Object.keys(Pr.i).filter((rr => Pr.i[rr].name === rr))
    }

    function iL(rr) {
      var Lr;
      const tr = Pr.i[rr],
        {
          rootName: pr,
          rot: sr
        } = tr.meta,
        [, ...Kr] = (null !== (Lr = tr.rootMetaDesc) && void 0 !== Lr ? Lr : rr).split("|"),
        Cr = Kr.filter((rr => !("meta" === rr || HL.test(rr) || (0, gL.E)(tr) && /^[nesw]+$/.test(rr) || jL.f.includes(pr) && /^[lrud]+$/.test(rr) || cL.O.includes(pr) && /^(left|right)$/.test(rr))));
      return [pr, ...Cr].map((rr => "fenceGate" === tr.model && rr === `rot${sr}` ? "rot" + ((sr - 1) % 2 + 1) : rr)).join("|")
    }

    function nL(rr, Lr) {
      const {
        kinds: tr,
        shapes: pr
      } = YL();
      return tr[rr] === tr[Lr] || pr[rr] === pr[Lr]
    }

    function DL(rr) {
      return 1 === YL().empty[rr]
    }

    function TL(rr) {
      return YL().placingItems[rr]
    }

    function JL(rr) {
      return fL.get(Pr.i[rr].meta.rootName)
    }
    var WL = tr(42038),
      PL = tr(192);
    class oL {
      constructor(rr) {
        this.api = rr, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(rr) {
        const Lr = PL.i.EN;
        this.chunks = [];
        for (let tr = 0; tr < rr.length; tr += 3) {
          const pr = Math.floor(rr[tr] / Lr),
            sr = Math.floor(rr[tr + 1] / Lr),
            Kr = Math.floor(rr[tr + 2] / Lr);
          this.watches(pr, sr, Kr) || this.chunks.push(pr, sr, Kr)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const rr = performance.now();
        if (rr - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = rr;
        let Lr = !1;
        for (let tr = 0; tr < this.chunks.length; tr += 3) {
          const rr = this.api.getChunkVersion(this.chunks[tr], this.chunks[tr + 1], this.chunks[tr + 2]);
          this.versions[tr / 3] !== rr && (this.versions[tr / 3] = rr, Lr = !0)
        }
        return Lr
      }
      watches(rr, Lr, tr) {
        for (let pr = 0; pr < this.chunks.length; pr += 3)
          if (this.chunks[pr] === rr && this.chunks[pr + 1] === Lr && this.chunks[pr + 2] === tr) return !0;
        return !1
      }
    }
    var OL = tr(42029);

    function AL(rr, Lr, tr, pr, sr) {
      if (!rr.isBlockInLoadedChunk(Lr, pr - 6, tr) || !rr.isBlockInLoadedChunk(Lr, pr + 6 + sr, tr) || !rr.canModifyBlockAt(Lr, pr, tr)) return NaN;
      let Kr = pr - 1;
      if (0 !== rr.getBlockId(Lr, Kr, tr)) {
        for (; Kr < pr + 6 && 0 !== rr.getBlockId(Lr, Kr + 1, tr);) Kr++;
        return Kr
      }
      for (; Kr > pr - 6;)
        if (Kr--, 0 !== rr.getBlockId(Lr, Kr, tr)) return Kr;
      return NaN
    }

    function dL(rr, Lr, tr, pr, sr) {
      let Kr = 0;
      for (let Cr = pr + 1; Cr <= pr + sr; Cr++) 0 !== rr.getBlockId(Lr, Cr, tr) && Kr++;
      return Kr
    }

    function IL(rr) {
      const Lr = new Map;
      for (const Cr of rr) {
        var tr;
        if (Number.isNaN(Cr)) return null;
        Lr.set(Cr, (null !== (tr = Lr.get(Cr)) && void 0 !== tr ? tr : 0) + 1)
      }
      let pr = NaN,
        sr = 0;
      for (const [Cr, br] of Lr)(br > sr || br === sr && Cr < pr) && (pr = Cr, sr = br);
      let Kr = 0;
      for (const Cr of rr) Kr += Math.abs(Cr - pr);
      return Kr
    }

    function XL(rr, Lr, tr, pr) {
      const {
        eye: sr,
        forward: Kr,
        tanHalfFovX: Cr,
        tanHalfFovY: br
      } = rr, [kr, Sr] = function(rr) {
        let [Lr, tr, pr] = rr;
        const sr = Math.hypot(Lr, pr),
          [Kr, Cr] = [pr / sr, -Lr / sr];
        return [
          [Kr, 0, Cr],
          [tr * Cr, pr * Kr - Lr * Cr, -tr * Kr]
        ]
      }(Kr), [Rr, Nr] = [Lr * Cr, tr * br], yr = Kr[0] + Rr * kr[0] + Nr * Sr[0], qr = Kr[1] + Nr * Sr[1], Br = Kr[2] + Rr * kr[2] + Nr * Sr[2], ar = (pr - sr[1]) / qr;
      return ar > 0 && ar < 1 / 0 ? [sr[0] + ar * yr, sr[2] + ar * Br] : null
    }
    const ML = "plotsBlueprintPlacementChanged",
      hL = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class mL {
      constructor(rr, Lr) {
        this.api = rr, this.localPlayerId = Lr, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = rr => {
          var Lr, tr, pr, Kr;
          const Cr = null !== (Lr = null === (tr = this.placing) || void 0 === tr ? void 0 : tr.rotation) && void 0 !== Lr ? Lr : 0,
            {
              size: br
            } = Qr(rr, Cr),
            kr = this.api.ZH(this.localPlayerId),
            [Sr, Rr] = null !== (pr = null !== (Kr = function(rr, Lr, tr, pr) {
              const [sr, Kr, Cr] = Lr, [br, kr, Sr] = [Math.floor(tr[0]), Math.floor(tr[1]), Math.floor(tr[2])], Rr = 6 + Math.max(sr, Cr) / 2, [Nr, yr] = [Math.ceil(Rr + sr / 2), Math.ceil(Rr + Cr / 2)], [qr, Br] = [br - Nr, Sr - yr], [ar, er] = [2 * Nr + 1, 2 * yr + 1], Zr = new Float64Array(ar * er), vr = new Uint16Array(ar * er);
              for (let cr = 0; cr < ar; cr++)
                for (let Lr = 0; Lr < er; Lr++) {
                  const tr = AL(rr, qr + cr, Br + Lr, kr, Kr);
                  Zr[cr * er + Lr] = tr, Number.isNaN(tr) || (vr[cr * er + Lr] = dL(rr, qr + cr, Br + Lr, tr, Kr))
                }
              const wr = Math.hypot(pr[0], pr[2]),
                xr = [];
              let jr = null,
                gr = 1 / 0;
              for (let cr = 0; cr + sr <= ar; cr++)
                for (let rr = 0; rr + Cr <= er; rr++) {
                  const [Lr, Kr] = [qr + cr, Br + rr], [kr, Nr] = [Lr + sr / 2 - tr[0], Kr + Cr / 2 - tr[2]], yr = Math.hypot(kr, Nr);
                  if (yr > Rr || br >= Lr - 2 && br < Lr + sr + 2 && Sr >= Kr - 2 && Sr < Kr + Cr + 2) continue;
                  xr.length = 0;
                  let ar = 0;
                  for (let tr = 0; tr < sr; tr++)
                    for (let Lr = 0; Lr < Cr; Lr++) xr.push(Zr[(cr + tr) * er + rr + Lr]), ar += vr[(cr + tr) * er + rr + Lr];
                  const lr = IL(xr);
                  if (null === lr) continue;
                  const fr = yr + 3 * (lr + ar) + (1 - (0 === wr ? 1 : (kr * pr[0] + Nr * pr[2]) / (yr * wr))) / 2 * 6;
                  fr < gr && (gr = fr, jr = [Lr, Kr])
                }
              return jr
            }(this.api, br, kr, this.camera.forward)) && void 0 !== Kr ? Kr : this.cornerOnTarget(br)) && void 0 !== pr ? pr : [Math.floor(kr[0]) + 2, Math.floor(kr[2])];
          this.placing = {
            id: rr,
            rotation: Cr,
            corner: [Sr, this.playerLevel(), Rr],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${sr} preview`)
        }, this.rotate = () => {
          const {
            id: rr,
            rotation: Lr,
            corner: tr
          } = this.placing, sr = pr[(pr.indexOf(Lr) + 1) % pr.length], [Kr, , Cr] = Qr(rr, Lr).size, [br, , kr] = Qr(rr, sr).size;
          this.moveTo(tr[0] + Math.floor(Kr / 2) - Math.floor(br / 2), tr[2] + Math.floor(Cr / 2) - Math.floor(kr / 2), sr)
        }, this.hoverAt = (rr, Lr) => {
          this.placing.hover = [rr, Lr], this.moveCentreTo(this.camera, rr, Lr)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (rr, Lr) => {
          const tr = this.placing,
            {
              eye: pr,
              forward: sr,
              tanHalfFovX: Kr,
              tanHalfFovY: Cr
            } = this.camera,
            br = {
              eye: [pr[0], pr[1], pr[2]],
              forward: [sr[0], sr[1], sr[2]],
              tanHalfFovX: Kr,
              tanHalfFovY: Cr
            },
            kr = tr.corner[1],
            Sr = XL(br, rr, Lr, kr);
          tr.hover = null, tr.drag = Sr && {
            view: br,
            ground: Sr,
            corner: [tr.corner[0], tr.corner[2]],
            level: kr
          }
        }, this.dragTo = (rr, Lr) => {
          const tr = this.placing.drag,
            pr = tr && XL(tr.view, rr, Lr, tr.level);
          null !== tr && null !== pr && this.moveTo(tr.corner[0] + Math.round(pr[0] - tr.ground[0]), tr.corner[1] + Math.round(pr[1] - tr.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const rr = this.view;
          rr.waiting || (rr.blocked ? this.qN({
            ...rr,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const rr = this.placing,
            {
              id: Lr,
              rotation: tr,
              corner: pr
            } = rr;
          this.api.sendCommand(`${sr} place ${Lr} ${pr.join(" ")} ${tr}`), rr.sent = {
            atMs: performance.now(),
            corner: [...pr],
            rotation: tr,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${sr} preview off`))
        }, this.chunkWatch = new oL(rr), this.meshes = new OL.n(rr)
      }
      getView() {
        return this.view
      }
      ON() {
        const rr = this.placing;
        null !== rr && (null !== rr.sent && !rr.sent.timedOut && performance.now() - rr.sent.atMs > 3e3 ? (rr.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(rr) || this.chunkWatch.changed() || this.view.settled !== GL(rr, this.view.blocked)) && this.update())
      }
      afterRender(rr) {
        ! function(rr, Lr) {
          for (let tr = 0; tr < 3; tr++) Lr.eye[tr] = rr.cameraPosition[tr], Lr.forward[tr] = rr.cameraDirection[tr];
          Lr.tanHalfFovX = rr.tanHalfFovX, Lr.tanHalfFovY = rr.tanHalfFovY
        }(rr, this.camera);
        const Lr = this.placing;
        null !== Lr && null !== Lr.hover && this.moveCentreTo(this.camera, Lr.hover[0], Lr.hover[1])
      }
      WN(rr) {
        const Lr = this.placing;
        if (null === Lr || null === Lr.sent || "active" !== rr[0]) return;
        const {
          sent: tr
        } = Lr, [, pr, sr, Kr, Cr, br, kr] = rr;
        sr && pr === Lr.id && kr === tr.rotation && Kr === tr.corner[0] && Cr === tr.corner[1] && br === tr.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(rr) {
        let [Lr, , tr] = rr;
        const pr = this.api.getTargetedBlock();
        if (null === pr) return null;
        const [sr, , Kr] = pr.position;
        return [sr - Math.floor(Lr / 2), Kr - Math.floor(tr / 2)]
      }
      playerLevel() {
        var rr;
        const [Lr, tr, pr] = this.api.ZH(this.localPlayerId);
        if (null !== (rr = this.api.getLocalPlayerMovement()) && void 0 !== rr && rr.onGround) return Math.ceil(tr - .01);
        const [sr, Kr, Cr] = [Math.floor(Lr), Math.floor(tr), Math.floor(pr)];
        for (let br = Kr; br >= Kr - 2; br--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(sr, br, Cr))) return br + 1;
        return Kr
      }
      followPlayerLevel(rr) {
        if (QL(rr)) return !1;
        const Lr = this.playerLevel();
        return Lr !== rr.corner[1] && (rr.corner[1] = Lr, !0)
      }
      moveCentreTo(rr, Lr, tr) {
        const pr = this.placing,
          sr = XL(rr, Lr, tr, pr.corner[1]);
        if (null !== sr) {
          const [rr, , Lr] = Qr(pr.id, pr.rotation).size;
          this.moveTo(Math.round(sr[0] - rr / 2), Math.round(sr[1] - Lr / 2))
        }
      }
      moveTo(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const pr = this.placing;
        if (QL(pr)) return;
        const [sr, Kr, Cr] = pr.corner;
        if (this.centreOnPlot(sr, Cr) && !this.centreOnPlot(rr, Lr, tr))
          if (this.centreOnPlot(rr, Cr, tr)) Lr = Cr;
          else {
            if (!this.centreOnPlot(sr, Lr, tr)) return;
            rr = sr
          } rr === sr && Lr === Cr && tr === pr.rotation || (pr.rotation = tr, pr.corner = [rr, Kr, Lr], pr.moved = !0, pr.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: pr,
          corner: sr
        } = this.placing, [Kr, , Cr] = Qr(pr, tr).size;
        return this.api.canModifyBlockAt(rr + Math.floor(Kr / 2), sr[1], Lr + Math.floor(Cr / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.qN(null)
      }
      update() {
        const {
          id: rr,
          rotation: Lr,
          corner: tr,
          refusals: pr
        } = this.placing, sr = new OL.k, Kr = [];
        let Cr = !1,
          br = 0;
        for (const {
            offset: Nr,
            block: yr
          }
          of Qr(rr, Lr).cells) {
          const [rr, Lr, pr] = [tr[0] + Nr[0], tr[1] + Nr[1], tr[2] + Nr[2]];
          Kr.push(rr, Lr, pr);
          const kr = !this.api.canModifyBlockAt(rr, Lr, pr),
            Sr = this.api.getBlockId(rr, Lr, pr),
            Rr = !DL(Sr) && !nL(this.api.blockNameToBlockId(yr), Sr);
          Cr ||= kr, br += Rr ? 1 : 0, kr || Rr ? sr.add(rr, Lr, pr, OL.e, OL.c) : sr.add(rr, Lr, pr, JL(yr), hL, (0, WL.g)(yr))
        }
        this.chunkWatch.watch(Kr), this.meshes.show(sr.toArray());
        const kr = this.view,
          Sr = QL(this.placing),
          Rr = GL(this.placing, Cr);
        (null === kr || void 0 === kr ? void 0 : kr.id) === rr && kr.blocked === Cr && kr.toClear === br && kr.waiting === Sr && kr.refusals === pr && kr.settled === Rr || this.qN({
          id: rr,
          blocked: Cr,
          toClear: br,
          waiting: Sr,
          refusals: pr,
          settled: Rr
        })
      }
      qN(rr) {
        this.view = rr, cr.l.qN(ML, rr, !0)
      }
    }

    function GL(rr, Lr) {
      let {
        moved: tr,
        stillSinceMs: pr
      } = rr;
      return !Lr && performance.now() - pr >= (tr ? 1500 : 6e3)
    }

    function QL(rr) {
      let {
        sent: Lr
      } = rr;
      return null !== Lr && !Lr.timedOut
    }
    var VL = tr(5684);
    class zL {
      constructor(rr) {
        this.placement = rr, this.press = null
      }
      down(rr) {
        if (null !== this.press) return !1;
        const {
          id: Lr,
          mouse: tr,
          x: pr,
          y: sr,
          atMs: Kr
        } = rr;
        return this.press = {
          id: Lr,
          mouse: tr,
          x: pr,
          y: sr,
          atMs: Kr,
          moved: !1
        }, tr || this.placement.beginDrag(rr.ndcX, rr.ndcY), !0
      }
      move(rr) {
        const Lr = this.press;
        null !== Lr && Lr.id === rr.id && (Lr.moved ||= Math.hypot(rr.x - Lr.x, rr.y - Lr.y) > 8), rr.mouse ? this.placement.hoverAt(rr.ndcX, rr.ndcY) : (null === Lr || void 0 === Lr ? void 0 : Lr.id) === rr.id && this.placement.dragTo(rr.ndcX, rr.ndcY)
      }
      up(rr) {
        const Lr = this.press;
        (null === Lr || void 0 === Lr ? void 0 : Lr.id) === rr.id && (this.move(rr), this.end(), !Lr.moved && (Lr.mouse || rr.atMs - Lr.atMs <= 250) && this.placement.tap())
      }
      cancel(rr) {
        var Lr;
        (null === (Lr = this.press) || void 0 === Lr ? void 0 : Lr.id) === rr && this.end()
      }
      leave(rr) {
        let {
          id: Lr,
          mouse: tr
        } = rr;
        tr && this.placement.endHover(), this.cancel(Lr)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const UL = "PlotsPlacementLayer";

    function rt(rr) {
      let {
        placement: Lr
      } = rr;
      return null === (0, kr.g)(ML, Lr.getView()) ? null : (0, Tr.jsx)(Lt, {
        placement: Lr
      })
    }

    function Lt(rr) {
      let {
        placement: Lr
      } = rr;
      (0, VL.d)(!0, !0, UL);
      const tr = (0, Kr.useMemo)((() => new zL(Lr)), [Lr]);
      return (0, Tr.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: rr => {
          "mouse" === rr.pointerType && 0 !== rr.button || !tr.down(tt(rr)) || rr.currentTarget.setPointerCapture(rr.pointerId)
        },
        onPointerMove: rr => {
          tr.move(tt(rr))
        },
        onPointerUp: rr => {
          tr.up(tt(rr))
        },
        onPointerCancel: rr => {
          tr.cancel(rr.pointerId)
        },
        onLostPointerCapture: rr => {
          tr.cancel(rr.pointerId)
        },
        onPointerLeave: rr => {
          tr.leave(tt(rr))
        },
        "aria-hidden": !0
      })
    }

    function tt(rr) {
      const {
        left: Lr,
        top: tr,
        width: pr,
        height: sr
      } = rr.currentTarget.getBoundingClientRect();
      return {
        id: rr.pointerId,
        mouse: "mouse" === rr.pointerType,
        x: rr.clientX,
        y: rr.clientY,
        ndcX: (rr.clientX - Lr) / pr * 2 - 1,
        ndcY: 1 - (rr.clientY - tr) / sr * 2,
        atMs: rr.timeStamp
      }
    }

    function pt() {
      return (0, eL.p)().some((rr => rr !== eL.d && rr !== UL))
    }
    const st = 2500;

    function Kt(rr) {
      let {
        hud: Lr,
        guide: tr,
        tracker: pr,
        placement: sr,
        children: Cr
      } = rr;
      const {
        t: Nr
      } = (0, Rr.z)(), {
        isTouchScreen: yr
      } = (0, br.q)(["isTouchScreen"]), qr = (0, kr.g)(tL, Lr.getGuide()), Br = (0, kr.g)(LL, Lr.getPlot()), ar = (0, kr.g)(Vr, pr.get()), er = function(rr) {
        const {
          openInGameMenuName: Lr,
          openEverythingMenuName: tr,
          loadingOverlayVisible: pr
        } = (0, br.q)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), sr = (0, ZL.d)(), [Cr, Sr] = (0, Kr.useState)(pt);
        (0, Kr.useEffect)((() => {
          const rr = () => {
            Sr(pt())
          };
          rr();
          const Lr = (0, eL.n)(rr),
            tr = (0, eL.k)(rr);
          return () => {
            Lr(), tr()
          }
        }), []);
        const Rr = (0, kr.g)(ML, rr.getView()),
          Nr = "clientGame" === Lr;
        return {
          hudHidden: sr || pr,
          journalOpen: Nr,
          covered: Cr || null !== tr || null !== Lr && !Nr,
          placing: null === Rr ? null : Rr.settled ? "placeBuild" : "placeSpot"
        }
      }(sr), Zr = function(rr, Lr, tr) {
        return "none" === rr[0] || tr.hudHidden || tr.journalOpen || tr.covered ? null : null !== tr.placing ? tr.placing : null !== Lr ? "build" : "choose" === rr[1] ? "openJournal" : null
      }(qr, null === ar ? null : ar.id, er), vr = function() {
        const [rr, Lr] = (0, Kr.useState)(null), [tr, pr] = (0, Kr.useState)(!1);
        return (0, kr.d)(pL, (() => {
          Lr(performance.now())
        })), (0, Kr.useEffect)((() => {
          if (null === rr) return;
          const Lr = window.setTimeout((() => {
              pr(!0)
            }), st),
            tr = window.setTimeout((() => {
              pr(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Lr), window.clearTimeout(tr)
          }
        }), [rr]), tr
      }() && !er.hudHidden && !er.covered && !er.journalOpen && null === er.placing, [wr, xr] = (0, Kr.useState)(!1);
      (0, Kr.useEffect)((() => {
        er.journalOpen && xr(!0)
      }), [er.journalOpen]);
      const [jr, cr] = (0, Kr.useState)(null), [lr, fr] = (0, Kr.useState)(null), [ur, Hr] = (0, Kr.useState)(null), Er = (0, Kr.useMemo)((() => ({
        hint: Zr,
        journalRef: cr,
        placementCardRef: fr,
        buildRef: Hr
      })), [Zr]), Yr = "plot" === Br[0] && "own" === Br[5], Fr = yr && !wr && Yr ? {
        onSkip: tr.skip
      } : null;
      return (0, Tr.jsxs)(gr.Provider, {
        value: Er,
        children: [Cr, "openJournal" === Zr && null !== jr && (0, Tr.jsx)(RL, {
          target: jr,
          placement: "left",
          spotlight: Fr,
          children: yr ? Nr("plotsGame:guideOpenJournal") : Nr("plotsGame:guideOpenJournalKeys", {
            key: (0, Sr.m)(Jr)
          })
        }), "placeSpot" === Zr && null !== lr && (0, Tr.jsxs)(Tr.Fragment, {
          children: [yr && (0, Tr.jsx)(aL, {}), (0, Tr.jsx)(RL, {
            target: lr,
            placement: "top",
            children: Nr(yr ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Zr && null !== ur && null !== lr && (0, Tr.jsx)(RL, {
          target: yr ? ur : lr,
          placement: "top",
          children: Nr(yr ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Zr && null !== ar && (0, Tr.jsx)(qL, {
          progress: ar,
          guide: tr
        }), vr && null !== jr && (0, Tr.jsx)(RL, {
          target: jr,
          placement: "left",
          children: Nr("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Ct = tr(40768),
      bt = tr(40773);
    class kt {
      constructor(rr, Lr, tr) {
        this.api = rr, this.localPlayerId = Lr, this.nextCell = tr, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = rr => {
          this.hand = rr
        }
      }
      afterRender(rr) {
        const Lr = this.hand;
        if (null === Lr) return;
        const tr = this.nextCell.get();
        if (null === tr) return void(0, Ct.c)(Lr, !0);
        const pr = (0, bt.d)(Lr, rr, this.api.getPositionView(this.localPlayerId), tr, 1, 40);
        null !== pr && (0, Ct.b)(Lr, Math.round(100 * pr.x) / 100, Math.round(100 * pr.y) / 100)
      }
    }
    var St = tr(1678),
      Rt = tr(5671),
      Nt = tr(848);
    const yt = {
        farm_hut: tr.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: tr.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: tr.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: tr.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: tr.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: tr.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: tr.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: tr.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: tr.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: tr.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: tr.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: tr.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      qt = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Bt = ["market_stand", "rusticHome_tent", "farm_hut"].map((rr => ({
        id: rr,
        blocks: Qr(rr, 0).cells.length
      }))).sort(((rr, Lr) => rr.blocks - Lr.blocks)).map(((rr, Lr) => ({
        ...rr,
        effortKey: qt[Lr]
      })));

    function et(rr) {
      let {
        onBuild: Lr
      } = rr;
      const {
        t: tr
      } = (0, Rr.z)();
      return (0, Tr.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Tr.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Tr.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: tr("plotsGame:guidePickTitle")
          }), (0, Tr.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Tr.jsx)("img", {
              src: CL,
              alt: "",
              draggable: !1
            }), tr("plotsGame:guidePickNote")]
          }), (0, Tr.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Bt.map((rr => {
              let {
                id: pr,
                blocks: sr,
                effortKey: Kr
              } = rr;
              return (0, Tr.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Tr.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Lr(pr)
                  },
                  children: (0, Tr.jsx)("img", {
                    src: yt[pr],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Tr.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Tr.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Tr.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: tr(Hr(pr).displayName.translationKey)
                    }), (0, Tr.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: tr(Kr)
                    }), (0, Tr.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: tr("plotsGame:journalBlocks", {
                        blocks: String(sr)
                      })
                    })]
                  }), (0, Tr.jsx)(St.j, {
                    onClick: () => {
                      Lr(pr)
                    },
                    children: tr("plotsGame:placementBuild")
                  })]
                })]
              }, pr)
            }))
          })]
        })
      })
    }

    function Zt(rr) {
      let {
        direction: Lr,
        disabled: tr,
        onTurn: pr
      } = rr;
      const {
        t: sr
      } = (0, Rr.z)();
      return (0, Tr.jsx)("div", {
        className: yr()("PlotsJournalArrow", Lr),
        children: (0, Tr.jsx)(St.d, {
          disabled: tr,
          ariaLabel: sr("Forward" === Lr ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            pr(Lr)
          },
          children: (0, Tr.jsx)(er.d, {
            name: "angle-up"
          })
        })
      })
    }
    const vt = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function wt(rr) {
      let {
        page: Lr,
        building: tr,
        onBuild: pr,
        onPutAway: sr
      } = rr;
      const {
        t: Kr
      } = (0, Rr.z)(), {
        displayName: Cr,
        tier: br
      } = Hr(Lr.id), kr = Qr(Lr.id, 0).cells.length, Sr = "locked" === Lr.state, Nr = tr ? St.d : St.j;
      return (0, Tr.jsxs)("article", {
        className: yr()("PlotsJournalPage", {
          Locked: Sr
        }),
        children: [(0, Tr.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Kr(Cr.translationKey)
        }), (0, Tr.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Kr(vt[br]), " \xb7 ", Kr("plotsGame:journalBlocks", {
            blocks: String(kr)
          })]
        }), (0, Tr.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [ur.map((rr => (0, Tr.jsx)("img", {
            className: yr()({
              Shown: rr === Lr.id
            }),
            src: yt[rr],
            alt: "",
            draggable: !1
          }, rr))), "completed" === Lr.state && (0, Tr.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Kr("plotsGame:journalBuilt")
          }), Sr && (0, Tr.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Tr.jsx)(er.d, {
              name: "lock"
            })
          })]
        }), null !== Lr.note && (0, Tr.jsx)("p", {
          className: "PlotsJournalNote",
          children: Kr(Lr.note)
        }), (0, Tr.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Lr.state && (0, Tr.jsx)("p", {
            className: "PlotsJournalHint",
            children: Kr("plotsGame:journalLocked", {
              name: Kr(Hr(Lr.unlockedBy).displayName.translationKey)
            })
          }), Lr.active && (0, Tr.jsxs)(Tr.Fragment, {
            children: [(0, Tr.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Kr("plotsGame:journalBuilding")
            }), (0, Tr.jsx)(St.e, {
              onClick: sr,
              children: Kr("plotsGame:journalPutAway")
            })]
          }), !Sr && !Lr.active && (0, Tr.jsx)(Nr, {
            onClick: () => {
              pr(Lr.id)
            },
            children: Kr("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function xt(rr) {
      let {
        className: Lr,
        page: tr,
        hidden: pr,
        building: sr,
        journal: Kr
      } = rr;
      return (0, Tr.jsxs)("div", {
        ref: rr => {
          null !== rr && (rr.inert = pr)
        },
        className: yr()("PlotsJournalSide", Lr),
        children: [void 0 !== tr && (0, Tr.jsx)(wt, {
          page: tr,
          building: sr,
          onBuild: Kr.build,
          onPutAway: Kr.putAway
        }), void 0 === tr && (0, Tr.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var jt = tr(2203);

    function gt(rr) {
      return Math.cos((0, jt.n)(rr))
    }

    function ct(rr) {
      return (0, jt.B)(Math.acos(cL.d.clamp(rr, -1, 1)))
    }

    function lt(rr, Lr, tr, pr, sr) {
      const Kr = Math.abs(Lr - rr),
        Cr = (0, jt.B)(sr / (tr * Math.abs(Math.sin((0, jt.n)(rr))))),
        br = 450 * Math.min(1, Kr / pr),
        kr = Cr > 0 ? 3 * Kr / Cr : 1 / 0;
      return Math.round(Math.max(120, Math.min(br, kr)))
    }
    class ft {
      constructor() {
        this.samples = []
      }
      add(rr, Lr) {
        for (this.samples.push({
            x: rr,
            at: Lr
          }); Lr - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const rr = this.samples[0],
          Lr = this.samples[this.samples.length - 1];
        return Lr.at > rr.at ? (Lr.x - rr.x) / (Lr.at - rr.at) : 0
      }
    }
    var ut = tr(4648);

    function Ht(rr) {
      return ct(new DOMMatrixReadOnly(getComputedStyle(rr).transform).m11)
    }

    function Et(rr, Lr) {
      rr.style.transform = `rotateY(${-Lr}deg)`, rr.classList.add("Turning")
    }

    function Yt(rr, Lr, tr) {
      const [pr, sr] = (0, Kr.useState)(tr), Cr = (0, Kr.useRef)(null), br = (0, Kr.useRef)(null), kr = (0, Kr.useRef)({
        Forward: null,
        Back: null
      }), Sr = Lr ? 2 : 1, Rr = Lr ? 180 : 90, Nr = pr - pr % Sr, yr = Nr > 0, qr = Nr + Sr < rr, Br = (0, Kr.useCallback)((() => {
        const rr = br.current;
        return null === rr ? Nr : (br.current = null, rr.animation.cancel(), (Lr = kr.current[rr.direction]).style.transform = "", Lr.classList.remove("Turning"), null === rr.next ? Nr : (sr(rr.next), rr.next));
        var Lr
      }), [Nr]), ar = (0, Kr.useCallback)(((rr, Lr, tr, pr) => {
        const sr = kr.current[rr],
          Kr = Ht(sr),
          Cr = Lr === ("Forward" === rr) ? Rr : 0;
        Et(sr, Cr);
        const Nr = sr.animate([{
          transform: `rotateY(${-Kr}deg)`
        }, {
          transform: `rotateY(${-Cr}deg)`
        }], {
          duration: (0, ut.e)() ? 0 : lt(Kr, Cr, sr.offsetWidth, Rr, Cr > Kr ? -tr : tr),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        br.current = {
          direction: rr,
          animation: Nr,
          next: Lr ? pr + ("Forward" === rr ? Sr : -Sr) : null
        }, Nr.onfinish = () => {
          var rr;
          (null === (rr = br.current) || void 0 === rr ? void 0 : rr.animation) === Nr && Br()
        }
      }), [Sr, Rr, Br]), er = (0, Kr.useCallback)((Lr => {
        if (null !== Cr.current) return;
        const tr = Br();
        ("Forward" === Lr ? tr + Sr < rr : tr > 0) && ar(Lr, !0, 0, tr)
      }), [Br, ar, Sr, rr]);
      (0, Kr.useEffect)((() => () => {
        var rr;
        null === (rr = br.current) || void 0 === rr || rr.animation.cancel()
      }), []), (0, Kr.useEffect)((() => {
        const rr = rr => {
          var Lr;
          rr.pointerId !== (null === (Lr = Cr.current) || void 0 === Lr ? void 0 : Lr.pointerId) || Cr.current.following || (Cr.current = null)
        };
        return window.addEventListener("pointerup", rr), () => {
          window.removeEventListener("pointerup", rr)
        }
      }), []);
      const Zr = (rr, Lr, tr) => {
          const pr = function(rr, Lr, tr, pr) {
            return (rr < 0 ? tr : pr) ? cL.d.clampAbs(rr, Lr) : Math.sign(rr) * Lr * (1 - 1 / (.55 * Math.abs(rr) / Lr + 1))
          }(rr.base + tr, Sr * rr.width, qr, yr);
          return "Forward" === Lr ? Math.min(pr, 0) : Math.max(pr, 0)
        },
        vr = (rr, Lr) => {
          const tr = Cr.current;
          if (Cr.current = null, null === tr.direction) return;
          tr.speed.add(rr, Lr);
          const pr = tr.speed.get(),
            sr = Zr(tr, tr.direction, rr - tr.x);
          ar(tr.direction, null !== function(rr, Lr, tr, pr, sr) {
            if (Math.abs(Lr) >= .3 ? Math.sign(Lr) !== Math.sign(rr) : Math.abs(rr) < .5 * tr) return null;
            const Kr = rr < 0 ? "Forward" : "Back";
            return ("Forward" === Kr ? pr : sr) ? Kr : null
          }(sr, pr, Sr * tr.width, qr, yr), pr, Nr)
        },
        wr = {
          onPointerDown: rr => {
            var Lr;
            if (!rr.isPrimary || 0 !== rr.button || null !== br.current && null !== rr.target.closest("button")) return;
            const tr = new ft;
            tr.add(rr.clientX, rr.timeStamp);
            const pr = kr.current.Forward.offsetWidth,
              sr = br.current;
            br.current = null;
            let Kr = 0;
            if (null !== sr) {
              const Lr = kr.current[sr.direction],
                tr = Ht(Lr);
              sr.animation.cancel(), Et(Lr, tr), Kr = function(rr, Lr, tr, pr) {
                return (rr < 0 ? tr : pr) ? rr : Math.sign(rr) * Lr * (1 / (1 - Math.min(Math.abs(rr) / Lr, .99)) - 1) / .55
              }(function(rr, Lr, tr, pr) {
                return tr * (gt(Lr) - gt("Forward" === rr ? 0 : pr))
              }(sr.direction, tr, pr, Rr), Sr * pr, qr, yr), rr.currentTarget.setPointerCapture(rr.pointerId)
            }
            Cr.current = {
              pointerId: rr.pointerId,
              x: rr.clientX,
              y: rr.clientY,
              base: Kr,
              width: pr,
              following: null !== sr,
              direction: null !== (Lr = null === sr || void 0 === sr ? void 0 : sr.direction) && void 0 !== Lr ? Lr : null,
              speed: tr
            }
          },
          onPointerMove: rr => {
            const Lr = Cr.current;
            if (null === Lr || rr.pointerId !== Lr.pointerId) return;
            if (0 === rr.buttons) return void vr(rr.clientX, rr.timeStamp);
            const tr = rr.clientX - Lr.x;
            !Lr.following && function(rr, Lr) {
              return Math.abs(rr) > 8 && Math.abs(rr) > Math.abs(Lr)
            }(tr, rr.clientY - Lr.y) && (Lr.following = !0, Lr.direction = tr < 0 ? "Forward" : "Back", rr.currentTarget.setPointerCapture(rr.pointerId)), null !== Lr.direction && (Lr.speed.add(rr.clientX, rr.timeStamp), Et(kr.current[Lr.direction], function(rr, Lr, tr, pr) {
              const sr = tr * gt("Forward" === rr ? 0 : pr) + Lr;
              return cL.d.clamp(ct(sr / tr), 0, pr)
            }(Lr.direction, Zr(Lr, Lr.direction, tr), Lr.width, Rr)))
          },
          onPointerUp: rr => {
            var Lr;
            rr.pointerId === (null === (Lr = Cr.current) || void 0 === Lr ? void 0 : Lr.pointerId) && vr(rr.clientX, rr.timeStamp)
          },
          onPointerCancel: rr => {
            const Lr = Cr.current;
            rr.pointerId === (null === Lr || void 0 === Lr ? void 0 : Lr.pointerId) && (Cr.current = null, null !== Lr.direction && ar(Lr.direction, !1, 0, Nr))
          }
        };
      return {
        first: Nr,
        step: Sr,
        canGoBack: yr,
        canGoForward: qr,
        turnPage: er,
        leaves: kr,
        pagesHandlers: wr
      }
    }

    function Ft(rr, Lr) {
      return rr > Lr && rr >= 600
    }

    function it(rr) {
      let {
        journal: Lr,
        hud: tr,
        guide: pr
      } = rr;
      const {
        t: sr
      } = (0, Rr.z)(), br = (0, kr.g)(nr, Lr.getPages()), Sr = (0, kr.g)(tL, tr.getGuide()), Nr = br.find((rr => rr.active)), qr = (Br = Sr, ar = void 0 === Nr ? null : Nr.id, "active" === Br[0] && null === ar);
      var Br, ar;
      const er = (0, Nt.j)(Ft),
        {
          first: Zr,
          step: vr,
          canGoBack: jr,
          canGoForward: gr,
          turnPage: cr,
          leaves: lr,
          pagesHandlers: fr
        } = Yt(br.length, er, (() => function(rr) {
          const Lr = rr.findIndex((rr => rr.active));
          return -1 !== Lr ? Lr : Math.max(0, rr.findIndex((rr => "open" === rr.state)))
        }(br)));
      (0, Kr.useEffect)((() => {
        Lr.onOpened()
      }), [Lr]), (0, wr.e)((rr => !qr && ("ArrowLeft" === rr.code || "ArrowRight" === rr.code) && !(0, xr.isTypingInInput)()), (rr => {
        rr.stopPropagation(), cr("ArrowLeft" === rr.code ? "Back" : "Forward")
      }));
      const ur = void 0 !== Nr,
        Hr = (rr, tr, pr) => (0, Tr.jsx)(xt, {
          className: rr,
          page: tr >= 0 && tr < br.length ? br[tr] : void 0,
          hidden: pr,
          building: ur,
          journal: Lr
        });
      return (0, Tr.jsx)(Rt.d, {
        close: Cr.l,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, Tr.jsxs)("section", {
          className: yr()("PlotsJournal", {
            Spread: er
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": sr("plotsGame:journalTitle"),
          children: [(0, Tr.jsx)(St.i, {
            className: "PlotsJournalClose",
            onClick: Cr.l
          }), "active" === Sr[0] && (0, Tr.jsx)(SL, {
            className: "PlotsJournalGuideSkip",
            onSkip: pr.skip
          }), qr && (0, Tr.jsx)(et, {
            onBuild: Lr.build
          }), !qr && (0, Tr.jsx)(Zt, {
            direction: "Back",
            disabled: !jr,
            onTurn: cr
          }), (0, Tr.jsx)("div", {
            hidden: qr,
            className: "PlotsJournalBookPages",
            ...fr,
            children: (0, Tr.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [er && Hr("Left", Zr - 2, !0), Hr("Right", Zr + 2 * vr - 1, !0), (0, Tr.jsxs)("div", {
                ref: rr => {
                  lr.current.Back = rr
                },
                className: "PlotsJournalLeaf Back",
                children: [Hr("Recto", Zr - 1, !0), er && Hr("Verso", Zr, !1)]
              }), (0, Tr.jsxs)("div", {
                ref: rr => {
                  lr.current.Forward = rr
                },
                className: "PlotsJournalLeaf Forward",
                children: [Hr("Recto", Zr + vr - 1, !1), er && Hr("Verso", Zr + vr, !0)]
              })]
            })
          }), !qr && (0, Tr.jsx)(Zt, {
            direction: "Forward",
            disabled: !gr,
            onTurn: cr
          })]
        })
      })
    }

    function nt(rr, Lr, tr, pr, sr) {
      const Kr = Math.hypot(...Lr.dir);
      if (!Number.isFinite(Kr) || 0 === Kr) return -1;
      const {
        from: Cr,
        reach: br,
        solid: kr
      } = Lr, Sr = [Lr.dir[0] / Kr, Lr.dir[1] / Kr, Lr.dir[2] / Kr], Rr = null === kr ? br : Math.min(br, function(rr, Lr, tr) {
        const pr = Dt(rr, Lr, tr);
        if (pr !== 1 / 0) return pr;
        return (tr[0] + .5 - rr[0]) * Lr[0] + (tr[1] + .5 - rr[1]) * Lr[1] + (tr[2] + .5 - rr[2]) * Lr[2]
      }(Cr, Sr, kr) + .75);
      let Nr = -1,
        yr = 1 / 0,
        qr = 1 / 0;
      for (let Br = 0; Br < rr.length; Br += 4) {
        const Lr = [rr[Br], rr[Br + 1], rr[Br + 2]],
          Kr = sr(Br) ? br : Rr;
        let kr = -1,
          ar = Dt(Cr, Sr, Lr);
        if (ar > Kr) {
          const rr = [Lr[0] + .5 - Cr[0], Lr[1] + .5 - Cr[1], Lr[2] + .5 - Cr[2]];
          if (ar = rr[0] * Sr[0] + rr[1] * Sr[1] + rr[2] * Sr[2], ar <= 0 || ar > Kr) continue;
          if (kr = Math.hypot(rr[0] - ar * Sr[0], rr[1] - ar * Sr[1], rr[2] - ar * Sr[2]), kr > .7 || !pr(Br)) continue
        }(kr < yr || kr === yr && ar < qr) && tr(Br) && (Nr = Br, yr = kr, qr = ar)
      }
      return Nr
    }

    function Dt(rr, Lr, tr) {
      let pr = 0,
        sr = 1 / 0;
      for (let Kr = 0; Kr < 3; Kr++) {
        const Cr = tr[Kr] - rr[Kr];
        if (0 === Lr[Kr]) {
          if (Cr > 0 || Cr + 1 < 0) return 1 / 0;
          continue
        }
        const br = Cr / Lr[Kr],
          kr = (Cr + 1) / Lr[Kr];
        pr = Math.max(pr, Math.min(br, kr)), sr = Math.min(sr, Math.max(br, kr))
      }
      return pr <= sr ? pr : 1 / 0
    }
    var Tt = tr(39074),
      Jt = tr(40288),
      Wt = tr(40800);
    const Pt = [1, 1, 1];
    class ot {
      constructor(rr) {
        this.api = rr, this.meshes = null, this.shown = null
      }
      show(rr) {
        if (!(0, Tt.i)(rr, this.shown))
          if (this.shown = null === rr ? null : [rr[0], rr[1], rr[2]], null !== this.meshes)
            for (const Lr of this.meshes) this.api.setGameMesh(Lr, null === rr ? {
              visible: !1
            } : {
              anchor: rr,
              visible: !0
            });
          else if (null !== rr) {
          const Lr = [Jt.i, Jt.i, Jt.i, 0, 0, 0];
          this.meshes = [this.build([Lr], Jt.m, rr), this.build((0, Jt.e)(), Jt.s, rr)]
        }
      }
      dispose() {
        for (const Lr of null !== (rr = this.meshes) && void 0 !== rr ? rr : []) {
          var rr;
          this.api.disposeGameMesh(Lr)
        }
        this.meshes = null, this.shown = null
      }
      build(rr, Lr, tr) {
        const pr = [],
          sr = [];
        for (const [Kr, Cr, br, kr, Sr, Rr] of rr)(0, Wt.g)(pr, sr, [kr + .5, Sr + .5, Rr + .5], [Kr, Cr, br]);
        return this.api.createGameMesh({
          positions: pr,
          indices: sr
        }, {
          rgb: Pt,
          alpha: Lr,
          onTop: !0
        }, tr)
      }
    }

    function Ot(rr, Lr) {
      const tr = PL.i.wZ / 2;
      return rr[0] < Lr[0] + tr && rr[0] + 1 > Lr[0] - tr && rr[1] < Lr[1] + PL.i.xZ && rr[1] + 1 > Lr[1] && rr[2] < Lr[2] + tr && rr[2] + 1 > Lr[2] - tr
    }

    function At(rr, Lr) {
      return rr.getClientOption(Lr, "blockReach") + 1
    }
    class dt {
      constructor(rr, Lr, tr) {
        this.api = rr, this.localPlayerId = Lr, this.foreseen = tr, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(rr) {
        this.cells = rr
      }
      playerMoved() {
        return It(this.api.getPositionView(this.localPlayerId)).some(((rr, Lr) => rr !== this.playerCells[Lr]))
      }
      iq(rr) {
        const Lr = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...It(Lr)), this.next = this.pickFrom(null === rr ? [Lr[0], Lr[1] + 1, Lr[2]] : (0, Tt.e)(rr), (() => !1)), this.next
      }
      pickFrom(rr, Lr) {
        const tr = this.api.getPositionView(this.localPlayerId),
          pr = [tr[0], tr[1] + PL.i.xZ * PL.i.playerEyeToHeightRatio, tr[2]],
          sr = At(this.api, this.localPlayerId),
          {
            cells: Kr
          } = this,
          Cr = rr => [Kr[rr], Kr[rr + 1], Kr[rr + 2]],
          br = function(rr, Lr, tr, pr, sr, Kr) {
            let Cr = -1,
              br = -1,
              kr = 1 / 0;
            for (let Sr = 0; Sr < rr.length; Sr += Lr) {
              const Lr = (Kr(Sr) ? 2 : 0) + (pr(Sr) ? 1 : 0);
              if (Lr < br || sr(Sr)) continue;
              const Rr = (rr[Sr] + .5 - tr[0]) ** 2 + (rr[Sr + 1] + .5 - tr[1]) ** 2 + (rr[Sr + 2] + .5 - tr[2]) ** 2;
              (Lr > br || Rr < kr) && (Cr = Sr, br = Lr, kr = Rr)
            }
            return Cr
          }(Kr, 4, rr, (rr => 1 === Kr[rr + 3]), (rr => {
            const pr = Cr(rr);
            return Ot(pr, tr) || this.foreseen.has(pr.join()) || Lr(pr)
          }), (rr => function(rr, Lr, tr) {
            return (Lr[0] + .5 - rr[0]) ** 2 + (Lr[1] + .5 - rr[1]) ** 2 + (Lr[2] + .5 - rr[2]) ** 2 <= tr ** 2
          }(pr, Cr(rr), sr)));
        return -1 === br ? null : Cr(br)
      }
    }

    function It(rr) {
      let [Lr, tr, pr] = rr;
      const sr = PL.i.wZ / 2;
      return [Math.floor(Lr), Math.floor(tr), Math.floor(pr), Math.floor(Lr - sr), Math.floor(Lr + sr), Math.floor(tr + PL.i.xZ), Math.floor(pr - sr), Math.floor(pr + sr)]
    }
    class Xt {
      constructor(rr, Lr, tr) {
        this.api = rr, this.localPlayerId = Lr, this.pickNext = tr, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(rr) {
        const [Lr, , tr] = rr.cameraDirection, pr = Math.hypot(Lr, tr);
        pr > .001 && (this.heading = [Lr / pr, tr / pr])
      }
      tapped(rr, Lr, tr) {
        const pr = At(this.api, this.localPlayerId),
          {
            origin: sr,
            direction: Kr
          } = this.api.getActionRay(),
          Cr = [...sr],
          br = [
            [Cr, [Cr[0] + Kr[0] * pr, Cr[1] + Kr[1] * pr, Cr[2] + Kr[2] * pr]]
          ];
        null !== rr && br.push([Cr, (0, Tt.e)(rr)]), this.tap = {
          lines: br,
          next: Lr,
          ms: tr
        }
      }
      filled(rr, Lr) {
        this.tap = null, this.turnFrom(rr, Lr), this.retry(Lr)
      }
      arrived(rr, Lr) {
        const {
          tap: tr
        } = this;
        if (null === tr || Lr - tr.ms > 1500) return null;
        const pr = (0, Tt.e)(rr);
        return (0, Tt.i)(tr.next, rr) || tr.lines.some((rr => {
          let [Lr, tr] = rr;
          return function(rr, Lr, tr) {
            const pr = [tr[0] - Lr[0], tr[1] - Lr[1], tr[2] - Lr[2]],
              sr = [rr[0] - Lr[0], rr[1] - Lr[1], rr[2] - Lr[2]],
              Kr = pr[0] ** 2 + pr[1] ** 2 + pr[2] ** 2,
              Cr = 0 === Kr ? 0 : Math.min(1, Math.max(0, (sr[0] * pr[0] + sr[1] * pr[1] + sr[2] * pr[2]) / Kr));
            return Math.hypot(sr[0] - pr[0] * Cr, sr[1] - pr[1] * Cr, sr[2] - pr[2] * Cr)
          }(pr, Lr, tr) <= .9
        })) ? (this.tap = null, this.turnFrom(rr, Lr), tr.ms) : null
      }
      turnFrom(rr, Lr) {
        this.pending = {
          from: rr,
          ms: Lr,
          turnMs: Math.max(50, Math.min(250, Lr - this.lastFillMs))
        }, this.lastFillMs = Lr
      }
      retry(rr) {
        const {
          pending: Lr
        } = this;
        if (null === Lr) return;
        if (rr - Lr.ms > 1500) return void(this.pending = null);
        const tr = this.pickNext((0, Tt.e)(Lr.from), (rr => (0, Tt.i)(rr, Lr.from)));
        if (null === tr) return;
        this.pending = null;
        const {
          turning: pr
        } = this;
        if (null !== pr && rr < pr.endMs && (0, Tt.i)(pr.to, tr)) return;
        const sr = this.api.getActionRay().origin,
          Kr = [tr[0] + .5 - sr[0], tr[1] + .5 - sr[1], tr[2] + .5 - sr[2]],
          Cr = Math.hypot(Kr[0], Kr[2]);
        if (Cr < .3) {
          const rr = Math.max(Cr, .001);
          Kr[0] = this.heading[0] * rr, Kr[2] = this.heading[1] * rr
        }
        this.api.turnCamera(Kr, Lr.turnMs), this.turning = {
          to: tr,
          endMs: rr + Lr.turnMs
        }
      }
    }
    class Mt {
      constructor(rr, Lr, tr, pr) {
        this.api = rr, this.localPlayerId = Lr, this.juice = tr, this.tracker = pr, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new oL(rr), this.meshes = new OL.n(rr), this.outline = new ot(rr), this.nextCell = new dt(rr, Lr, this.foreseen), this.turn = new Xt(rr, Lr, ((rr, Lr) => this.nextCell.pickFrom(rr, Lr)))
      }
      WN(rr) {
        const Lr = "active" === rr[0] ? `${rr[1]}|${rr[3]}|${rr[4]}|${rr[5]}|${rr[6]}` : "";
        if ("active" !== rr[0]) "built" === rr[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , tr, pr, sr, Kr] = rr;
          Lr !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = tr) : tr === this.layerY ? this.burstUnlisted(pr) : tr > this.layerY && this.finishLayer(tr), this.layerY = tr, this.layerCells.has(tr) || this.layerCells.set(tr, pr.filter(ht)), this.ghostCells = pr, this.palette = sr, this.occupiedCells = Kr
        }
        Lr !== this.blueprint && (this.tracker.show("active" === rr[0] && rr[2] ? {
          id: rr[1],
          y: rr[4]
        } : null), this.blueprint = Lr, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((rr => this.api.blockNameToBlockId(rr))), this.chunkWatch.watch([...this.ghostCells.filter(ht), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(rr) {
        this.burstUnlisted([]), rr > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = rr)
      }
      ON() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const rr = performance.now();
        let Lr = !1;
        for (const [pr, sr] of this.foreseen) {
          var tr;
          if (rr - sr > 1e3) this.foreseen.delete(pr), Lr = !0, (null === (tr = this.lastFilled) || void 0 === tr ? void 0 : tr.join()) === pr && (this.lastFilled = this.lastSeenFilled)
        }(Lr || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(rr) {
        const Lr = new Set;
        for (let sr = 0; sr < rr.length; sr += 4) Lr.add(`${rr[sr]},${rr[sr+1]},${rr[sr+2]}`);
        const tr = [],
          {
            ghostCells: pr
          } = this;
        for (let sr = 0; sr < pr.length; sr += 4) {
          const rr = `${pr[sr]},${pr[sr+1]},${pr[sr+2]}`;
          !Lr.has(rr) && this.open.delete(rr) && tr.push(this.filledCell(sr))
        }
        this.burst(tr)
      }
      refresh() {
        const {
          ghostCells: rr,
          palette: Lr,
          occupiedCells: tr
        } = this, pr = new OL.k, sr = new Set, Kr = [], Cr = [];
        let br = 0;
        for (let kr = 0; kr < rr.length; kr += 4) {
          const [tr, Sr, Rr, Nr] = [rr[kr], rr[kr + 1], rr[kr + 2], rr[kr + 3]], yr = this.api.getBlockId(tr, Sr, Rr), qr = `${tr},${Sr},${Rr}`, Br = nL(this.blockIds[Nr], yr);
          !Br && DL(yr) ? pr.add(tr, Sr, Rr, JL(Lr[Nr]), OL.i, (0, WL.g)(Lr[Nr])) : Br ? this.open.has(qr) && Kr.push(this.filledCell(kr)) : pr.add(tr, Sr, Rr, OL.e, OL.c), Br || br++, !Br && this.api.isBlockInLoadedChunk(tr, Sr, Rr) && (sr.add(qr), Cr.push(tr, Sr, Rr, DL(yr) ? 0 : 1))
        }
        this.open = sr, this.nextCell.setCells(Cr), this.tracker.update(this.layerY, this.topLayerY, br);
        for (let kr = 0; kr < tr.length; kr += 3) {
          const [rr, Lr, sr] = [tr[kr], tr[kr + 1], tr[kr + 2]];
          DL(this.api.getBlockId(rr, Lr, sr)) || pr.add(rr, Lr, sr, OL.e, OL.c)
        }
        this.meshes.show(pr.toArray()), this.burst(Kr), this.showNext(), this.turn.retry(performance.now())
      }
      burst(rr) {
        const Lr = performance.now(),
          tr = [];
        for (const [sr, Kr, Cr] of rr) {
          const rr = [sr, Kr, Cr];
          this.lastSeenFilled = rr, this.foreseen.delete(rr.join()) || tr.push(rr)
        }
        const pr = this.isHolding(Lr);
        for (const sr of tr) {
          if (this.lastFilled = sr, pr && this.pressFilled) {
            this.turn.filled(sr, Lr);
            continue
          }
          const rr = this.turn.arrived(sr, Lr);
          if (null !== rr) {
            this.pressFilled = pr;
            for (const [Lr, tr] of this.foreseen) tr <= rr && this.foreseen.delete(Lr)
          }
        }
        this.juice.filled(rr)
      }
      showNext() {
        var rr;
        this.outline.show(null !== (rr = this.aimed) && void 0 !== rr ? rr : this.nextCell.iq(this.lastFilled))
      }
      afterRender(rr) {
        var Lr;
        this.turn.look(rr);
        const tr = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === tr ? null : tr.position), this.outline.show(null !== (Lr = this.aimed) && void 0 !== Lr ? Lr : this.nextCell.get())
      }
      isHolding(rr) {
        return null !== this.altMs && rr - this.altMs <= 500
      }
      attemptAltAction(rr) {
        const Lr = performance.now();
        if (this.isHolding(Lr) || (this.pressFilled = !1), this.altMs = Lr, this.pressFilled) return "preventPlacement";
        const tr = this.findAimed(rr);
        if (null !== tr) return this.foreseen.set(tr.join(), Lr), this.lastFilled = tr, this.aimed = null, this.showNext(), this.turn.filled(tr, Lr), this.pressFilled = !0, "preventPlacement";
        {
          const tr = this.nextCell.get();
          null !== tr && this.turn.tapped(rr, tr, Lr)
        }
      }
      holdPressOnEntity() {
        const rr = performance.now();
        this.pressFilled && this.isHolding(rr) && (this.altMs = rr)
      }
      findAimed(rr) {
        return function(rr, Lr, tr, pr, sr, Kr, Cr) {
          const br = rr.csr(Lr),
            kr = null === br || null === rr.blockNameToBlockId(br.name, !0) ? null : br.name,
            Sr = rr.getPositionView(Lr),
            {
              origin: Rr,
              direction: Nr
            } = rr.getActionRay(),
            yr = nt(pr, {
              from: Rr,
              dir: Nr,
              reach: At(rr, Lr),
              solid: tr
            }, (Lr => {
              const tr = [pr[Lr], pr[Lr + 1], pr[Lr + 2]];
              return !nL(sr[pr[Lr + 3]], rr.getBlockId(...tr)) && !Cr.has(tr.join()) && rr.isBlockInLoadedChunk(...tr) && !Ot(tr, Sr)
            }), (rr => null === kr || kr === TL(sr[pr[rr + 3]])), (rr => null !== Kr && pr[rr] === Kr[0] && pr[rr + 1] === Kr[1] && pr[rr + 2] === Kr[2]));
          return -1 === yr ? null : [pr[yr], pr[yr + 1], pr[yr + 2]]
        }(this.api, this.localPlayerId, rr, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(rr) {
        const {
          ghostCells: Lr
        } = this, [tr, pr, sr] = JL(this.palette[Lr[rr + 3]]);
        return [Lr[rr], Lr[rr + 1], Lr[rr + 2], tr, pr, sr]
      }
    }

    function ht(rr, Lr) {
      return Lr % 4 !== 3
    }
    class mt {
      constructor(rr) {
        this.api = rr, this.sent = !1
      }
      ON() {
        this.sent || br.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var Gt = tr(3190),
      Qt = tr(41508);

    function Vt(rr, Lr, tr) {
      const pr = [255 * rr, 255 * Lr, 255 * tr],
        [sr, Kr, Cr] = pr.map((rr => rr + .4 * (255 - rr)));
      return {
        texture: "square_particle",
        Ky: 48,
        minLifeTime: .3 / Qt.d,
        maxLifeTime: .55 / Qt.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Qt.d * Qt.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...pr, 1],
          maxColor: [sr, Kr, Cr, 1]
        }, {
          timeFraction: 1,
          minColor: [...pr, 0],
          maxColor: [sr, Kr, Cr, 0]
        }],
        blendMode: Gt.f.Standard
      }
    }
    const zt = {
      texture: "glint",
      mipmaps: !1,
      Ky: 96,
      minLifeTime: .5 / Qt.d,
      maxLifeTime: .9 / Qt.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Qt.d * Qt.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Gt.f.OneOne
    };
    class Ut {
      constructor(rr, Lr) {
        this.api = rr, this.localPlayerId = Lr, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(rr) {
        if (this.api.particlesEnabled())
          for (const [Lr, tr, pr, sr, Kr, Cr] of rr.slice(0, 3)) {
            const rr = `${sr},${Kr},${Cr}`;
            let br = this.chips.get(rr);
            void 0 === br && (br = this.api.createParticles(Vt(sr, Kr, Cr), {
              pos: [Lr + .5, tr + .5, pr + .5]
            }), this.chips.set(rr, br));
            for (let Lr = 0; Lr < 8; Lr++) this.setPoint(Lr, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            br.emitPoints([Lr + .5, tr + .5, pr + .5], this.points, 8)
          }
      }
      layerDone(rr) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Lr = rr.length / 3;
        if (0 === Lr || !this.api.particlesEnabled()) return;
        const tr = Math.min(Lr, 48),
          [pr, sr, Kr] = [rr[0] + .5, rr[1] + 1, rr[2] + .5];
        let Cr = 0;
        for (let br = 0; br < tr; br++) {
          const kr = 3 * Math.floor(br * Lr / tr);
          for (let Lr = 0; Lr < 2; Lr++) this.setPoint(Cr++, rr[kr] + Math.random() - pr, rr[kr + 1] + 1 - sr, rr[kr + 2] + Math.random() - Kr, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(zt, {
          pos: [pr, sr, Kr]
        }), this.sparkles.emitPoints([pr, sr, Kr], this.points, Cr)
      }
      dispose() {
        var rr;
        for (const Lr of this.chips.values()) Lr.stop();
        this.chips.clear(), null === (rr = this.sparkles) || void 0 === rr || rr.stop(), this.sparkles = null
      }
      setPoint(rr, Lr, tr, pr, sr) {
        const Kr = 4 * rr;
        this.points[Kr] = Lr, this.points[Kr + 1] = tr, this.points[Kr + 2] = pr, this.points[Kr + 3] = sr
      }
    }
    const rp = "SpecialAction1",
      Lp = "KeyY",
      tp = "KeyX";

    function pp(rr) {
      let {
        placement: Lr
      } = rr;
      const tr = (0, kr.g)(ML, Lr.getView()),
        {
          t: pr
        } = (0, Rr.z)(),
        {
          isTouchScreen: sr
        } = (0, br.q)(["isTouchScreen"]),
        Cr = (0, Kr.useContext)(gr),
        Nr = null !== tr,
        Br = Nr && !tr.blocked && !tr.waiting;
      if ((0, wr.e)((rr => Nr && !rr.repeat && !(0, xr.isTypingInInput)() && !(0, qr.s)() && !sr), (rr => {
          const tr = function(rr, Lr, tr) {
            if (rr === tp) return Lr.stop;
            if (rr === Lp) return tr ? Lr.build : Kp;
            return Sr.u[rp].includes(rr) ? Lr.rotate : null
          }(rr.code, Lr, Br);
          null !== tr && (rr.stopPropagation(), tr())
        })), !Nr) return null;
      let er = sr ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return tr.blocked ? er = "plotsGame:placementOffPlot" : tr.toClear > 0 ? er = "plotsGame:placementClear" : "placeSpot" !== Cr.hint && "placeBuild" !== Cr.hint || (er = null), (0, Tr.jsx)(ar.g, {
        placement: "bottom",
        children: (0, Tr.jsxs)("div", {
          ref: Cr.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Tr.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: pr(Hr(tr.id).displayName.translationKey)
          }), null !== er && (0, Tr.jsx)("div", {
            className: yr()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: tr.refusals > 0
            }),
            children: pr(er)
          }, tr.refusals), (0, Tr.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Tr.jsxs)(St.d, {
              onClick: Lr.rotate,
              children: [(0, Tr.jsx)(sp, {
                noaAction: rp
              }), pr("plotsGame:placementRotate")]
            }), (0, Tr.jsxs)(St.F, {
              onClick: Lr.stop,
              children: [(0, Tr.jsx)(sp, {
                keyCode: tp
              }), pr("general:cancel")]
            }), (0, Tr.jsx)("span", {
              ref: Cr.buildRef,
              className: yr()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Cr.hint && Br && sr
              }),
              children: (0, Tr.jsxs)(St.j, {
                disabled: !Br,
                onClick: Lr.build,
                children: [(0, Tr.jsx)(sp, {
                  keyCode: Lp
                }), pr("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function sp(rr) {
      return (0, Tr.jsx)(vr.d, {
        className: "PlotsPlacementKey",
        ...rr
      })
    }

    function Kp() {}
    var Cp = tr(3534),
      bp = tr(36100),
      kp = tr(2282),
      Sp = tr(1399);
    const Rp = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Np(rr) {
      let {
        hud: Lr
      } = rr;
      const tr = (0, kr.g)(LL, Lr.getPlot()),
        [pr, sr] = (0, Kr.useState)(null),
        Cr = (0, bp.k)(pr);
      if ("none" === tr[0]) return null;
      const [, br, Sr, Rr, Nr, qr] = tr;
      return (0, Tr.jsx)("div", {
        className: yr()("PlotsPlotBannerContainer", {
          Below: Cr
        }),
        children: (0, Tr.jsx)(yp, {
          plotX: br,
          plotZ: Sr,
          ownerName: Rr,
          ownerId: Nr,
          relation: qr,
          plaqueRef: sr
        }, `${br},${Sr}`)
      })
    }

    function yp(rr) {
      var Lr, tr;
      let {
        plotX: pr,
        plotZ: sr,
        ownerName: Kr,
        ownerId: Cr,
        relation: br,
        plaqueRef: kr
      } = rr;
      const {
        t: Sr
      } = (0, Rr.z)(), Nr = (0, kp.i)("hiddenPlayerNames"), qr = (0, kp.i)("players"), Br = null === Cr ? null : null !== (Lr = null === (tr = qr.byId[Cr]) || void 0 === tr ? void 0 : tr.cosmetics) && void 0 !== Lr ? Lr : null, ar = Sr("plotsGame:plotBannerCoords", {
        x: pr,
        z: sr
      }), Zr = "own" === br || null !== Kr;
      return (0, Tr.jsxs)("div", {
        ref: kr,
        className: yr()("PlotsPlotBanner", {
          Own: "own" === br,
          Shared: "shared" === br
        }),
        role: "status",
        children: [(0, Tr.jsxs)("span", {
          className: yr()("PlotsPlotBannerSeal", {
            Face: null !== Br
          }),
          children: [null !== Br && (0, Tr.jsx)(Cp.d, {
            cosmetics: Br
          }), null === Br && (0, Tr.jsx)(er.d, {
            name: Rp[br]
          })]
        }), (0, Tr.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Tr.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === br && Sr("plotsGame:plotBannerYours"), "own" !== br && null !== Kr && Sr("plotsGame:plotBannerOwner", {
              name: (0, Sp.e)(Kr, Nr)
            }), !Zr && ar]
          }), Zr && (0, Tr.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [ar, "shared" === br && (0, Tr.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Sr("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const qp = function(rr, Lr, tr, pr) {
      let {
        localPlayerId: sr
      } = pr;
      const br = new sL;
      let kr = null,
        Sr = null,
        Rr = null,
        Nr = null,
        yr = null,
        qr = null;
      const Br = [];
      return {
        onCreate: rr => {
          kr = new Ut(rr, sr);
          const Lr = new rL;
          Sr = new Mt(rr, sr, kr, Lr), Rr = new mL(rr, sr), Nr = new Dr(rr, Rr), yr = new kt(rr, sr, Sr.nextCell), qr = new mt(rr), Br.push((0, Cr.P)((0, Kr.createElement)(Kt, {
            hud: br,
            guide: yr,
            tracker: Lr,
            placement: Rr
          }, (0, Kr.createElement)(Np, {
            hud: br
          }), (0, Kr.createElement)(Wr, {
            journal: Nr
          }), (0, Kr.createElement)(rt, {
            placement: Rr
          }), (0, Kr.createElement)(pp, {
            placement: Rr
          })), {
            content: (0, Kr.createElement)(it, {
              journal: Nr,
              hud: br,
              guide: yr
            })
          }))
        },
        ON: () => {
          qr.ON(), Sr.ON(), Rr.ON(), Nr.ON()
        },
        onPlayerAttemptAltAction: (rr, Lr, tr, pr, sr, Kr) => {
          if (null !== Kr) return void Sr.holdPressOnEntity();
          const Cr = void 0 === Lr ? null : [Lr, tr, pr];
          return Sr.attemptAltAction(Cr)
        },
        onPlayerClickUp: () => {
          Sr.endPress()
        },
        onAfterRender: (rr, Lr) => {
          Rr.afterRender(Lr), Sr.afterRender(Lr), yr.afterRender(Lr)
        },
        onClose: () => {
          for (const rr of Br) rr();
          kr.dispose(), Sr.dispose(), Rr.dispose(), kr = null, Sr = null, Rr = null, Nr = null, yr = null, qr = null
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          if ("plotsPlot" === rr) br.receivePlot(Lr);
          else if ("plotsBlueprint" === rr) {
            const rr = Lr;
            Sr.WN(rr), Rr.WN(rr)
          } else "plotsJournal" === rr ? Nr.WN(Lr) : "plotsJournalOpen" === rr ? Nr.openFromServer(Lr) : "plotsPreviewEnd" === rr ? Rr.endFromServer() : "plotsGuide" === rr ? br.receiveGuide(Lr) : "plotsGuideDone" === rr && br.receiveGuideDone()
        }
      }
    }
  },
  40773: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(40768);
    const sr = 5,
      Kr = [0, 0, 0],
      Cr = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function br(rr, Lr, tr, br, kr, Sr) {
      let [Rr, Nr, yr] = br;
      const qr = (Rr + .5 - tr[0]) ** 2 + (Nr - tr[1]) ** 2 + (yr + .5 - tr[2]) ** 2;
      let Br = null;
      qr <= Sr ** 2 && (Kr[0] = Rr + .5, Kr[1] = Nr + kr, Kr[2] = yr + .5, Br = Lr.projectWorldPosToViewport(Kr));
      const ar = null !== Br && Br.x > -sr && Br.x < 100 + sr && Br.y > -sr && Br.y < 100 + sr;
      return (0, pr.c)(rr, !ar), ar ? (Cr.x = Br.x, Cr.y = Br.y, Cr.distSq = qr, Cr) : null
    }
  },
  41508: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      f: () => Kr
    });
    const pr = 1 / .6,
      sr = {
        kind: "smokePuff"
      };
    class Kr {
      constructor(rr, Lr, tr) {
        this.style = rr, this.Ky = Lr, this.half = tr, this.particles = null, this.lastFrame = -1
      }
      emit(rr, Lr, tr) {
        let Kr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return tr !== this.lastFrame && (this.lastFrame = tr, this.particles || (this.particles = rr.createParticles(function(rr, Lr) {
          const [
            [tr, Kr, Cr],
            [br, kr, Sr]
          ] = rr.colours;
          return {
            texture: rr.soft ? sr : "square_particle",
            Ky: Lr,
            minLifeTime: rr.life[0] / pr,
            maxLifeTime: rr.life[1] / pr,
            minEmitPower: rr.power[0] * pr,
            maxEmitPower: rr.power[1] * pr,
            minSize: rr.size[0],
            maxSize: rr.size[1],
            emitRate: 0,
            gravity: [0, rr.lift * pr * pr, 0],
            dir1: [-rr.spread, 1, -rr.spread],
            dir2: [rr.spread, 1, rr.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [tr, Kr, Cr, rr.alpha],
              maxColor: [br, kr, Sr, rr.alpha]
            }, {
              timeFraction: 1,
              minColor: [tr, Kr, Cr, 0],
              maxColor: [br, kr, Sr, 0]
            }],
            blendMode: rr.blendMode
          }
        }(this.style, this.Ky), {
          pos: Lr,
          half: this.half
        })), this.particles.moveTo(Lr, this.half), this.particles.emit(Kr), !0)
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null
      }
    }
  },
  42050: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      d: () => br,
      e: () => kr
    });
    const pr = new Map,
      sr = [];

    function Kr() {
      for (const rr of sr) rr()
    }

    function Cr(rr) {
      var Lr;
      return pr.set(rr, (null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : 0) + 1), Kr(), () => {
        const Lr = pr.get(rr) - 1;
        0 === Lr ? pr.delete(rr) : pr.set(rr, Lr), Kr()
      }
    }

    function br() {
      return [...pr.keys()]
    }

    function kr(rr) {
      sr.push(rr)
    }
  },
  39072: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => Tr,
      E: () => Jr,
      F: () => Wr,
      H: () => Dr,
      J: () => Pr,
      d: () => kr,
      f: () => Er,
      j: () => br,
      n: () => nr,
      p: () => ur,
      q: () => gr,
      s: () => ir,
      v: () => Fr,
      z: () => fr
    });
    var pr = tr(50);
    const sr = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Kr = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Cr = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      br = Kr.filter((rr => "docsButton" !== rr)),
      kr = Cr.filter((rr => "aiHelperButton" !== rr)),
      Sr = "codeEditorTutorials",
      Rr = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Nr = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let yr = null,
      qr = null;
    const Br = new Set,
      ar = new Set;
    let er = null;
    const Zr = new Set,
      vr = new Set;

    function wr() {
      vr.forEach((rr => {
        rr()
      }))
    }

    function xr() {
      if (!yr) {
        const rr = pr.h.getItem(Sr);
        yr = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof rr && null !== rr ? rr : {}
        }
      }
      return yr
    }

    function jr(rr) {
      const Lr = xr();
      Lr[rr] || (yr = {
        ...Lr,
        [rr]: !0
      }, pr.h.setItem(Sr, yr))
    }

    function gr(rr) {
      return "docsOverview" === rr ? Kr : "aiHelperOverview" === rr ? Cr : qr ? sr[qr] : []
    }

    function cr(rr) {
      return ("worldCodeButton" !== rr || !xr().worldCodeIntroShown) && !Zr.has(rr)
    }

    function lr(rr) {
      var Lr;
      return (null === (Lr = er) || void 0 === Lr ? void 0 : Lr.name) === rr ? er.stepsDone : Br
    }

    function fr(rr, Lr) {
      if (! function(rr) {
          return er ? er.name === rr : "welcome" === rr
        }(rr) || !cr(Lr) || lr(rr).has(Lr)) return !1;
      if (er) return !0;
      const tr = Rr[Lr];
      return tr ? !xr()[tr] || ar.has(Lr) : !xr()[Nr[rr]]
    }

    function ur(rr) {
      var Lr;
      return null !== (Lr = gr(rr).find((Lr => fr(rr, Lr)))) && void 0 !== Lr ? Lr : null
    }

    function Hr(rr) {
      var Lr;
      jr(Nr[rr]), (null === (Lr = er) || void 0 === Lr ? void 0 : Lr.name) === rr && (er = null)
    }

    function Er(rr) {
      const Lr = (er ? [er.name] : ["welcome", "docsOverview"]).find((Lr => ur(Lr) === rr));
      if (!Lr) return;
      lr(Lr).add(rr);
      const tr = Rr[rr];
      tr && (jr(tr), er || ar.add(rr)), null === ur(Lr) && Hr(Lr), wr()
    }

    function Yr(rr, Lr) {
      const tr = gr(rr),
        pr = lr(rr);
      for (let sr = tr.indexOf(Lr) - 1; sr >= 0; sr--)
        if (pr.has(tr[sr]) && cr(tr[sr])) return tr[sr];
      return null
    }

    function Fr(rr, Lr) {
      return null !== Yr(rr, Lr)
    }

    function ir(rr, Lr) {
      const tr = Yr(rr, Lr);
      tr && (lr(rr).delete(tr), wr())
    }

    function nr(rr) {
      Hr(rr), "welcome" === rr && gr("welcome").forEach((rr => {
        const Lr = Rr[rr];
        Lr && jr(Lr)
      })), wr()
    }

    function Dr(rr) {
      er = {
        name: rr,
        stepsDone: new Set
      }, wr()
    }

    function Tr() {
      (er || 0 !== Br.size || 0 !== ar.size) && (er = null, Br.clear(), ar.clear(), wr())
    }

    function Jr(rr, Lr) {
      const tr = Lr ? rr : qr === rr ? null : qr;
      tr !== qr && (qr = tr, wr())
    }

    function Wr(rr, Lr) {
      Zr.has(rr) === Lr && (Lr ? Zr.delete(rr) : Zr.add(rr), wr())
    }

    function Pr(rr) {
      return vr.add(rr), () => {
        vr.delete(rr)
      }
    }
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
  },
  40681: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => gr,
      D: () => lr,
      H: () => jr,
      J: () => xr,
      L: () => yr,
      O: () => ar,
      R: () => Zr,
      U: () => sr,
      d: () => Rr,
      g: () => kr,
      j: () => wr,
      l: () => Sr,
      p: () => br,
      s: () => Cr,
      w: () => Kr,
      x: () => cr,
      z: () => qr
    });
    var pr = tr(10728);

    function sr(rr) {
      return Math.floor(rr).toLocaleString("en-US")
    }
    const Kr = 2e3,
      Cr = .005,
      br = .001,
      kr = 2,
      Sr = "Fluid Tank",
      Rr = "Coolant Mixer",
      Nr = 144;

    function yr(rr) {
      const Lr = rr.split("|")[0];
      return (0, pr.i)(Lr) ? Lr === pr.e ? "cryo" : "water" : null
    }
    const qr = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Br = 63;

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const tr = Lr ? function(rr, Lr, tr) {
        const pr = qr.findIndex((pr => {
          let [sr, Kr, Cr] = pr;
          return sr === rr && Kr === Lr && Cr === tr
        }));
        return pr < 0 ? 0 : 1 << pr
      }(Lr[0], Lr[1], Lr[2]) : 0;
      return "maker" === rr ? {
        kind: rr,
        faces: tr
      } : "user" === rr ? {
        kind: rr,
        faces: Br & ~tr
      } : {
        kind: rr,
        faces: Br
      }
    }

    function er(rr) {
      return "pipe" === rr || "tank" === rr || "maker" === rr
    }

    function Zr(rr, Lr, tr) {
      return 0 !== (rr.faces & 1 << tr) && 0 !== (Lr.faces & 1 << (1 ^ tr)) && (er(rr.kind) || er(Lr.kind))
    }
    const vr = (rr, Lr, tr, pr) => ({
        input: rr,
        inputAmount: pr,
        output: Lr,
        outputAmount: tr
      }),
      wr = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [vr("Uranium Grit", "Uranium Pellet", 1, 12), vr("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [vr("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Nr,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function xr(rr, Lr) {
      return 1e3 * (null !== Lr && void 0 !== Lr ? Lr : 0) / rr.opMs
    }

    function jr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const tr = xr(wr["Coolant Mixer"], Nr) * Lr;
      return rr <= 0 ? 0 : Math.ceil(rr / tr - 1e-9)
    }
    const gr = "baf2Water",
      cr = "baf2waterclose",
      lr = "baf2wateropen"
  },
  42038: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      g: () => Nr
    });
    var pr = tr(10657),
      sr = tr(10678),
      Kr = tr(10699);
    const Cr = [0, 0, 0, 1, 1, 1],
      br = (0, sr.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      kr = (0, sr.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Sr = (0, sr.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Rr = [0, 1, 2, 3].map((rr => (0, sr.b)((0, sr.n)([
        [3, 2, 0, 5, 7, 3]
      ], rr))));

    function Nr(rr) {
      const {
        Fe: Lr,
        model: tr,
        blockModel: sr,
        meta: Nr
      } = pr.i[rr];
      return void 0 !== Lr ? Lr : "CentreCross" === tr ? br : null !== sr && void 0 !== sr && sr.startsWith("torch") ? Nr.halfblockPlacement === Kr.e.side ? Rr[Nr.rot - 1] : Nr.halfblockPlacement === Kr.e.top ? Sr : kr : Cr
    }
  },
  40668: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => nr,
      g: () => Dr
    });
    var pr = tr(10657),
      sr = tr(10687);
    const Kr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Cr = tr(10706),
      br = tr(40460),
      kr = tr(10699);
    const Sr = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Rr(rr) {
      let [Lr, tr] = rr;
      return [-tr, Lr]
    }

    function Nr(rr, Lr) {
      return rr[0] === Lr[0] && rr[1] === Lr[1]
    }

    function yr(rr, Lr) {
      return rr[0] * Lr[0] + rr[1] * Lr[1] === 0
    }
    const qr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Br = tr(10720);

    function ar(rr, Lr, tr, pr, sr) {
      return Lr < Br.u || Lr >= Br.u + Br.x || Math.floor(rr / Br.E) === Math.floor(pr / Br.E) && Math.floor(tr / Br.E) === Math.floor(sr / Br.E)
    }
    const er = "Splitter",
      Zr = "Sorting Gate",
      vr = new Set(Br.Q),
      wr = new Set([...Br.Q, "Belt Loader", "Fast Loader", Zr]),
      xr = new Set(Br.B),
      jr = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function gr(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = pr.i[rr]) || void 0 === tr ? void 0 : tr.meta.rootName) && void 0 !== Lr ? Lr : ""
    }

    function cr(rr) {
      return gr(rr) === Br.j && (0, Br._)(pr.i[rr].name)
    }
    var lr = tr(10694),
      fr = tr(10711);
    const ur = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Hr(rr) {
      var Lr, tr;
      const sr = null === (Lr = pr.i[rr]) || void 0 === Lr ? void 0 : Lr.meta;
      return (null === sr || void 0 === sr ? void 0 : sr.rootName) !== fr.i ? null : {
        rot: null !== (tr = sr.rot) && void 0 !== tr ? tr : 1,
        half: (0, fr.c)(sr.rootName, sr.metaStr)
      }
    }

    function Er(rr, Lr, tr, pr) {
      return Hr(rr(Lr, tr, pr))
    }

    function Yr(rr, Lr, tr, pr, sr) {
      let {
        rot: Kr,
        half: Cr
      } = sr;
      const [br, kr] = (0, fr.g)(Kr, Cr), Sr = Er(rr, Lr + br, tr, pr + kr);
      return null !== Sr && Sr.rot === Kr && Sr.half === fr.m[Cr]
    }
    var Fr = tr(40676);
    const ir = [new class {
      constructor() {
        this.reshapeOffsets = qr
      }
      handles(rr) {
        var Lr;
        return "Stairs" === (null === (Lr = pr.i[rr]) || void 0 === Lr ? void 0 : Lr.model)
      }
      affects(rr) {
        return this.handles(rr)
      }
      shape(rr, Lr, tr, sr, Kr) {
        const Cr = this.stairsOf(Kr),
          br = this.cornerAt(rr, Lr, tr, sr, Cr),
          Sr = Cr.half === kr.e.top ? "top" : "bot";
        return (0, pr.m)(`${pr.i[Kr].meta.rootName}|meta|rot${Cr.rot}|${Sr}${null===br?"":`|${br}`}`)
      }
      stairsOf(rr) {
        const {
          rot: Lr,
          halfblockPlacement: tr
        } = pr.i[rr].meta;
        return {
          rot: Lr,
          half: tr
        }
      }
      stairsAt(rr, Lr, tr, pr) {
        const sr = rr(Lr, tr, pr);
        return this.handles(sr) ? this.stairsOf(sr) : null
      }
      cornerAt(rr, Lr, tr, pr, sr) {
        let {
          rot: Kr,
          half: Cr
        } = sr;
        const br = Sr[Kr],
          kr = sr => {
            let [br, kr] = sr;
            const Sr = this.stairsAt(rr, Lr + br, tr, pr + kr);
            return null !== Sr && Sr.rot === Kr && Sr.half === Cr
          },
          qr = this.stairsAt(rr, Lr + br[0], tr, pr + br[1]);
        if (null !== qr && qr.half === Cr) {
          const rr = Sr[qr.rot];
          if (yr(br, rr) && !kr([-rr[0], -rr[1]])) return Nr(rr, Rr(br)) ? "outerLeft" : "outerRight"
        }
        const Br = this.stairsAt(rr, Lr - br[0], tr, pr - br[1]);
        if (null !== Br && Br.half === Cr) {
          const rr = Sr[Br.rot];
          if (yr(br, rr) && !kr(rr)) return Nr(rr, Rr(br)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Kr, this.rootIds = new Set(sr.f.map((rr => (0, pr.m)(rr))))
      }
      handles(rr) {
        var Lr;
        const tr = null === (Lr = pr.i[rr]) || void 0 === Lr ? void 0 : Lr.meta;
        return void 0 !== tr && this.rootIds.has(tr.rootId)
      }
      affects(rr) {
        return this.handles(rr)
      }
      placedBy(rr) {
        return pr.i[rr].meta.rootName === sr.m ? null : sr.m
      }
      shape(rr, Lr, tr, Kr, Cr) {
        const {
          rootId: br,
          rootName: kr,
          rot: Sr
        } = pr.i[Cr].meta;
        let Rr = 0;
        return sr.t[Sr].forEach(((sr, Cr) => {
          var kr;
          let [Nr, yr, qr] = sr;
          const Br = null === (kr = pr.i[rr(Lr + Nr, tr + yr, Kr + qr)]) || void 0 === kr ? void 0 : kr.meta;
          (null === Br || void 0 === Br ? void 0 : Br.rootId) === br && Br.rot === Sr && (Rr |= 1 << Cr)
        })), (0, pr.m)((0, sr.c)(kr, Sr, Rr))
      }
    }, ...Cr.d.map((rr => new br.b(rr))), new class {
      constructor() {
        this.reshapeOffsets = jr
      }
      handles(rr) {
        const Lr = gr(rr);
        return vr.has(Lr) || Lr === Br.j
      }
      affects(rr) {
        const Lr = gr(rr);
        return wr.has(Lr) || xr.has(Lr) || Lr === er || Lr === Br.j || void 0 !== Br.d[Lr]
      }
      shape(rr, Lr, tr, sr, Kr, Cr) {
        const {
          rootName: br,
          rot: kr
        } = pr.i[Kr].meta;
        return br === Br.j ? Cr ? Kr : function(rr, Lr, tr, sr, Kr) {
          const [Cr, br] = Br.f[Kr - 1];
          for (let kr = 1; kr <= Br.P; kr++) {
            const [Sr, Rr] = [Lr - Cr * kr, sr - br * kr], Nr = rr(Sr, tr, Rr);
            if (gr(Nr) === Br.j && pr.i[Nr].meta.rot === Kr && ar(Lr, tr, sr, Sr, Rr)) return (0, pr.m)((0, Br.hb)(Kr, !cr(Nr)))
          }
          return (0, pr.m)((0, Br.hb)(Kr, !1))
        }(rr, Lr, tr, sr, kr) : (0, pr.m)((0, Br.S)(br, kr, function(rr, Lr, tr, sr, Kr) {
          const [Cr, br] = Br.f[Kr - 1], kr = (Kr, Cr) => function(rr, Lr, tr) {
            var sr;
            const Kr = null === (sr = pr.i[rr]) || void 0 === sr ? void 0 : sr.meta;
            if (!Kr) return !1;
            const Cr = Kr.rootName,
              br = wr.has(Cr) || cr(rr);
            if (!br && !xr.has(Cr) && Cr !== er) return !1;
            const [kr, Sr] = Br.f[Kr.rot - 1];
            if (br && kr === -Lr && Sr === -tr) return !0;
            if (xr.has(Cr)) return kr === Lr && Sr === tr;
            const Rr = pr.i[rr].name;
            return (Cr === er ? (0, Br.db)(Rr, kr, Sr) : Cr === Zr ? [(0, Br.U)(Rr, kr, Sr)] : []).some((rr => {
              let [pr, sr] = rr;
              return pr === -Lr && sr === -tr
            }))
          }(rr(Lr + Kr, tr, sr + Cr), Kr, Cr), Sr = rr(Lr - Cr, tr, sr - br), Rr = gr(Sr) === er && pr.i[Sr].meta.rot === Kr, Nr = 1 === Br.d[gr(rr(Lr, tr - 1, sr))] || -1 === Br.d[gr(rr(Lr, tr + 1, sr))];
          if (Nr || Rr || kr(-Cr, -br)) return null;
          const yr = kr(-br, Cr),
            qr = kr(br, -Cr);
          if (yr === qr) return null;
          return yr ? "turnLeft" : "turnRight"
        }(rr, Lr, tr, sr, kr)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ur, this.rootId = (0, pr.m)(fr.i)
      }
      handles(rr) {
        var Lr;
        return (null === (Lr = pr.i[rr]) || void 0 === Lr ? void 0 : Lr.meta.rootId) === this.rootId
      }
      affects(rr) {
        return this.handles(rr)
      }
      shape(rr, Lr, tr, sr, Kr, Cr) {
        const br = Hr(Kr);
        return (0, pr.m)((kr = br.rot, null !== (Sr = Cr ? this.reshapedHalf(rr, Lr, tr, sr, br) : this.placedHalf(rr, Lr, tr, sr, br.rot)) ? (0, fr.b)(fr.i, kr, Sr) : 1 === kr ? fr.i : `${fr.i}|meta|rot${kr}`));
        var kr, Sr
      }
      placedHalf(rr, Lr, tr, pr, sr) {
        const [Kr, Cr] = lr.c[sr];
        for (const [br, kr] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Sr = Lr + kr * Kr,
            Rr = pr + kr * Cr,
            Nr = Er(rr, Sr, tr, Rr);
          if (null !== Nr && Nr.rot === sr && (null === Nr.half || !Yr(rr, Sr, tr, Rr, Nr))) return br
        }
        return null
      }
      reshapedHalf(rr, Lr, tr, pr, sr) {
        if (null !== sr.half && Yr(rr, Lr, tr, pr, sr)) return sr.half;
        for (const Kr of ["right", "left"]) {
          const [Cr, br] = (0, fr.g)(sr.rot, Kr), kr = Er(rr, Lr + Cr, tr, pr + br);
          if (null !== kr && kr.rot === sr.rot && kr.half === fr.m[Kr]) return Kr
        }
        return null
      }
    }, new Fr.c];

    function nr(rr, Lr, tr, pr, sr) {
      let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const Cr of ir)
        if (Cr.handles(sr)) return Cr.shape(rr, Lr, tr, pr, sr, Kr);
      return sr
    }

    function Dr(rr) {
      for (const pr of ir) {
        var Lr, tr;
        if (pr.handles(rr)) return null !== (Lr = null === (tr = pr.placedBy) || void 0 === tr ? void 0 : tr.call(pr, rr)) && void 0 !== Lr ? Lr : null
      }
      return null
    }
  },
  40676: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => fr,
      f: () => xr,
      g: () => wr
    });
    var pr = tr(10657),
      sr = tr(10671),
      Kr = tr(10728),
      Cr = tr(40681),
      br = tr(10720);
    const kr = (0, Cr.O)("pipe"),
      Sr = (0, Cr.O)("tank"),
      Rr = (0, Cr.O)("port"),
      Nr = "Reactor Port";

    function yr(rr, Lr, tr) {
      const pr = new Set([Kr.g, Kr.e, Nr, ...Lr, ...tr, ...rr ? [Cr.l] : []]);
      return {
        makers: new Set(Lr),
        roots: pr
      }
    }
    const qr = {
        water: yr(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Cr.d]),
        cryo: yr(!1, [Cr.d], [])
      },
      Br = new Set([...qr.water.roots, ...qr.cryo.roots]),
      ar = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      er = sr.f.map((rr => ar[rr])),
      Zr = er.map((rr => {
        let [Lr, tr, pr] = rr;
        return Cr.z.findIndex((rr => {
          let [sr, Kr, Cr] = rr;
          return sr === Lr && Kr === tr && Cr === pr
        }))
      }));

    function vr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const tr = pr.i[rr],
        sr = null === tr || void 0 === tr ? void 0 : tr.meta.rootName,
        yr = qr[Lr];
      if (!sr || !yr.roots.has(sr)) return null;
      if ((0, Kr.i)(sr)) return (0, Cr.L)(tr.name) === Lr ? kr : null;
      if (sr === Cr.l) return Sr;
      if (sr === Nr) return tr.name.endsWith("|Water") ? Rr : null;
      const [Br, ar] = br.f[(tr.meta.rot || 1) - 1];
      return (0, Cr.O)(yr.makers.has(sr) ? "maker" : "user", [-Br, 0, -ar])
    }

    function wr(rr, Lr, tr, sr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: br
      } = qr[Kr];
      return er.some(((Sr, Rr) => {
        var Nr, yr;
        let [qr, Br, ar] = Sr;
        const er = rr(Lr + qr, tr + Br, sr + ar),
          wr = vr(er, Kr);
        return null !== wr && br.has(null !== (Nr = null === (yr = pr.i[er]) || void 0 === yr ? void 0 : yr.meta.rootName) && void 0 !== Nr ? Nr : "") && !(0, Cr.R)(kr, wr, Zr[Rr])
      }))
    }

    function xr(rr) {
      const Lr = pr.i[rr];
      return Lr ? (0, Cr.L)(Lr.name) : null
    }
    let jr = null;

    function gr(rr) {
      if (!jr) {
        jr = new Map;
        for (const rr of ["water", "cryo"])
          for (let Lr = 0; Lr < 64; Lr++)
            for (const tr of [!1, !0]) jr.set((0, Kr.j)(rr, Lr, tr), {
              oq: rr,
              mask: Lr,
              full: tr
            })
      }
      return jr.get(rr)
    }
    const cr = new Map(Array.from({
      length: Kr.h + 1
    }, ((rr, Lr) => [(0, Kr.l)(Lr), Lr])));

    function lr(rr, Lr, tr, sr, Kr, Cr) {
      return er.some(((br, kr) => {
        var Sr, Rr, Nr;
        let [yr, qr, Br] = br;
        if (0 === (Cr >> kr & 1)) return !1;
        const ar = null !== (Sr = null === (Rr = pr.i[rr(Lr + yr, tr + qr, sr + Br)]) || void 0 === Rr ? void 0 : Rr.name) && void 0 !== Sr ? Sr : "",
          er = gr(ar);
        return er ? er.oq === Kr && er.full : (null !== (Nr = function(rr) {
          var Lr;
          return null !== (Lr = cr.get(rr)) && void 0 !== Lr ? Lr : null
        }(ar)) && void 0 !== Nr ? Nr : 0) > 0
      }))
    }
    class fr {
      constructor() {
        this.reshapeOffsets = er
      }
      handles(rr) {
        return null !== xr(rr)
      }
      affects(rr) {
        var Lr, tr;
        return Br.has(null !== (Lr = null === (tr = pr.i[rr]) || void 0 === tr ? void 0 : tr.meta.rootName) && void 0 !== Lr ? Lr : "")
      }
      placedBy(rr) {
        var Lr;
        return (null === (Lr = pr.i[rr]) || void 0 === Lr ? void 0 : Lr.meta.rootName) === Kr.e ? Kr.g : null
      }
      shape(rr, Lr, tr, sr, br, Sr) {
        var Rr, Nr, yr;
        const qr = null !== (Rr = null === (Nr = pr.i[br]) || void 0 === Nr ? void 0 : Nr.name) && void 0 !== Rr ? Rr : "",
          Br = Sr || qr !== Kr.g ? null !== (yr = (0, Cr.L)(qr)) && void 0 !== yr ? yr : "water" : function(rr, Lr, tr, pr) {
            return er.some(((sr, Kr) => {
              let [br, Sr, Rr] = sr;
              const Nr = vr(rr(Lr + br, tr + Sr, pr + Rr), "cryo");
              return null !== Nr && "port" !== Nr.kind && (0, Cr.R)(kr, Nr, Zr[Kr])
            })) ? "cryo" : "water"
          }(rr, Lr, tr, sr),
          ar = function(rr, Lr, tr, pr) {
            let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Kr = 0;
            return er.forEach(((br, Sr) => {
              let [Rr, Nr, yr] = br;
              const qr = vr(rr(Lr + Rr, tr + Nr, pr + yr), sr);
              qr && (0, Cr.R)(kr, qr, Zr[Sr]) && (Kr |= 1 << Sr)
            })), Kr
          }(rr, Lr, tr, sr, Br),
          wr = Sr ? function(rr) {
            var Lr;
            return !0 === (null === (Lr = gr(rr)) || void 0 === Lr ? void 0 : Lr.full)
          }(qr) : lr(rr, Lr, tr, sr, Br, ar);
        return (0, pr.m)((0, Kr.j)(Br, ar, wr))
      }
    }
  },
  39074: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return null === rr || null === Lr ? rr === Lr : rr[0] === Lr[0] && rr[1] === Lr[1] && rr[2] === Lr[2]
    }

    function sr(rr) {
      return [rr[0] + .5, rr[1] + .5, rr[2] + .5]
    }
    tr.d(Lr, {
      e: () => sr,
      i: () => pr
    })
  },
  40401: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      g: () => Kr
    });
    const pr = ["Chest", "Loot Chest", "Moonstone Chest"],
      sr = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function Kr(rr) {
      return sr.find((Lr => Lr.exactMatch ? rr === Lr.name : rr.includes(Lr.name)))
    }
  },
  39108: (rr, Lr, tr) => {
    function pr(rr) {
      return rr.includes("Leaf Bed")
    }

    function sr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !pr(rr)
    }

    function Kr(rr) {
      return rr.includes(" Strongbed")
    }

    function Cr(rr) {
      return pr(rr) || sr(rr) || Kr(rr)
    }
    tr.d(Lr, {
      d: () => Cr,
      h: () => pr,
      l: () => Kr,
      o: () => sr
    })
  },
  39103: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr
    });
    var pr = tr(39108),
      sr = tr(10657);
    const Kr = [],
      Cr = [],
      br = [],
      kr = [];
    for (const Rr of Object.keys(sr.p))(0, pr.h)(Rr) ? Kr.push(Rr) : (0, pr.o)(Rr) && Cr.push(Rr), (0, pr.l)(Rr) && br.push(Rr), (Rr.includes(" Bed Head") || Rr.includes(" Strongbed Head")) && kr.push(Rr);
    const Sr = {
      leafBeds: Kr,
      woolBeds: Cr,
      strongBeds: br,
      beds: [...Kr, ...Cr, ...br],
      bedHeads: kr,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40850: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);