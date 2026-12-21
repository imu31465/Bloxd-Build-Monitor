export const id = 21;
export const ids = [21];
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
  42260: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Yk,
      h: () => Qk
    });
    var rk = jk(76);

    function Yk(kk) {
      return Tk(kk, ck)
    }

    function Qk(kk) {
      return Tk(kk, yk)
    }

    function wk(kk) {
      return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
    }

    function Tk(kk, Rk) {
      const [, jk] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        if (0 === kk) return;
        const rk = window.setInterval((() => {
          const rk = Rk(kk);
          jk((Rk => (null === Rk || void 0 === Rk ? void 0 : Rk.endsAt) === kk && Rk.value === rk ? Rk : {
            endsAt: kk,
            value: rk
          }))
        }), 250);
        return () => {
          window.clearInterval(rk)
        }
      }), [kk, Rk]), Rk(kk)
    }

    function ck(kk) {
      return (kk - performance.now()) / 1e3
    }

    function yk(kk) {
      return Math.max(0, Math.ceil(ck(kk)))
    }
  },
  42290: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    const rk = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function Yk(kk, Rk, jk) {
      const Yk = Math.abs(kk - Rk),
        Qk = Date.now() - jk;
      for (const wk of rk)
        if (kk < wk.maxDist) return Yk >= wk.hardUpdateDist || Qk > wk.timeBetweenSoftChecks && Yk >= wk.softUpdateDist;
      return !1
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
  66563: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      var rk;
      const {
        width: Yk,
        height: Qk
      } = jk, wk = null !== (rk = kk.text) && void 0 !== rk ? rk : kk, Tk = (wk.x / 100 - .5) * Yk, ck = (wk.y / 100 - .5) * Qk, yk = Yk / 2 - Rk.x;
      if (null !== kk.text && Math.abs(Tk) <= yk && ck >= Rk.top - Qk / 2 && ck <= Qk / 2 - Rk.bottom) return {
        x: wk.x,
        y: wk.y
      };
      const Uk = Math.min(0 === Tk ? 1 / 0 : yk / Math.abs(Tk), ck > 0 ? (Qk / 2 - Rk.bottom) / ck : ck < 0 ? (Rk.top - Qk / 2) / ck : 1 / 0);
      return !Number.isFinite(Uk) || Uk < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Tk * Uk / Yk * 100,
        y: 50 + ck * Uk / Qk * 100
      }
    }
    jk.d(Rk, {
      b: () => rk
    })
  },
  66244: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    const rk = 1e3;

    function Yk(kk, Rk) {
      const jk = performance.now() + kk;
      return 0 !== Rk && Math.abs(jk - Rk) < rk ? Rk : jk
    }
  },
  66554: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck
    });
    var rk = jk(42290),
      Yk = jk(1528),
      Qk = jk(1583),
      wk = jk(66342),
      Tk = jk(66563);
    class ck {
      constructor(kk, Rk) {
        var jk;
        this.classes = kk, this.distanceKey = Rk, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.dE = !1, this.zB = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.zB), null === (jk = window.visualViewport) || void 0 === jk || jk.addEventListener("resize", this.zB)
      }
      bindMarker(kk) {
        const Rk = this.refs.get(kk);
        if (Rk) return Rk;
        const jk = Rk => {
          var rk;
          null === (rk = this.markers.get(kk)) || void 0 === rk || rk.stopObserving(), this.markers.delete(kk), Rk && !this.dE ? (this.markers.set(kk, this.mount(Rk)), this.refs.set(kk, jk)) : this.refs.delete(kk)
        };
        return this.refs.set(kk, jk), jk
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(kk) {
        this.render = kk
      }
      update(kk, Rk, jk, rk, Yk) {
        const Qk = this.markers.get(kk);
        Qk && (Qk.target ??= [0, 0, 0], Qk.target[0] = Rk, Qk.target[1] = jk, Qk.target[2] = rk, this.place(Qk), this.YY(Qk, Yk && Math.hypot(Rk - Yk[0], jk - Yk[1], rk - Yk[2])))
      }
      toggleClass(kk, Rk, jk) {
        var rk;
        null === (rk = this.markers.get(kk)) || void 0 === rk || rk.root.classList.toggle(Rk, jk)
      }
      dispose() {
        var kk;
        this.dE = !0, window.removeEventListener("resize", this.zB), null === (kk = window.visualViewport) || void 0 === kk || kk.removeEventListener("resize", this.zB);
        for (const Rk of this.markers.values()) Rk.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(kk) {
        const {
          render: Rk,
          viewport: jk
        } = this;
        if (!Rk || !kk.target) return;
        const rk = (50 - Rk.screenBandPct.y) / 100 * jk.height,
          Yk = {
            x: kk.halfSize.width + 8,
            top: kk.halfSize.height + 8,
            bottom: kk.halfSize.height + kk.labelsBelow + rk
          },
          Qk = Rk.projectWorldPosToViewport(kk.target),
          ck = null !== Qk && void 0 !== Qk ? Qk : Rk.projectWorldPosToScreenPos(kk.target),
          yk = (0, Tk.b)({
            x: ck.x,
            y: ck.y,
            text: Qk
          }, Yk, jk);
        (0, wk.c)(kk.root, Math.round(100 * yk.x) / 100, Math.round(100 * yk.y) / 100)
      }
      YY(kk, Rk) {
        if (null === Rk) return void(null !== kk.metres && (kk.metres = null, kk.distance.textContent = ""));
        const jk = Date.now();
        (null === kk.metres || (0, rk.b)(Rk, kk.metres, kk.metresShownAt)) && (kk.metres = Math.round(Rk), kk.metresShownAt = jk, kk.distance.textContent = (0, Yk.v)(Qk.i.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(kk.metres)
        }))
      }
      mount(kk) {
        const Rk = {
            root: kk,
            distance: kk.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          jk = kk.querySelector(`.${this.classes.labels}`),
          rk = new ResizeObserver((() => {
            Rk.halfSize = {
              width: Math.max(kk.offsetWidth, jk.offsetWidth) / 2,
              height: kk.offsetHeight / 2
            }, Rk.labelsBelow = jk.offsetTop + jk.offsetHeight - kk.offsetHeight, this.place(Rk)
          }));
        return rk.observe(kk, {
          box: "border-box"
        }), rk.observe(jk, {
          box: "border-box"
        }), Rk.stopObserving = () => {
          rk.disconnect()
        }, Rk
      }
    }
  },
  66534: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => UR
    });
    const rk = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Yk = jk(76),
      Qk = jk(4343),
      wk = jk(66540),
      Tk = jk(9670),
      ck = jk(42267),
      yk = jk(2375),
      Uk = jk(29);
    const Ak = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const Ck = 32;

    function Ek(kk, Rk, jk, rk) {
      return {
        tag: "line",
        attrs: {
          x1: kk,
          y1: Rk,
          x2: jk,
          y2: rk,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Gk(kk) {
      return {
        tag: "circle",
        attrs: {
          cx: Ck,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ck,
          r: kk,
          class: "Fill"
        }
      }
    }

    function Lk(kk, Rk) {
      return {
        tag: "path",
        attrs: {
          d: kk,
          "stroke-width": Rk
        }
      }
    }

    function Dk(kk, Rk, jk) {
      return {
        tag: "circle",
        attrs: {
          cx: Ck,
          cy: Ck,
          r: kk,
          "stroke-width": Rk,
          class: jk
        }
      }
    }

    function bk(kk, Rk, jk) {
      return {
        tag: "text",
        attrs: {
          x: kk,
          y: Rk,
          class: "Fill Label"
        },
        text: jk
      }
    }
    const Bk = {
      pistol: kk => [Ek(Ck, Ck - kk - 5, Ck, Ck - kk), Ek(Ck - kk - 5, Ck, Ck - kk, Ck), Ek(Ck + kk, Ck, Ck + kk + 5, Ck), Gk(1.4)],
      rifle: kk => [Ek(Ck, Ck - kk - 8, Ck, Ck - kk), Ek(Ck, Ck + kk, Ck, Ck + kk + 8), Ek(Ck - kk - 8, Ck, Ck - kk, Ck), Ek(Ck + kk, Ck, Ck + kk + 8, Ck), Gk(1)],
      smg: kk => {
        const Rk = Math.PI / 2,
          jk = [];
        for (let wk = 0; wk < 4; wk++) jk.push((Yk = wk * Rk + .35, Qk = (wk + 1) * Rk - .35, Lk(`M${Ck+(rk=6+kk)*Math.cos(Yk)} ${Ck+rk*Math.sin(Yk)} A${rk} ${rk} 0 0 1 ${Ck+rk*Math.cos(Qk)} ${Ck+rk*Math.sin(Qk)}`, 2)));
        var rk, Yk, Qk;
        return [...jk, Gk(1.4)]
      },
      shotgun: kk => [Dk(kk, 3, "Ring Outline"), Dk(kk, 1.5, "Ring")],
      marksman: kk => [Lk(`M${26-kk/2} ${39+kk/2} L32 33 L${38+kk/2} ${39+kk/2}`, 2), Ek(14 - kk, Ck, 24 - kk, Ck, 1.5), Ek(40 + kk, Ck, 50 + kk, Ck, 1.5), Ek(14 - kk, 30, 14 - kk, 34, 1.5), Ek(50 + kk, 30, 50 + kk, 34, 1.5)],
      machineGun: kk => {
        const Rk = 10 + kk,
          jk = [];
        for (const [rk, Yk] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) jk.push(Lk(`M${Ck+rk*Rk} ${Ck+Yk*(Rk-5)} L${Ck+rk*Rk} ${Ck+Yk*Rk} L${Ck+rk*(Rk-5)} ${Ck+Yk*Rk}`, 2));
        return [...jk, Ek(Ck, 28, Ck, 36, 1.5), Ek(28, Ck, 36, Ck, 1.5)]
      },
      launcher: () => [Ek(14, 30, 50, 30, 1.5), Ek(Ck, 24, Ck, 52, 1.5), Ek(28, 38, 36, 38, 1.5), Ek(29, 44, 35, 44, 1.5), Ek(30, 50, 34, 50, 1.5), bk(38, 40, "100"), bk(37, 46, "200"), Gk(1.4, 30)],
      melee: () => [Lk("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Gk(1.2)],
      throwable: () => [Gk(1.6)]
    };

    function Ik(kk) {
      let {
        tag: Rk,
        attrs: jk,
        text: rk
      } = kk, Yk = `<${Rk}`;
      for (const [Qk, wk] of Object.entries(jk)) Yk += ` ${Qk}="${wk}"`;
      return void 0 === rk ? `${Yk}/>` : `${Yk}>${rk}</${Rk}>`
    }
    class dk {
      constructor(kk, Rk) {
        this.api = kk, this.localPlayerId = Rk, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = kk => {
          this.element = kk, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, kk && !this.enabled && (kk.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, yk.getRemInPx)()))
        }, this.tokens = [Uk.l.subscribe("aimingOverlay", (kk => {
          this.sniperOverlay = "sniper" === kk
        })), Uk.l.subscribe("mouseState", (kk => {
          let {
            isDown: Rk
          } = kk;
          this.mouseDown = Rk
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      zK(kk) {
        kk !== this.enabled && (this.enabled = kk, this.drawnVisible = null, kk || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(kk, Rk) {
        var jk, rk;
        if (!this.enabled) return;
        const {
          api: Yk
        } = this, Qk = Yk.isAlive(this.localPlayerId) && null !== (jk = null === (rk = Yk.YV(this.localPlayerId)) || void 0 === rk ? void 0 : rk.name) && void 0 !== jk ? jk : null, wk = (Tk = Qk) && Ak[Tk] || null;
        var Tk;
        if (this.setOwnsCrosshair(null !== wk), !this.element) return;
        const ck = Yk.getHeldGunInaccuracy(),
          yk = null !== ck,
          Uk = null !== wk && !this.sniperOverlay && Yk.isCrosshairShown();
        if (Uk !== this.drawnVisible && (this.drawnVisible = Uk, this.element.style.display = Uk ? "block" : "none"), !Uk) return;
        const Ck = yk ? function(kk) {
            return "launcher" === kk || "melee" === kk || "throwable" === kk ? "none" : "shotgun" === kk ? "cone" : "offset"
          }(wk) : "none",
          Ek = null !== ck && void 0 !== ck ? ck : 0;
        "cone" === Ck ? this.drawCone(wk, this.coneRadiusVh(Ek, Rk) * this.gapPerVh, kk) : (this.coneDrawn = !1, this.draw(wk, "none" === Ck ? 2 : this.offsetGap(Ek)));
        const Gk = !yk && this.mouseDown;
        Gk !== this.drawnPressed && (this.drawnPressed = Gk, this.element.classList.toggle("Pressed", Gk))
      }
      dispose() {
        for (const kk of this.tokens) Uk.l.unsubscribe(kk);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(kk, Rk) {
        var jk, rk;
        kk !== this.drawnFamily ? (this.drawnFamily = kk, this.drawnGap = Rk, this.element.innerHTML = function(kk, Rk) {
          return `<svg viewBox="0 0 64 64">${Bk[kk](Rk).map(Ik).join("")}</svg>`
        }(kk, Rk), this.shapes = Array.from(null !== (jk = null === (rk = this.element.firstElementChild) || void 0 === rk ? void 0 : rk.children) && void 0 !== jk ? jk : [])) : Rk !== this.drawnGap && (this.drawnGap = Rk, function(kk, Rk, jk) {
          const rk = Bk[Rk](jk);
          for (let Yk = 0; Yk < rk.length; Yk++)
            for (const [Rk, jk] of Object.entries(rk[Yk].attrs)) {
              const rk = String(jk);
              kk[Yk].getAttribute(Rk) !== rk && kk[Yk].setAttribute(Rk, rk)
            }
        }(this.shapes, kk, Rk))
      }
      drawCone(kk, Rk, jk) {
        kk === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Rk - this.shownRadius) * (1 - Math.exp(-jk / 80)) : this.shownRadius = Rk, this.coneDrawn = !0, this.draw(kk, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(kk, Rk) {
        if (!(Rk > 0)) return 1;
        const jk = kk * Tk.f / 2;
        return Math.max(50 * Math.tan(jk) / Rk, 1)
      }
      offsetGap(kk) {
        const Rk = 2 + ((0, ck.g)(kk) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Rk) / 2)
      }
      setOwnsCrosshair(kk) {
        kk !== this.ownsCrosshair && (this.ownsCrosshair = kk, document.body.classList.toggle("FrontlineCustomCrosshair", kk))
      }
    }
    var lk = jk(1383),
      Sk = jk.n(lk),
      qk = jk(42236),
      nk = jk(42278),
      Kk = jk(1528),
      ak = jk(1963),
      pk = jk(42260),
      zk = jk(66549),
      Fk = jk(66244);
    const Hk = "frontlineHudChanged",
      Zk = "frontlineScoreboardChanged";
    class tk {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      xA(kk) {
        this.wire = kk, Uk.l.EA(Hk, kk, !0)
      }
      receiveScoreboard(kk) {
        const Rk = "scoreboard" === kk[0] ? (0, Fk.c)(kk[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: kk,
          endsAt: Rk
        }, Uk.l.EA(Zk, this.scoreboard, !0)
      }
    }
    var Xk = jk(1413);
    const xk = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Jk(kk) {
      let {
        className: Rk,
        point: jk
      } = kk;
      const [rk, Yk, Qk, wk, Tk, ck] = jk;
      return (0, Xk.jsxs)("div", {
        className: Sk()(Rk, `Owner-${Yk||"None"}`, `Leader-${wk||"None"}`, {
          Contested: Tk,
          Here: ck
        }),
        children: [(0, Xk.jsx)("span", {
          className: "FrontlinePointLetter",
          children: rk
        }), (0, Xk.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Qk}%`
          }
        })]
      })
    }
    const Nk = (0, Yk.memo)((function(kk) {
        let {
          points: Rk,
          markers: jk
        } = kk;
        const {
          t: rk
        } = (0, Kk.D)();
        return Rk ? (0, Xk.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Rk.map((kk => {
            const [Rk, , , , , , , Yk] = kk;
            return (0, Xk.jsxs)("div", {
              ref: jk.points.bindMarker(Rk),
              className: "FrontlinePointMarker",
              children: [(0, Xk.jsx)(Jk, {
                className: "FrontlinePointMarkerTile",
                point: kk
              }), (0, Xk.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Yk && (0, Xk.jsx)("span", {
                  className: Sk()("FrontlinePointMarkerHomeTurf", `Team-${Yk}`),
                  children: rk("frontlineHud:homeTurf", {
                    team: rk(xk[Yk])
                  })
                }), (0, Xk.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Rk)
          }))
        }) : null
      })),
      vk = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      fk = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function ik(kk) {
      let {
        hud: Rk,
        crosshair: jk,
        damage: rk,
        markers: Yk
      } = kk;
      const Qk = (0, ak.h)(Hk, Rk.getWire()),
        wk = (0, ak.h)(Zk, Rk.getScoreboard());
      return (0, Xk.jsxs)(Xk.Fragment, {
        children: [(0, Xk.jsx)(zk.b, {
          controller: rk
        }), (0, Xk.jsx)(Nk, {
          points: "scoreboard" === wk.wire[0] ? wk.wire[6] : null,
          markers: Yk
        }), (0, Xk.jsx)(sk, {
          view: wk
        }), (0, Xk.jsx)("div", {
          className: "FrontlineReticle",
          ref: jk.bindElement
        }), (0, Xk.jsx)(qk.f, {
          children: (0, Xk.jsx)(Vk, {
            wire: Qk
          })
        })]
      })
    }
    const Vk = (0, Yk.memo)((function(kk) {
        let {
          wire: Rk
        } = kk;
        const {
          t: jk
        } = (0, Kk.D)();
        if ("capture" === Rk[0]) {
          const [, kk, rk, Yk, Qk, wk, Tk] = Rk, ck = Math.round(Yk / 100 * 24);
          return (0, Xk.jsxs)("div", {
            className: Sk()("FrontlinePlate", `Status-${rk}`, `Leader-${Qk||"None"}`),
            children: [(0, Xk.jsx)(hk, {}), (0, Xk.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Xk.jsx)("span", {
                className: "FrontlineObjective",
                children: kk
              }), (0, Xk.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Xk.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: jk("frontlineHud:objective", {
                    point: kk,
                    friendly: wk,
                    enemy: Tk
                  })
                }), (0, Xk.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: jk(vk[rk])
                })]
              }), (0, Xk.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Yk).padStart(3, "0"), (0, Xk.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Xk.jsx)(Pk, {
              segments: 24,
              lit: ck
            })]
          })
        }
        if ("alert" === Rk[0]) {
          const [, kk, rk, Yk] = Rk;
          return (0, Xk.jsxs)("div", {
            className: Sk()("FrontlinePlate", "FrontlineAlert", `Tone-${Yk}`),
            children: [(0, Xk.jsx)(hk, {}), (0, Xk.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: jk(fk[kk])
            }), (0, Xk.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: rk
            })]
          })
        }
        return null
      })),
      sk = (0, Yk.memo)((function(kk) {
        let {
          view: Rk
        } = kk;
        const {
          t: jk
        } = (0, Kk.D)(), rk = (0, Yk.useRef)(null), Qk = function(kk, Rk) {
          const [jk, rk] = (0, Yk.useState)(!1);
          return (0, Yk.useLayoutEffect)((() => {
            const Rk = kk.current;
            if (!Rk) return;
            const jk = document.querySelector(`.${nk.l}`),
              Yk = document.querySelector(`.${nk.n}`),
              Qk = () => {
                var kk;
                const Qk = Rk.querySelector(".FrontlineTeamTrack"),
                  wk = (0, yk.getRemInPx)(),
                  Tk = Rk.getBoundingClientRect().width - 2 * (null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().width) && void 0 !== kk ? kk : 0),
                  ck = window.innerWidth / 2,
                  Uk = jk ? jk.getBoundingClientRect().right : 0,
                  Ak = Yk ? Yk.getBoundingClientRect().left : window.innerWidth,
                  Ck = Math.min(ck - Uk, Ak - ck) - nk.k - Tk / 2,
                  Ek = Ck < 6 * wk,
                  Gk = Ek ? (window.innerWidth - Tk) / 2 - nk.k : Ck;
                Rk.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Gk,14*wk)))}px`), rk(Ek)
              };
            Qk();
            const wk = new ResizeObserver(Qk);
            for (const kk of [Rk, jk, Yk]) kk && wk.observe(kk);
            return window.addEventListener("resize", Qk), () => {
              wk.disconnect(), window.removeEventListener("resize", Qk)
            }
          }), [kk, Rk]), jk
        }(rk, "scoreboard" === Rk.wire[0]);
        if ("scoreboard" !== Rk.wire[0]) return null;
        const [, wk, Tk, ck, Uk, , Ak] = Rk.wire, Ck = "Red" === wk ? "Blue" : "Red";
        return (0, Xk.jsxs)("div", {
          className: Sk()("FrontlineScoreboardContainer", {
            Below: Qk
          }),
          children: [(0, Xk.jsxs)("div", {
            ref: rk,
            className: "FrontlineScoreboard",
            children: [(0, Xk.jsx)(hk, {}), (0, Xk.jsx)(uk, {
              team: wk,
              tickets: Tk,
              goal: Uk,
              side: "Friendly"
            }), (0, Xk.jsx)("div", {
              className: "FrontlinePoints",
              children: Ak.map((kk => (0, Xk.jsx)(Jk, {
                className: "FrontlinePoint",
                point: kk
              }, kk[0])))
            }), (0, Xk.jsx)(uk, {
              team: Ck,
              tickets: ck,
              goal: Uk,
              side: "Enemy"
            })]
          }), (0, Xk.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Xk.jsx)(mk, {
              endsAt: Rk.endsAt
            }), (0, Xk.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: jk("frontlineHud:ticketGoal", {
                goal: Uk
              })
            })]
          })]
        })
      }));

    function uk(kk) {
      let {
        team: Rk,
        tickets: jk,
        goal: rk,
        side: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Kk.D)(), wk = String(jk).padStart(3, "0"), Tk = wk.search(/[1-9]/), ck = -1 === Tk ? wk : wk.slice(0, Tk), yk = Math.min(20, Math.floor(jk / rk * 20));
      return (0, Xk.jsxs)("div", {
        className: Sk()("FrontlineTeamScore", Yk, `Team-${Rk}`),
        children: [(0, Xk.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Xk.jsx)("span", {
            className: "Lead",
            children: ck
          }), -1 !== Tk && wk.slice(Tk)]
        }), (0, Xk.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Xk.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Qk(xk[Rk])
          }), (0, Xk.jsx)(Pk, {
            segments: 20,
            lit: yk
          })]
        })]
      })
    }

    function Pk(kk) {
      let {
        segments: Rk,
        lit: jk
      } = kk;
      return (0, Xk.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Rk
        }, ((kk, Rk) => (0, Xk.jsx)("i", {
          className: Sk()({
            Lit: Rk < jk
          })
        }, Rk)))
      })
    }

    function mk(kk) {
      let {
        endsAt: Rk
      } = kk;
      const jk = (0, pk.h)(Rk);
      return (0, Xk.jsx)("div", {
        className: Sk()("FrontlineClock", {
          Urgent: jk <= 60
        }),
        children: (0, pk.c)(jk)
      })
    }

    function hk() {
      return (0, Xk.jsxs)(Xk.Fragment, {
        children: [(0, Xk.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Xk.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var gk = jk(66554);
    class ek {
      constructor(kk) {
        this.hud = kk, this.points = new gk.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(kk, Rk) {
        this.points.setRender(kk);
        const jk = this.hud.getScoreboard().wire;
        if ("scoreboard" === jk[0] && this.points.hasMarkers())
          for (const [rk, , , , , , Yk] of jk[6]) Yk && this.points.update(rk, Yk[0], Yk[1] + 2.5, Yk[2], Rk)
      }
    }
    var Wk = jk(9464),
      Ok = jk(4929);
    const Mk = "frontlineRoundEndChanged";
    class kR {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      xA(kk) {
        const Rk = "roundEnd" === kk[0] ? performance.now() + kk[5] : 0;
        this.view = {
          wire: kk,
          key: this.view.key + 1,
          endsAt: Rk
        }, Uk.l.EA(Mk, this.view, !0)
      }
    }
    var RR = jk(4055);
    const jR = (0, Yk.lazy)((() => (0, Ok.e)(Promise.all([jk.e(328), jk.e(300)]).then((() => jk(68706))), (kk => kk.FrontlineMvpLineup)))),
      rR = [4800, 4e3, 3200],
      YR = [1, 0, 2],
      QR = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      wR = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function TR(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, ak.h)(Mk, Rk.getView()),
        rk = (0, pk.f)(jk.endsAt);
      return "roundEnd" !== jk.wire[0] || 1e3 * rk < -2e3 ? null : (0, Xk.jsx)(cR, {
        wire: jk.wire,
        secondsLeft: Math.max(0, Math.ceil(rk))
      }, jk.key)
    }
    const cR = (0, Yk.memo)((function(kk) {
      let {
        wire: Rk,
        secondsLeft: jk
      } = kk;
      const {
        t: Qk
      } = (0, Kk.D)();
      (0, Yk.useEffect)((() => (0, RR.i)()), []);
      const [, wk, Tk, ck, yk, , Uk, Ak] = Rk, Ck = (0, Yk.useMemo)((() => YR.filter((kk => kk < Ak.length))), [Ak]), Ek = (0, Yk.useMemo)((() => Ck.map((kk => {
        const [, , , , , Rk, jk] = Ak[kk];
        return {
          cosmetics: rk.map(((kk, jk) => [kk, Rk[jk]])),
          size: 0 === kk ? 1.15 : .85,
          heldGun: {
            name: jk,
            aimed: 0 === kk
          },
          showAfterMs: rR[kk]
        }
      }))), [Ak, Ck]);
      return (0, Xk.jsxs)("div", {
        className: Sk()("FrontlineRoundEnd", `Result-${wk}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Xk.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Xk.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Xk.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Xk.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Xk.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Gk = Qk(QR[wk]), /\p{Script=Arabic}/u.test(Gk) ? [Gk] : (0, Wk.c)(Gk)).map(((kk, Rk) => (0, Xk.jsx)("span", {
              style: {
                "--letter": Rk
              },
              children: kk
            }, Rk)))]
          }), (0, Xk.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Tk && "victory" === wk && (0, Xk.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Qk("frontlineRoundEnd:comeback")
            }), (0, Xk.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Xk.jsx)("b", {
                className: "Friendly",
                children: ck
              }), " \u2013 ", (0, Xk.jsx)("b", {
                className: "Enemy",
                children: yk
              })]
            })]
          })]
        }), Ck.length > 0 && (0, Xk.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Ck.length
          },
          children: [(0, Xk.jsx)(Yk.Suspense, {
            fallback: null,
            children: (0, Xk.jsx)(jR, {
              className: "FrontlineRoundEndLineup",
              players: Ek
            })
          }), Ck.map((kk => (0, Xk.jsx)(yR, {
            mvp: Ak[kk],
            place: kk
          }, kk)))]
        }), (0, Xk.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Qk("frontlineRoundEnd:nextFront", {
            map: Uk,
            seconds: String(jk)
          })
        })]
      });
      var Gk
    }));

    function yR(kk) {
      let {
        mvp: Rk,
        place: jk
      } = kk;
      const {
        t: rk
      } = (0, Kk.D)(), [Yk, Qk, wk, Tk, ck] = Rk, [yk, Uk] = rk(function(kk, Rk) {
        return 1 === Rk && "damage" !== kk ? `frontlineRoundEnd:${kk}One` : `frontlineRoundEnd:${kk}`
      }(wk, Tk), {
        name: "\0",
        count: Tk.toLocaleString()
      }).split("\0");
      return (0, Xk.jsxs)("div", {
        className: Sk()("FrontlineMvpCard", `Place-${jk+1}`, `Team-${Qk}`),
        style: {
          "--revealMs": `${rR[jk]}ms`
        },
        children: [(0, Xk.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Xk.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Xk.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: rk(wR[jk])
        }), (0, Xk.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [yk, (0, Xk.jsx)("span", {
            className: "FrontlineMvpName",
            children: Yk
          }), Uk]
        }), (0, Xk.jsx)("div", {
          className: "FrontlineMvpKit",
          children: ck
        })]
      })
    }
    const UR = function(kk, Rk, jk, rk) {
      let {
        localPlayerId: Tk
      } = rk;
      const ck = new tk,
        yk = new kR;
      let Uk = null,
        Ak = null,
        Ck = null,
        Ek = null,
        Gk = null,
        Lk = [!1, !1];
      const Dk = () => {
        var kk, Rk;
        const [jk, rk] = Lk;
        null === (kk = Ak) || void 0 === kk || kk.zK(!jk), null === (Rk = Ck) || void 0 === Rk || Rk.zK(!rk)
      };
      return {
        onCreate: kk => {
          Uk = kk, Ak = new dk(kk, Tk), Ck = new wk.d(kk, Tk), Ek = new ek(ck), Dk(), Gk = (0, Qk.V)((0, Yk.createElement)(Yk.Fragment, null, (0, Yk.createElement)(ik, {
            hud: ck,
            crosshair: Ak,
            damage: Ck,
            markers: Ek
          }), (0, Yk.createElement)(TR, {
            controller: yk
          })))
        },
        onClose: () => {
          var kk, Rk, jk, rk;
          null === (kk = Gk) || void 0 === kk || kk(), null === (Rk = Ak) || void 0 === Rk || Rk.dispose(), Ak = null, null === (jk = Ck) || void 0 === jk || jk.dispose(), Ck = null, null === (rk = Ek) || void 0 === rk || rk.points.dispose(), Ek = null, Uk = null
        },
        onAfterRender: (kk, Rk) => {
          var jk, rk, Yk, Qk, wk;
          null === (jk = Ak) || void 0 === jk || jk.frame(kk, Rk.tanHalfFovY), null === (rk = Ck) || void 0 === rk || rk.frame(Rk.cameraHeading), null === (Yk = Ek) || void 0 === Yk || Yk.frame(Rk, null !== (Qk = null === (wk = Uk) || void 0 === wk ? void 0 : wk.getPositionView(Tk)) && void 0 !== Qk ? Qk : null)
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          "frontlineHud" === kk ? ck.xA(Rk) : "frontlineScoreboard" === kk ? ck.receiveScoreboard(Rk) : "frontlineRoundEnd" === kk ? yk.xA(Rk) : "frontlinePrefs" === kk && (Lk = Rk, Dk())
        }
      }
    }
  },
  66549: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(76),
      Yk = jk(1413);
    const Qk = (0, rk.memo)((function(kk) {
      let {
        controller: Rk
      } = kk;
      return (0, Yk.jsxs)("div", {
        className: "DamageFeedback",
        ref: Rk.bindElement,
        children: [(0, Yk.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Yk.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Yk.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66540: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk
    });
    var rk = jk(4323),
      Yk = jk(29);
    const Qk = "DamageFeedbackArcsShown",
      wk = "DamageFeedbackLowShown",
      Tk = .45,
      ck = .2;
    class yk {
      constructor(kk, Rk) {
        let {
          arcs: jk = !0,
          edgeGlow: rk = !0,
          lowHealthShade: Qk = !0,
          enabled: wk = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = kk, this.localPlayerId = Rk, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Mr = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = kk => {
          var Rk, jk;
          this.clearHits(), this.root = kk, this.lowLayer = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackLow")) && void 0 !== Rk ? Rk : null, this.arcLayer = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackArcs")) && void 0 !== jk ? jk : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: jk,
          edgeGlow: rk,
          lowHealthShade: Qk
        }, this.enabled = wk, this.token = Yk.l.subscribe("damagedByOtherPlayer", (kk => {
          let {
            direction: Rk,
            er: jk
          } = kk;
          this.onHurt(Rk, jk)
        })), this.syncHealth(), this.showBodyClasses()
      }
      zK(kk) {
        kk !== this.enabled && (this.enabled = kk, this.showBodyClasses(), kk || this.clearHits(), this.showRoot())
      }
      frame(kk) {
        this.syncHealth(), this.cameraHeading = kk;
        for (const Rk of this.arcs) this.drawArcAngle(Rk)
      }
      dispose() {
        Yk.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Qk, wk)
      }
      showBodyClasses() {
        document.body.classList.toggle(Qk, this.enabled && this.parts.arcs), document.body.classList.toggle(wk, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var kk;
        const Rk = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          jk = null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.watchingId) && void 0 !== kk ? kk : null;
        jk !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = jk);
        const Yk = (0, rk.f)(Rk, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Qk = (0, rk.f)(Rk, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          wk = (0, rk.f)(Rk, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Yk, this.readHealth) && Object.is(Qk, this.readShield) && Object.is(wk, this.readMaxHealth)) return;
        if (this.readHealth = Yk, this.readShield = Qk, this.readMaxHealth = wk, null === Yk || void 0 === Yk || !wk) return this.lastHealthPool = null, this.maxHealth = null, this.Mr = 1, this.dead = !1, void this.drawLow();
        const Tk = Yk + (null !== Qk && void 0 !== Qk ? Qk : 0);
        if (null !== this.lastHealthPool && Tk < this.lastHealthPool) {
          const kk = performance.now(),
            Rk = (this.lastHealthPool - Tk) / wk;
          this.lastDrop = kk - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Rk,
            at: this.lastDrop.at
          } : {
            frac: Rk,
            at: kk
          }
        }
        this.dead = Yk <= 0, this.dead && this.clearHits(), this.lastHealthPool = Tk, this.maxHealth = wk, this.Mr = Yk > 0 ? Yk / wk : 1, this.drawLow()
      }
      onHurt(kk, Rk) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const jk = Math.min(1, this.takeDamageFrac(Rk) / .3);
        null !== kk && this.parts.arcs && this.showArc(kk, jk), this.parts.edgeGlow && this.flashEdge(null === kk ? null : kk - this.cameraHeading, .4 + .6 * jk)
      }
      takeDamageFrac(kk) {
        if (void 0 !== kk && this.maxHealth) return kk / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Rk
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Rk
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const kk = Ak((Tk - this.Mr) / .25),
          Rk = Ak((ck - this.Mr) / .15000000000000002),
          jk = this.Mr < Tk;
        this.lowLayer.classList.toggle("Active", jk), this.lowLayer.classList.toggle("Critical", this.Mr < ck), this.lowLayer.style.opacity = String(jk ? .55 + .3 * kk + .15 * Rk : 0)
      }
      showArc(kk, Rk) {
        var jk, rk;
        if (!this.arcLayer) return;
        let Yk = this.arcs.find((Rk => Uk(Rk.direction, kk) < .6));
        if (!Yk) {
          const Rk = document.createElement("div");
          Rk.className = "DamageFeedbackArc", Rk.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Rk), Yk = {
            element: Rk,
            direction: kk,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Yk)
        }
        Yk.direction = kk, this.drawArcAngle(Yk);
        const Qk = Yk.fade ? Number(getComputedStyle(Yk.element).opacity) : 0;
        null === (jk = Yk.fade) || void 0 === jk || jk.cancel(), null === (rk = Yk.pop) || void 0 === rk || rk.cancel(), Yk.element.style.opacity = "1";
        const wk = Yk.element.animate([{
          opacity: Qk
        }, {
          opacity: 1
        }], 144);
        Yk.fade = wk, Yk.pop = Yk.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Rk
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Tk = Yk;
        wk.onfinish = () => {
          if (Tk.fade !== wk) return;
          const kk = Tk.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          kk.startTime = wk.startTime, Tk.fade = kk, kk.onfinish = () => {
            Tk.fade === kk && (Tk.element.remove(), Ck(this.arcs, Tk))
          }
        }
      }
      drawArcAngle(kk) {
        const Rk = kk.direction - this.cameraHeading;
        (null === kk.drawnAngle || Math.abs(Rk - kk.drawnAngle) > .005) && (kk.drawnAngle = Rk, kk.element.style.rotate = `${Rk}rad`)
      }
      flashEdge(kk, Rk) {
        var jk, rk, Yk;
        if (!this.root) return;
        let Qk = this.flashes.find((Rk => null === Rk.angle || null === kk ? Rk.angle === kk : Uk(Rk.angle, kk) < .5));
        if (!Qk) {
          const Rk = document.createElement("div");
          Rk.className = "DamageFeedbackFlash";
          const jk = Rk.appendChild(document.createElement("div"));
          jk.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Rk, this.arcLayer), Qk = {
            element: Rk,
            glow: jk,
            angle: kk,
            level: 0,
            animation: null
          }, this.flashes.push(Qk)
        }
        const wk = null === (jk = Qk.animation) || void 0 === jk || null === (rk = jk.effect) || void 0 === rk ? void 0 : rk.getComputedTiming().progress,
          Tk = null === wk || void 0 === wk ? 0 : Qk.level * (1 - wk);
        Qk.level = Math.min(1, Math.max(Rk, Tk + .6 * Rk)), Qk.angle = kk;
        const {
          x: ck,
          y: yk,
          rx: Ak,
          ry: Ek
        } = function(kk, Rk) {
          const jk = window.innerWidth,
            rk = window.innerHeight;
          if (null === kk) return {
            x: jk / 2,
            y: rk / 2,
            rx: 0,
            ry: 0
          };
          const Yk = Math.sin(kk),
            Qk = -Math.cos(kk),
            wk = jk / 2 / Math.max(1e-6, Math.abs(Yk)),
            Tk = rk / 2 / Math.max(1e-6, Math.abs(Qk)),
            ck = Math.min(wk, Tk),
            yk = Math.round(jk / 2 + Yk * ck),
            Uk = Math.round(rk / 2 + Qk * ck),
            Ak = rk / 100 * (.85 + .25 * Rk),
            Ck = wk <= Tk,
            Ek = Math.round((Ck ? 30 : 74) * Ak),
            Gk = Math.round((Ck ? 58 : 26) * Ak);
          return {
            x: yk,
            y: Uk,
            rx: Ek,
            ry: Gk
          }
        }(kk, Qk.level), {
          style: Gk
        } = Qk.glow;
        Qk.glow.classList.toggle("Everywhere", null === kk), Gk.setProperty("--glowX", `${ck}px`), Gk.setProperty("--glowY", `${yk}px`), Gk.setProperty("--glowRx", `${Ak}px`), Gk.setProperty("--glowRy", `${Ek}px`), Qk.element.style.transformOrigin = `${ck}px ${yk}px`, null === (Yk = Qk.animation) || void 0 === Yk || Yk.cancel();
        const Lk = Qk.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Qk.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Qk.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Qk.level
        });
        Qk.animation = Lk;
        const Dk = Qk;
        Lk.onfinish = () => {
          Dk.animation === Lk && (Dk.element.remove(), Ck(this.flashes, Dk))
        }
      }
      clearHits() {
        for (const rk of this.arcs) {
          var kk, Rk;
          null === (kk = rk.fade) || void 0 === kk || kk.cancel(), rk.fade = null, null === (Rk = rk.pop) || void 0 === Rk || Rk.cancel(), rk.element.remove()
        }
        this.arcs.length = 0;
        for (const rk of this.flashes) {
          var jk;
          null === (jk = rk.animation) || void 0 === jk || jk.cancel(), rk.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Uk(kk, Rk) {
      return Math.abs(Math.atan2(Math.sin(kk - Rk), Math.cos(kk - Rk)))
    }

    function Ak(kk) {
      return Math.max(0, Math.min(1, kk))
    }

    function Ck(kk, Rk) {
      const jk = kk.indexOf(Rk); - 1 !== jk && kk.splice(jk, 1)
    }
  },
  9464: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    const rk = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Yk(kk) {
      return null === rk ? Array.from(kk) : Array.from(rk.segment(kk), (kk => {
        let {
          segment: Rk
        } = kk;
        return Rk
      }))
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
  },
  9832: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);