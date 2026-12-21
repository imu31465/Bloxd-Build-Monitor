export const id = 222;
export const ids = [222];
export const modules = {
  42236: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      f: () => Bk,
      j: () => Ek,
      l: () => dk,
      m: () => Ck,
      o: () => Ik,
      p: () => bk
    });
    var rk = jk(39079),
      Yk = jk(4343),
      Qk = jk(4349),
      wk = jk(12575),
      Tk = jk(1963),
      ck = jk(6672),
      yk = jk(76),
      Uk = jk(94),
      Ak = jk(1413);

    function Ck() {
      var kk;
      return (0, Tk.h)(Yk.d, (0, Yk.D)()), (0, Ak.jsx)(Ak.Fragment, {
        children: null === (kk = (0, Yk.D)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Ek(kk) {
      var Rk;
      let {
        show: jk
      } = kk;
      (0, Tk.h)(Yk.d, (0, Yk.D)());
      const ck = null === (Rk = (0, Yk.D)()) || void 0 === Rk ? void 0 : Rk.menu;
      return (0, yk.useEffect)((() => {
        var kk;
        jk || (null === ck || void 0 === ck || null === (kk = ck.onClose) || void 0 === kk || kk.call(ck), (0, Qk.s)())
      }), [jk, ck]), (0, yk.useEffect)((() => jk ? (0, wk.g)(Qk.z, Qk.f) : void 0), [jk]), (0, Ak.jsx)(rk.b, {
        showing: jk,
        globallyUniqueKey: "clientGameMenu",
        children: null === ck || void 0 === ck ? void 0 : ck.content
      })
    }
    const Gk = new Map;

    function Lk(kk) {
      let Rk = Gk.get(kk);
      return Rk || (Rk = new ck.e, Gk.set(kk, Rk)), Rk
    }

    function Dk(kk) {
      let {
        placement: Rk = "bottom"
      } = kk;
      const jk = (0, yk.useRef)(null);
      return (0, yk.useLayoutEffect)((() => Lk(Rk).claim(jk.current)), [Rk]), (0, Ak.jsx)("div", {
        ref: jk,
        id: `clientGameHud-${Rk}`,
        style: {
          display: "contents"
        }
      })
    }

    function bk(kk) {
      return (0, ck.g)(Lk(kk))
    }

    function Bk(kk) {
      let {
        children: Rk,
        placement: jk = "bottom"
      } = kk;
      const rk = bk(jk);
      return rk ? (0, Uk.createPortal)(Rk, rk) : null
    }
    const Ik = new ck.e;

    function dk() {
      const kk = (0, ck.g)(Ik);
      return (0, Ak.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, Ak.jsx)(Dk, {
          placement: "topCentre"
        })
      })
    }
  },
  39079: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(6990),
      Yk = jk(6978);

    function Qk(kk) {
      let {
        children: Rk,
        showing: jk,
        globallyUniqueKey: Qk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: Tk = !0,
        keepsMovement: ck = !1
      } = kk;
      return (0, Yk.d)(!0, jk, Qk, ck), (0, rk.e)(Tk, jk), jk || wk ? Rk : null
    }
  },
  42278: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Bk,
      c: () => bk,
      g: () => Lk,
      i: () => Dk,
      k: () => ck,
      l: () => yk,
      n: () => Uk,
      q: () => Ak,
      r: () => Ik,
      s: () => dk,
      v: () => lk,
      x: () => Ck,
      y: () => Kk
    });
    var rk = jk(76),
      Yk = jk(5015),
      Qk = jk(4435),
      wk = jk(29),
      Tk = jk(6657);
    const ck = 8,
      yk = "InGameHeaderContainer",
      Uk = "TopRightElements",
      Ak = "TopRightAlerts";

    function Ck(kk) {
      const [Rk] = (0, Yk.c)(), [jk, Qk] = (0, rk.useState)(!1);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const Rk = document.querySelector(`.${yk}`),
          jk = document.querySelector(`.${Uk}`),
          rk = () => {
            const rk = kk.getBoundingClientRect(),
              Yk = Rk ? Rk.getBoundingClientRect().right : 0,
              wk = jk ? jk.getBoundingClientRect().left : window.innerWidth,
              Tk = rk.left < Yk + ck,
              yk = rk.right > wk - ck;
            Qk(Tk || yk)
          };
        rk();
        const Yk = new ResizeObserver(rk);
        return Yk.observe(kk), Rk && Yk.observe(Rk), jk && Yk.observe(jk), () => {
          Yk.disconnect()
        }
      }), [kk, Rk]), jk
    }
    const Ek = `.InGameUi .${yk}`,
      Gk = [Ek, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Lk = `.InGameUi .${Uk}`,
      Dk = `${Lk} .${Tk.b}`,
      bk = "cornerPushed",
      Bk = 1e3;

    function Ik(kk, Rk, jk) {
      for (const rk of jk) Rk.includes(rk) || kk.observe(rk);
      for (const rk of Rk) jk.includes(rk) || kk.unobserve(rk);
      return jk
    }

    function dk(kk, Rk) {
      return Sk(kk).some((kk => qk(kk, Rk)))
    }

    function lk(kk, Rk) {
      return Sk(kk).some((kk => {
        var jk;
        return kk.getBoundingClientRect().bottom > Rk.top && 0 !== (null === (jk = kk.closest(`.${Tk.g}-exit`)) || void 0 === jk ? void 0 : jk.getBoundingClientRect().height) && qk(kk, Rk)
      }))
    }

    function Sk(kk) {
      return Array.from(kk.querySelectorAll(`:scope > .${Tk.g} .NotificationToast`))
    }

    function qk(kk, Rk) {
      const jk = kk.getBoundingClientRect(),
        rk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
      return jk.width > 0 && Rk.left < jk.right - rk + ck && Rk.right > jk.left - rk - ck
    }
    const nk = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Kk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
        jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Tk, yk] = (0, rk.useState)(nk), Uk = (0, rk.useRef)(null);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const rk = new ResizeObserver((() => {
          Sk()
        }));
        rk.observe(kk), Rk && Rk !== kk && rk.observe(Rk);
        let Tk = [],
          Ck = null;

        function bk(kk, Rk, jk) {
          yk((rk => rk.top === kk && rk.bottom === Rk && rk.belowToasts === jk ? rk : {
            top: kk,
            bottom: Rk,
            belowToasts: jk
          }))
        }

        function lk(kk) {
          var jk, rk;
          const Yk = null !== (jk = null === Rk || void 0 === Rk || null === (rk = Rk.offsetParent) || void 0 === rk ? void 0 : rk.getBoundingClientRect().top) && void 0 !== jk ? jk : 0;
          return Math.ceil(kk + ck / 2) - Math.round(Yk)
        }

        function Sk() {
          var Rk;
          const Qk = kk.getBoundingClientRect(),
            wk = Math.ceil(Qk.bottom),
            yk = function() {
              var kk, Rk;
              const jk = Gk.map((kk => document.querySelector(kk))).filter((kk => null !== kk));
              Ck = Yk ? document.querySelector(Dk) : null;
              const Qk = null === (kk = Ck) || void 0 === kk ? void 0 : kk.closest(Lk),
                wk = null === (Rk = Ck) || void 0 === Rk ? void 0 : Rk.closest(`.${Ak}`);
              return Tk = Ik(rk, Tk, Ck && Qk && wk ? [...jk, Ck, Qk, wk] : jk), jk
            }(),
            Uk = function(kk) {
              if (!Ck) return null;
              const Rk = Ck.getBoundingClientRect();
              return Rk.height <= 0 ? null : dk(Ck, kk) ? lk(Rk.bottom) : null
            }(Qk),
            Bk = yk.filter((kk => {
              const Rk = kk.getBoundingClientRect();
              return Rk.width > 0 && Rk.height > 0 && Qk.left < Rk.right + ck && Qk.right > Rk.left - ck
            }));
          if (0 === Bk.length && !jk) return void bk(null, wk, Uk);
          const Sk = yk.find((kk => kk.matches(Ek)));
          bk(lk(Math.max(null !== (Rk = null === Sk || void 0 === Sk ? void 0 : Sk.getBoundingClientRect().bottom) && void 0 !== Rk ? Rk : 0, ...Bk.map((kk => kk.getBoundingClientRect().bottom)))), wk, Uk)
        }
        Uk.current = Sk;
        const qk = setInterval(Sk, Bk);
        Sk(), window.addEventListener("resize", Sk);
        const nk = (0, wk.p)(Qk.i, Sk);
        return () => {
          Uk.current = null, rk.disconnect(), clearInterval(qk), window.removeEventListener("resize", Sk), nk()
        }
      }), [kk, Rk, jk, Yk]), (0, rk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Uk.current) || void 0 === kk || kk.call(Uk)
      }), [Tk.top, Tk.belowToasts]), Tk
    }
  },
  12575: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      g: () => Yk
    });
    let rk = null;
    const Yk = function(kk) {
        const Rk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rk = Rk, () => {
          rk === Rk && (rk = null)
        }
      },
      Qk = () => {
        var kk;
        return null !== (kk = rk) && void 0 !== kk && kk.canCycle() ? rk.cycle : null
      }
  },
  66161: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      f: () => wk,
      j: () => Tk,
      n: () => yk,
      p: () => Ak,
      r: () => Ck,
      v: () => Uk
    });
    const rk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Yk = [0, 1, 2, 0, 2, 3],
      Qk = [4, 5];

    function wk(kk, Rk, jk, rk, Yk) {
      for (let wk = 0; wk < 6; wk++) Qk.includes(wk) === Yk && Ek(kk, Rk, jk, rk, wk)
    }

    function Tk(kk, Rk, jk, rk) {
      for (let Yk = 0; Yk < 6; Yk++) Ek(kk, Rk, jk, rk, Yk)
    }

    function ck(kk, Rk, jk, rk, Yk) {
      for (let Qk = 0; Qk < 3; Qk++) {
        const [wk, ck] = [(Qk + 1) % 3, (Qk + 2) % 3];
        for (const yk of [-1, 1])
          for (const Uk of [-1, 1]) {
            const Ak = [jk[0], jk[1], jk[2]];
            Ak[wk] += yk * rk[wk] / 2, Ak[ck] += Uk * rk[ck] / 2;
            const Ck = [Yk, Yk, Yk];
            Ck[Qk] = rk[Qk] + Yk, Tk(kk, Rk, Ak, Ck)
          }
      }
    }

    function yk(kk, Rk, jk, Qk, wk) {
      for (let Tk = 0; Tk < 6; Tk++)
        for (const ck of [0, 1]) {
          const [yk, Uk, Ak] = [ck + 2, ck + 1, (ck + 3) % 4], Ck = kk.length / 3;
          for (const [Rk, Yk] of [
              [ck, Uk],
              [yk, Uk],
              [yk, Ak],
              [ck, Ak]
            ])
            for (let ck = 0; ck < 3; ck++) {
              const yk = rk[3 * (4 * Tk + Rk) + ck],
                Uk = rk[3 * (4 * Tk + Yk) + ck];
              kk.push((yk + (Uk - yk) * wk) * Qk / 2 + jk[ck])
            }
          for (const kk of Yk) Rk.push(Ck + kk)
        }
    }

    function Uk(kk, Rk, jk) {
      const rk = [Rk[0] - kk[0], Rk[1] - kk[1], Rk[2] - kk[2]],
        Yk = [(kk[0] + Rk[0]) / 2, (kk[1] + Rk[1]) / 2, (kk[2] + Rk[2]) / 2],
        Qk = [];
      for (let wk = 0; wk < 3; wk++) {
        const Tk = (wk + 1) % 3,
          ck = (wk + 2) % 3;
        for (const yk of [kk[Tk], Rk[Tk]])
          for (const Uk of [kk[ck], Rk[ck]]) {
            const kk = [0, 0, 0],
              Rk = [jk, jk, jk];
            kk[wk] = Yk[wk], Rk[wk] = rk[wk] + jk, kk[Tk] = yk, kk[ck] = Uk, Qk.push([kk, Rk])
          }
      }
      return Qk
    }

    function Ak(kk, Rk, jk) {
      const rk = Rk[0][0],
        Yk = [],
        Qk = [];
      for (const [wk, ck] of Rk) Tk(Yk, Qk, [wk[0] - rk[0], wk[1] - rk[1], wk[2] - rk[2]], ck);
      return kk.createGameMesh({
        positions: Yk,
        indices: Qk
      }, jk, rk)
    }

    function Ck(kk, Rk, jk, rk) {
      const Yk = [],
        Qk = [];
      for (const [wk, ck, yk, Uk, Ak, Ck] of Rk) Tk(Yk, Qk, [Uk + .5, Ak + .5, Ck + .5], [wk, ck, yk]);
      return kk.createGameMesh({
        positions: Yk,
        indices: Qk
      }, jk, rk)
    }

    function Ek(kk, Rk, jk, Qk, wk) {
      let [Tk, ck, yk] = jk, [Uk, Ak, Ck] = Qk;
      const Ek = kk.length / 3;
      for (let Yk = 4 * wk; Yk < 4 * wk + 4; Yk++) kk.push(rk[3 * Yk] * Uk / 2 + Tk, rk[3 * Yk + 1] * Ak / 2 + ck, rk[3 * Yk + 2] * Ck / 2 + yk);
      for (const rk of Yk) Rk.push(Ek + rk)
    }
  },
  66345: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(66342);
    const Yk = 5,
      Qk = [0, 0, 0],
      wk = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Tk(kk, Rk, jk, Tk, ck, yk) {
      let [Uk, Ak, Ck] = Tk;
      const Ek = (Uk + .5 - jk[0]) ** 2 + (Ak - jk[1]) ** 2 + (Ck + .5 - jk[2]) ** 2;
      let Gk = null;
      Ek <= yk ** 2 && (Qk[0] = Uk + .5, Qk[1] = Ak + ck, Qk[2] = Ck + .5, Gk = Rk.projectWorldPosToViewport(Qk));
      const Lk = null !== Gk && Gk.x > -Yk && Gk.x < 100 + Yk && Gk.y > -Yk && Gk.y < 100 + Yk;
      return (0, rk.d)(kk, !Lk), Lk ? (wk.x = Gk.x, wk.y = Gk.y, wk.distSq = Ek, wk) : null
    }
  },
  66342: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      d: () => Qk
    });
    const rk = new WeakMap;

    function Yk(kk) {
      let Rk = rk.get(kk);
      return Rk || (Rk = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, rk.set(kk, Rk)), Rk
    }

    function Qk(kk, Rk) {
      const jk = Yk(kk);
      jk.hidden !== Rk && (jk.hidden = Rk, kk.hidden = Rk)
    }

    function wk(kk, Rk, jk) {
      const rk = Yk(kk);
      rk.x === Rk && rk.y === jk || (rk.x = Rk, rk.y = jk, kk.style.translate = `${Rk}vw ${jk}vh`)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);