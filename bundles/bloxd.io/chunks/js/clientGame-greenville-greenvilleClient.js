export const id = 23;
export const ids = [23];
export const modules = {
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
  43145: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(43154);
    async function Yk() {
      const {
        averageColors: kk
      } = await jk.e(10).then((() => jk(39373)));
      return new rk.c(kk)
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
  66330: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      e: () => Tk
    });
    var rk = jk(472),
      Yk = jk(39112),
      Qk = jk(6308);

    function wk(kk) {
      const Rk = (0, Qk.d)(kk);
      return (0, rk.Wb)(kk, void 0 === Rk ? void 0 : (0, Yk.displayNameOf)(Rk))
    }

    function Tk(kk, Rk) {
      return kk(wk(Rk))
    }
  },
  66571: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Ww
    });
    const rk = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Yk = jk(76),
      Qk = jk(29),
      wk = jk(66576),
      Tk = jk(4349),
      ck = jk(4343),
      yk = jk(66554),
      Uk = jk(4824);
    const Ak = "greenvilleBackpackView";
    class Ck {
      constructor(kk, Rk) {
        this.EA = kk, this.onCentredBurst = Rk, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      xA(kk) {
        if ("hide" === kk[0]) this.view = null;
        else if ("show" === kk[0]) {
          var Rk, jk;
          const [, rk, Yk, Qk, wk] = kk;
          this.view = {
            bag: rk,
            capacity: Yk,
            shardsPerItem: Qk,
            pile: wk.flatMap((kk => {
              let [Rk, jk] = kk;
              return Array(jk).fill(Rk)
            })),
            total: wk.reduce(((kk, Rk) => {
              let [, jk] = Rk;
              return kk + jk
            }), 0),
            contents: wk,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Rk = null === (jk = this.view) || void 0 === jk ? void 0 : jk.unload) && void 0 !== Rk ? Rk : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${kk[0]} with no backpack shown`);
          if ("unload" === kk[0]) {
            const Rk = this.view.total >= this.view.capacity && !(0, Uk.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: kk[1],
                bursting: Rk
              }
            }, Rk && this.startBurst()
          } else {
            var rk, Yk;
            const Rk = kk[1],
              jk = this.view.contents.find((kk => {
                let [jk] = kk;
                return jk === Rk
              })),
              Qk = this.view.contents.filter((kk => {
                let [jk] = kk;
                return jk !== Rk
              })),
              wk = null !== (rk = null === jk || void 0 === jk ? void 0 : jk[1]) && void 0 !== rk ? rk : 0,
              Tk = null !== (Yk = null === jk || void 0 === jk ? void 0 : jk[2]) && void 0 !== Yk ? Yk : 0;
            "shard" === kk[0] ? this.view = {
              ...this.view,
              contents: [...Qk, [Rk, wk, Tk + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Qk, [Rk, wk + 1, 0]],
              pile: [...this.view.pile, Rk],
              arrival: {
                item: Rk,
                token: ++this.arrivalToken,
                fromShards: Tk > 0
              }
            }
          }
        }
        this.EA(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var kk;
          this.burstTimer = null;
          const Rk = null === (kk = this.view) || void 0 === kk ? void 0 : kk.unload;
          Rk && (this.view = {
            ...this.view,
            unload: {
              ...Rk,
              bursting: !1
            }
          }, this.EA(this.view))
        }), 900)
      }
    }
    var Ek = jk(1383),
      Gk = jk.n(Ek),
      Lk = jk(42236),
      Dk = jk(2757),
      bk = jk(5331),
      Bk = jk(1963);
    const Ik = jk.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const dk = jk.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var lk = jk(1413);
    const Sk = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: Ik,
          front: dk
        }
      },
      qk = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      nk = (0, Yk.forwardRef)((function(kk, Rk) {
        let {
          bag: jk,
          contents: rk,
          pile: Yk,
          capacity: Qk,
          full: wk,
          children: Tk
        } = kk;
        const ck = Sk[jk];
        return (0, lk.jsxs)("div", {
          ref: Rk,
          className: Gk()("GreenvilleBackpackBag", ck.className, {
            Full: wk
          }),
          children: [Tk, (0, lk.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: ck.back,
            alt: "",
            draggable: !1
          }), "rucksack" === jk && (0, lk.jsx)(ak, {
            contents: rk,
            capacity: Qk
          }), "basket" === jk && (0, lk.jsx)(pk, {
            pile: Yk
          }), null !== ck.front && (0, lk.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: ck.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Kk() {
      for (const {
          back: kk,
          front: Rk
        }
        of Object.values(Sk))
        for (const jk of null === Rk ? [kk] : [kk, Rk]) {
          const kk = new Image;
          kk.src = jk, kk.decode().catch((kk => {
            console.error("[greenville] bag art failed to load", jk, kk)
          }))
        }
    }

    function ak(kk) {
      let {
        contents: Rk,
        capacity: jk
      } = kk;
      const rk = [...Rk].sort(((kk, Rk) => {
        let [jk] = kk, [rk] = Rk;
        return jk.localeCompare(rk)
      }));
      let Yk = 0;
      return (0, lk.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: rk.map((kk => {
          let [Rk, rk] = kk;
          const Qk = Math.min(1 - Yk, rk / jk),
            wk = (0, lk.jsx)(zk, {
              item: Rk,
              below: Yk,
              share: Qk
            }, Rk);
          return Yk += Qk, wk
        }))
      })
    }

    function pk(kk) {
      let {
        pile: Rk
      } = kk;
      return (0, lk.jsx)(lk.Fragment, {
        children: Rk.map(((kk, Rk) => {
          const [jk, rk, Yk] = qk[Rk];
          return (0, lk.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${jk}%`,
              top: `${rk}%`,
              rotate: `${Yk}deg`
            },
            children: (0, lk.jsx)(Dk.c, {
              itemName: kk,
              amount: 0
            })
          }, Rk)
        }))
      })
    }
    const zk = (0, Yk.memo)((function(kk) {
      let {
        item: Rk,
        below: jk,
        share: rk
      } = kk;
      return (0, lk.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${jk})`,
          height: `calc(var(--rise) * ${rk} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((kk, jk) => (0, lk.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, lk.jsx)(Dk.c, {
            itemName: Rk,
            amount: 0
          })
        }, jk)))
      })
    }));
    var Fk = jk(94),
      Hk = jk(21),
      Zk = jk(2575),
      tk = jk(1528);
    const Xk = [{
      transform: "scale(1)"
    }, {
      transform: "scale(1.18, 0.78)",
      offset: .2
    }, {
      transform: "scale(0.88, 1.22) rotate(-5deg)",
      offset: .45
    }, {
      transform: "scale(1.05, 0.96) rotate(3deg)",
      offset: .7
    }, {
      transform: "scale(1)"
    }];

    function xk(kk, Rk) {
      const jk = kk.getBoundingClientRect(),
        rk = Rk.left + Rk.width / 2 - (jk.left + jk.width / 2);
      return kk.animate([{
        transform: `translate(${rk}px, ${Rk.bottom-jk.bottom}px) scale(${Rk.width/jk.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Jk(kk) {
      let {
        view: Rk,
        bursting: jk,
        leaving: rk,
        bagRef: Qk,
        cornerBag: wk,
        leftFrom: Tk
      } = kk;
      const {
        t: ck
      } = (0, tk.D)(), {
        isTouchScreen: yk
      } = (0, Hk.p)(["isTouchScreen"]), Ak = (0, Yk.useRef)(null), Ck = (0, Yk.useRef)(jk).current;
      return (0, Yk.useLayoutEffect)((() => {
        const kk = Ak.current,
          Rk = Ck || (0, Uk.b)() ? null : xk(kk, wk.current.getBoundingClientRect());
        return () => {
          Tk.current = kk.getBoundingClientRect(), null === Rk || void 0 === Rk || Rk.cancel()
        }
      }), [Ck, wk, Tk]), (0, Yk.useLayoutEffect)((() => {
        if (!jk || (0, Uk.b)()) return;
        const kk = Qk.current.animate(Xk, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          kk.cancel()
        }
      }), [jk, Qk]), (0, Fk.createPortal)((0, lk.jsxs)("div", {
        className: Gk()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Rk.bag,
          Bursting: jk,
          Leaving: rk
        }),
        role: "status",
        children: [(0, lk.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: ck("basket" === Rk.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, lk.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, lk.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, lk.jsx)("div", {
            ref: Ak,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, lk.jsx)(nk, {
              ref: Qk,
              bag: Rk.bag,
              contents: Rk.contents,
              pile: Rk.pile,
              capacity: Rk.capacity,
              full: !jk
            })
          })]
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Rk.bag && ck("greenvilleGame:basketReturnClerk"), "rucksack" === Rk.bag && yk && ck("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Rk.bag && !yk && (0, lk.jsxs)(lk.Fragment, {
            children: [(0, lk.jsx)(Zk.e, {
              noaAction: "SpecialAction2"
            }), ck("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Nk = jk(2604),
      vk = jk(66585);
    const fk = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let ik = 1;

    function Vk(kk) {
      let {
        x: Rk,
        y: jk
      } = kk;
      return {
        x: Math.min(Math.max(Rk, 32), window.innerWidth - 32),
        y: Math.min(Math.max(jk, 32), window.innerHeight - 32)
      }
    }

    function sk(kk) {
      let {
        unload: Rk,
        from: jk
      } = kk;
      const rk = (0, bk.e)(),
        [Qk, wk] = (0, Yk.useState)([]),
        [Tk, ck] = (0, Yk.useState)([]),
        yk = (0, Yk.useRef)(null),
        Ak = (0, Yk.useRef)(null === Rk || void 0 === Rk ? void 0 : Rk.token);
      (0, Yk.useLayoutEffect)((() => {
        if (null !== Rk && Rk.token !== Ak.current && (Ak.current = Rk.token, !rk && !(0, Uk.b)())) {
          const kk = function(kk, Rk) {
            const jk = Math.max(1, Math.min(4, Math.floor(14 / kk.items.length))),
              rk = [];
            for (const [Qk, wk] of kk.items) {
              const kk = Math.min(wk, jk);
              for (let Rk = 0; Rk < kk; Rk++) rk.push({
                item: Qk,
                gain: Rk === kk - 1 ? wk : null
              })
            }
            const Yk = {
              x: Rk.left + Rk.width / 2,
              y: Rk.top + .55 * Rk.height
            };
            return rk.map(((kk, jk) => {
              let {
                item: Qk,
                gain: wk
              } = kk;
              const Tk = (240 * (jk + .5) / rk.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                ck = Rk.height * (.6 + .35 * Math.random());
              return {
                id: ik++,
                item: Qk,
                order: jk,
                from: Yk,
                burstTo: Vk({
                  x: Yk.x + Math.cos(Tk) * ck,
                  y: Yk.y + Math.sin(Tk) * ck
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: wk
              }
            }))
          }(Rk, jk.current.getBoundingClientRect());
          wk((Rk => [...Rk, ...kk]))
        }
      }), [Rk]), (0, Yk.useEffect)((() => () => {
        var kk;
        null === (kk = yk.current) || void 0 === kk || kk.cancel()
      }), []);
      const Ck = (0, Yk.useCallback)(((kk, Rk) => {
          var jk;
          null !== Rk && void 0 !== Rk && Rk.slot && (null === (jk = yk.current) || void 0 === jk || jk.cancel(), yk.current = Rk.element.animate(fk, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Rk && null !== kk.gain) {
            const jk = Rk.element.getBoundingClientRect(),
              rk = {
                id: kk.id,
                item: kk.item,
                count: kk.gain,
                at: {
                  x: jk.left + jk.width / 2,
                  y: jk.top
                }
              };
            ck((kk => [...kk, rk]))
          }
          wk((Rk => Rk.filter((Rk => Rk.id !== kk.id))))
        }), []),
        Ek = (0, Yk.useCallback)((kk => {
          ck((Rk => Rk.filter((Rk => Rk.id !== kk))))
        }), []);
      return (0, Fk.createPortal)((0, lk.jsxs)(lk.Fragment, {
        children: [Qk.map((kk => (0, lk.jsx)(Pk, {
          flight: kk,
          onLanded: Ck
        }, kk.id))), Tk.map((kk => (0, lk.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: kk.at.x,
            top: kk.at.y
          },
          onAnimationEnd: () => {
            Ek(kk.id)
          },
          children: ["+", kk.count, (0, lk.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, lk.jsx)(Dk.c, {
              itemName: kk.item,
              amount: 0
            })
          })]
        }, kk.id)))]
      }), document.body)
    }

    function uk(kk, Rk, jk) {
      let {
        x: rk,
        y: Yk
      } = kk;
      return `translate(${rk}px, ${Yk}px) scale(${Rk}) rotate(${jk}deg)`
    }

    function Pk(kk) {
      let {
        flight: Rk,
        onLanded: jk
      } = kk;
      const rk = (0, Yk.useRef)(null);
      return (0, Yk.useEffect)((() => {
        const {
          from: kk,
          burstTo: Yk,
          spinDeg: Qk,
          order: wk
        } = Rk, Tk = rk.current, ck = Tk.animate([{
          transform: uk(kk, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: uk(Yk, 1.3, Qk),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * wk,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let yk = null;
        return ck.onfinish = () => {
          const kk = function(kk) {
            const Rk = Nk.gameBridge.latest("hotbar").items.findIndex((Rk => (null === Rk || void 0 === Rk ? void 0 : Rk.name) === kk)),
              jk = -1 === Rk ? null : (0, vk.e)(Rk);
            if (null !== jk) return {
              element: jk,
              slot: !0
            };
            const rk = document.querySelector(".HotBar");
            return null === rk ? null : {
              element: rk,
              slot: !1
            }
          }(Rk.item);
          if (null === kk) return void jk(Rk, null);
          const rk = kk.element.getBoundingClientRect();
          yk = Tk.animate([{
            transform: uk(Yk, 1.3, Qk),
            easing: "ease-out"
          }, {
            transform: uk({
              x: Yk.x,
              y: Yk.y - 24
            }, 1.4, 1.1 * Qk),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: uk({
              x: rk.left + rk.width / 2,
              y: rk.top + rk.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * wk,
            fill: "both"
          }), yk.onfinish = () => {
            jk(Rk, kk)
          }
        }, () => {
          ck.onfinish = null, ck.cancel(), null !== yk && (yk.onfinish = null, yk.cancel())
        }
      }), [Rk, jk]), (0, lk.jsx)("div", {
        ref: rk,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, lk.jsx)(Dk.c, {
          itemName: Rk.item,
          amount: 0
        })
      })
    }
    const mk = 1800,
      hk = [{
        transform: "scale(1)"
      }, {
        transform: "scale(1.12, 0.86)",
        offset: .3
      }, {
        transform: "scale(0.96, 1.05)",
        offset: .65
      }, {
        transform: "scale(1)"
      }],
      gk = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let ek = 1;

    function Wk(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(Ak, null), (0, Yk.useEffect)(Kk, []);
      const jk = Rk.getView();
      return null === jk ? null : (0, lk.jsx)(Lk.f, {
        placement: "bottomLeft",
        children: (0, lk.jsx)(Ok, {
          view: jk
        })
      })
    }

    function Ok(kk) {
      let {
        view: Rk
      } = kk;
      const jk = (0, bk.e)(),
        [rk, Qk] = (0, Yk.useState)([]),
        wk = (0, Yk.useRef)(null),
        Tk = (0, Yk.useRef)(null),
        ck = (0, Yk.useRef)(null),
        yk = (0, Yk.useRef)(null),
        Ak = (0, Yk.useRef)([]),
        Ck = (0, Yk.useRef)({
          arrival: Rk.arrival,
          showToken: Rk.showToken
        }),
        {
          arrival: Ek,
          showToken: Lk,
          unload: Bk
        } = Rk,
        Ik = null !== Bk && Bk.bursting;
      (0, Yk.useLayoutEffect)((() => {
        var kk;
        if (Lk !== Ck.current.showToken) Qk([]);
        else if (null !== Ek && Ek.token !== (null === (kk = Ck.current.arrival) || void 0 === kk ? void 0 : kk.token) && !(0, Uk.b)()) {
          const kk = {
            id: ek++,
            item: Ek.item,
            fromShards: Ek.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Qk((Rk => Rk.length < 6 ? [...Rk, kk] : Rk))
        }
        Ck.current = {
          arrival: Ek,
          showToken: Lk
        }
      }), [Ek, Lk]), (0, Yk.useEffect)((() => () => {
        for (const kk of Ak.current) kk.cancel()
      }), []);
      const dk = (0, Yk.useCallback)((() => {
          for (const kk of Ak.current) kk.cancel();
          Ak.current = [wk.current.animate(hk, {
            duration: 300,
            easing: "ease-out"
          }), yk.current.animate(gk, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Sk = (0, Yk.useCallback)((kk => {
          Qk((Rk => Rk.filter((Rk => Rk.id !== kk)))), dk()
        }), [dk]),
        qk = Rk.total - rk.length,
        Kk = qk >= Rk.capacity,
        ak = function(kk) {
          const [Rk, jk] = (0, Yk.useState)(null);
          return (0, Yk.useLayoutEffect)((() => {
            if (!kk) return void jk(null);
            jk("shown");
            const Rk = window.setTimeout((() => {
                jk("leaving")
              }), mk),
              rk = window.setTimeout((() => {
                jk(null)
              }), 2050);
            return () => {
              window.clearTimeout(Rk), window.clearTimeout(rk)
            }
          }), [kk]), Rk
        }("basket" === Rk.bag && Kk),
        pk = !jk && ("basket" === Rk.bag ? null !== ak : Kk || Ik);
      (0, Yk.useLayoutEffect)((() => {
        const kk = ck.current;
        if (pk || null === kk) return;
        if (ck.current = null, (0, Uk.b)()) return;
        const Rk = xk(wk.current, kk);
        return () => {
          Rk.cancel()
        }
      }), [pk]);
      const zk = Rk.contents.map((kk => {
          let [jk, Yk, Qk] = kk;
          const wk = rk.filter((kk => kk.item === jk)),
            Tk = wk.some((kk => kk.fromShards));
          return [jk, Yk - wk.length, Tk ? Rk.shardsPerItem : Qk]
        })),
        Fk = zk.filter((kk => {
          let [, Rk, jk] = kk;
          return Rk > 0 || jk > 0
        })).reverse().slice(0, 4);
      return (0, lk.jsxs)("div", {
        className: Gk()("GreenvilleBackpack", {
          Basket: "basket" === Rk.bag,
          Away: pk
        }),
        children: [(0, lk.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, lk.jsx)("span", {
            ref: yk,
            className: Gk()("GreenvilleBackpackTotal", {
              Full: Kk
            }),
            children: qk
          }), (0, lk.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Rk.capacity]
          })]
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, lk.jsx)(nk, {
            ref: wk,
            bag: Rk.bag,
            contents: zk,
            pile: Rk.pile.slice(0, Rk.pile.length - rk.length),
            capacity: Rk.capacity,
            full: Kk,
            children: rk.map((kk => (0, lk.jsx)(kR, {
              drop: kk,
              onLanded: Sk
            }, kk.id)))
          }), pk && (0, lk.jsx)(Jk, {
            view: Rk,
            bursting: Ik,
            leaving: "leaving" === ak,
            bagRef: Tk,
            cornerBag: wk,
            leftFrom: ck
          }), (0, lk.jsx)(sk, {
            unload: Bk,
            from: pk ? Tk : wk
          }), (0, lk.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Fk.length > 0 && (0, lk.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Fk.map((kk => {
                let [jk, rk, Yk] = kk;
                return (0, lk.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, lk.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, lk.jsx)(Dk.c, {
                      itemName: jk,
                      amount: 0
                    })
                  }), rk > 0 && (0, lk.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", rk]
                  }), Yk > 0 && (0, lk.jsx)(Mk, {
                    shards: Yk,
                    shardsPerItem: Rk.shardsPerItem
                  })]
                }, jk)
              }))
            })
          })]
        })]
      })
    }

    function Mk(kk) {
      let {
        shards: Rk,
        shardsPerItem: jk
      } = kk;
      return (0, lk.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: jk
        }, ((kk, jk) => (0, lk.jsx)("span", {
          className: Gk()("GreenvilleBackpackShard", {
            Filled: jk < Rk
          })
        }, jk)))
      })
    }

    function kR(kk) {
      let {
        drop: Rk,
        onLanded: jk
      } = kk;
      const rk = (0, Yk.useRef)(null);
      return (0, Yk.useLayoutEffect)((() => {
        const {
          driftEm: kk,
          spinDeg: Yk
        } = Rk, Qk = rk.current.animate([{
          transform: `translate(${kk}em, -3.2em) rotate(${Yk}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*kk}em, -2.4em) rotate(${.7*Yk}deg) scale(1.1)`,
          opacity: 1,
          offset: .25
        }, {
          transform: "translate(0, 0.3em) rotate(0deg) scale(0.7)",
          opacity: 1,
          offset: .85
        }, {
          transform: "translate(0, 1em) scale(0.5)",
          opacity: 1
        }], {
          duration: 420,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        });
        return Qk.onfinish = () => {
          jk(Rk.id)
        }, () => {
          Qk.onfinish = null, Qk.cancel()
        }
      }), [Rk, jk]), (0, lk.jsx)("div", {
        ref: rk,
        className: "GreenvilleBackpackFalling",
        children: (0, lk.jsx)(Dk.c, {
          itemName: Rk.item,
          amount: 0
        })
      })
    }
    var RR = jk(39137),
      jR = jk(4311),
      rR = jk(1606),
      YR = jk(4667);
    const QR = "gold",
      wR = "Gold Coin";

    function TR() {
      var kk, Rk;
      return null !== (kk = null === (Rk = (0, jR.i)("currencyAmounts")) || void 0 === Rk ? void 0 : Rk[QR].amount) && void 0 !== kk ? kk : 0
    }
    const cR = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      yR = [{
        transform: "scale(1)",
        filter: "brightness(1)"
      }, {
        transform: "scale(1.3)",
        filter: "brightness(1.5)",
        offset: .3
      }, {
        transform: "scale(1)",
        filter: "brightness(1)"
      }];
    let UR = 1;

    function AR(kk) {
      var Rk;
      let {
        sounds: jk
      } = kk;
      const rk = null === (Rk = (0, jR.i)("currencyAmounts")) || void 0 === Rk ? void 0 : Rk[QR];
      return !rk || rk.hidden ? null : (0, lk.jsx)(CR, {
        gold: rk.amount,
        sounds: jk
      })
    }

    function CR(kk) {
      let {
        gold: Rk,
        sounds: jk
      } = kk;
      const rk = (0, bk.e)(),
        [Qk, wk] = (0, Yk.useState)([]),
        Tk = (0, Yk.useRef)(null),
        ck = (0, Yk.useRef)(null),
        yk = (0, Yk.useRef)(null),
        Ak = (0, Yk.useRef)(null),
        Ck = (0, Yk.useRef)(Rk);
      (0, Yk.useLayoutEffect)((() => {
        const kk = Rk - Ck.current;
        if (Ck.current = Rk, !(kk <= 0) && (jk.onGain(), !rk && !(0, Uk.b)())) {
          const Rk = function(kk) {
            const Rk = Math.max(1, Math.min(8, Math.floor(kk))),
              jk = Math.floor(kk / Rk),
              rk = [];
            for (let Yk = 0; Yk < Rk; Yk++) {
              const Qk = -Math.PI / 2 + (1 === Rk ? 0 : 2.4 * (Yk / (Rk - 1) - .5)) + .3 * (Math.random() - .5),
                wk = 40 + 35 * Math.random();
              rk.push({
                id: UR++,
                burst: {
                  x: Math.cos(Qk) * wk,
                  y: Math.sin(Qk) * wk
                },
                gold: Yk === Rk - 1 ? kk - jk * (Rk - 1) : jk,
                delayMs: 45 * Yk,
                step: Yk,
                steps: Rk
              })
            }
            return rk
          }(kk);
          wk((kk => [...kk, ...Rk.slice(0, Math.max(0, 24 - kk.length))]))
        }
      }), [Rk]), (0, Yk.useEffect)((() => () => {
        var kk;
        null === (kk = yk.current) || void 0 === kk || kk.cancel()
      }), []), (0, Yk.useLayoutEffect)((() => () => {
        YR.f.setInFlight(QR, 0)
      }), []);
      const Ek = (0, Yk.useCallback)(((kk, Rk) => {
          Ak.current = Rk, jk.onCoinLanded(kk.step, kk.steps), wk((Rk => Rk.filter((Rk => {
            let {
              id: jk
            } = Rk;
            return jk !== kk.id
          }))))
        }), [jk]),
        Gk = Qk.length,
        Lk = (0, Yk.useRef)(Gk);
      (0, Yk.useEffect)((() => {
        var kk, Rk;
        Gk < Lk.current && (null === (kk = yk.current) || void 0 === kk || kk.cancel(), yk.current = (null !== (Rk = Ak.current) && void 0 !== Rk ? Rk : Tk.current).animate(0 === Gk ? yR : cR, {
          duration: 0 === Gk ? 380 : 160,
          easing: "ease-out"
        }));
        Lk.current = Gk
      }), [Gk]);
      const Bk = Qk.reduce(((kk, Rk) => kk + Rk.gold), 0);
      return (0, Yk.useLayoutEffect)((() => {
        YR.f.setInFlight(QR, Bk)
      }), [Bk]), (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(rR.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, lk.jsxs)("div", {
            ref: Tk,
            className: "GreenvilleGoldPurseBody",
            children: [(0, lk.jsx)("span", {
              ref: ck,
              className: "GreenvilleGoldPurseIcon",
              children: (0, lk.jsx)(Dk.c, {
                itemName: wR,
                amount: 0
              })
            }), (0, lk.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, RR.g)(Math.max(0, Rk - Bk))
            })]
          })
        }), (0, Fk.createPortal)(Qk.map((kk => (0, lk.jsx)(ER, {
          coin: kk,
          target: ck,
          onLanded: Ek
        }, kk.id))), document.body)]
      })
    }

    function ER(kk) {
      let {
        coin: Rk,
        target: jk,
        onLanded: rk
      } = kk;
      const Qk = (0, Yk.useRef)(null),
        [wk] = (0, Yk.useState)((() => YR.f.getLanding(QR))),
        [Tk, ck] = (0, Yk.useState)(null !== wk);
      return (0, Yk.useEffect)((() => {
        const kk = (null !== wk && void 0 !== wk ? wk : jk.current).getBoundingClientRect(),
          {
            burst: Yk
          } = Rk,
          Tk = window.innerWidth / 2,
          yk = window.innerHeight / 2,
          Uk = kk.left + kk.width / 2,
          Ak = kk.top + kk.height / 2,
          Ck = Qk.current.animate([{
            transform: `translate(${Tk}px, ${yk}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Tk+.7*Yk.x}px, ${yk+.7*Yk.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Tk+Yk.x}px, ${yk+Yk.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Tk+Yk.x}px, ${yk+Yk.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Uk}px, ${Ak}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Rk.delayMs,
            fill: "both"
          });
        let Ek = Ck;
        Ek.onfinish = () => {
          rk(Rk, wk)
        };
        const Gk = YR.f.subscribe((() => {
          var kk;
          if (null === wk || Ek !== Ck || YR.f.hasLanding(QR, wk)) return;
          const Yk = jk.current.getBoundingClientRect();
          Ck.commitStyles(), Ek = Qk.current.animate([{
            transform: `translate(${Yk.left+Yk.width/2}px, ${Yk.top+Yk.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Rk.delayMs - Number(null !== (kk = Ck.currentTime) && void 0 !== kk ? kk : 0)),
            easing: "ease-in",
            fill: "both"
          }), Ek.onfinish = () => {
            rk(Rk, null)
          }, Ck.onfinish = null, Ck.cancel(), ck(!1)
        }));
        return () => {
          Gk(), Ek.onfinish = null, Ek.cancel()
        }
      }), [Rk, jk, wk, rk]), (0, lk.jsx)("div", {
        ref: Qk,
        className: Gk()("GreenvilleGoldCoin", {
          IntoMenu: Tk
        }),
        children: (0, lk.jsx)(Dk.c, {
          itemName: wR,
          amount: 0
        })
      })
    }
    var GR = jk(46397);
    class LR {
      constructor(kk) {
        this.onTimedOut = kk, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GR.d;
        this.timer ??= setTimeout(this.onTimeout, kk)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class DR {
      constructor(kk, Rk) {
        this.send = kk, this.onAnswersTimedOut = Rk, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const kk = performance.now();
          for (; this.unanswered.length > 0 && kk - this.unanswered[0].sentAtMs >= GR.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new LR(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((kk => {
          let {
            request: Rk
          } = kk;
          return Rk
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(kk) {
        const Rk = this.nextId++;
        this.unanswered.push({
          request: kk,
          id: Rk,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(kk, Rk)
      }
      takeAnswer(kk) {
        const Rk = this.unanswered.findIndex((Rk => Rk.id === kk));
        if (-1 === Rk) return null;
        const {
          request: jk
        } = this.unanswered[Rk];
        return this.unanswered.splice(0, Rk + 1), this.waitForOldest(), jk
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + GR.d - performance.now()))
      }
    }
    class bR {
      constructor(kk, Rk, jk) {
        this.confirmed = kk, this.send = Rk, this.onAnswersTimedOut = jk, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new LR(this.onAnswerTimeout)
      }
      confirm(kk) {
        this.confirmed = kk
      }
      getLastPending() {
        var kk, Rk;
        return null !== (kk = this.held) && void 0 !== kk ? kk : null === (Rk = this.sent) || void 0 === Rk ? void 0 : Rk.lE
      }
      getLatest() {
        var kk;
        return null !== (kk = this.getLastPending()) && void 0 !== kk ? kk : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(kk) {
        void 0 === this.sent ? this.sendPick(kk) : this.held = kk
      }
      takeAnswer(kk, Rk) {
        var jk;
        this.confirmed = Rk, kk === (null === (jk = this.sent) || void 0 === jk ? void 0 : jk.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(kk) {
        this.sent = {
          lE: kk,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(kk, this.sent.id)
      }
      sendHeld() {
        const kk = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== kk && kk !== this.confirmed && (this.sendPick(kk), !0)
      }
    }
    class BR {
      constructor(kk, Rk, jk) {
        this.closed = kk, this.EA = Rk, this.menu = jk, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = kk
      }
      getView() {
        return this.view
      }
      show(kk) {
        this.set(kk), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(kk) {
        this.view = kk, this.EA(kk)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const IR = "greenvilleDepotView",
      dR = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class lR extends BR {
      constructor(kk, Rk, jk) {
        super(dR, kk, Rk), this.picks = void 0, this.select = kk => {
          this.set({
            ...this.getView(),
            selected: kk
          })
        }, this.lE = kk => {
          const Rk = this.getView();
          kk !== Rk.picked && (this.picks.push(kk), this.set({
            ...Rk,
            picked: kk,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const kk = this.getView();
          kk.open && this.set({
            ...kk,
            picked: this.picks.getLatest()
          })
        }, this.picks = new bR(0, jk, this.onAnswersTimedOut)
      }
      xA(kk) {
        if ("openDepot" === kk[0]) {
          const Rk = kk[4];
          null !== Rk && this.picks.takeAnswer(Rk, kk[2]);
          const jk = this.getView();
          if (null !== Rk && !jk.open) return;
          this.picks.confirm(kk[2]);
          const rk = this.picks.getLatest(),
            Yk = !jk.open;
          this.show({
            open: !0,
            explosives: kk[1],
            picked: rk,
            selected: Yk ? rk : jk.selected,
            level: kk[3],
            line: Yk ? "demolitionDepotIntro" : jk.line
          })
        } else "closeDepot" !== kk[0] && "hide" !== kk[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var SR = jk(1867),
      qR = jk(1970),
      nR = jk(39112),
      KR = jk(6308),
      aR = jk(2571),
      pR = jk(6988);

    function zR(kk) {
      var Rk;
      let {
        item: jk,
        className: rk
      } = kk;
      return (0, lk.jsx)(aR.e, {
        className: rk,
        text: null !== (Rk = (0, nR.displayNameOf)((0, KR.d)(jk))) && void 0 !== Rk ? Rk : jk
      })
    }

    function FR(kk) {
      let {
        item: Rk
      } = kk;
      return (0, lk.jsx)(Dk.c, {
        itemName: Rk,
        amount: 0
      })
    }

    function HR(kk) {
      let {
        open: Rk,
        onDismiss: jk,
        title: rk,
        className: Yk,
        headerExtra: Qk,
        tabs: wk,
        status: Tk,
        children: ck
      } = kk;
      const yk = `${Yk}Title`;
      return (0, lk.jsx)(pR.e, {
        show: Rk,
        close: jk,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, lk.jsxs)("section", {
          className: Gk()("GreenvilleBoard", Yk),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": yk,
          children: [(0, lk.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, lk.jsx)("h2", {
              id: yk,
              className: "VisuallyHidden",
              children: rk
            }), Qk, (0, lk.jsx)(qR.f, {
              onClick: jk
            })]
          }), wk, (0, lk.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: ck
          }), Tk && (0, lk.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Tk.speaker
            }), Tk.line]
          })]
        })
      })
    }

    function ZR(kk) {
      let {
        tabs: Rk,
        selected: jk,
        onSelect: rk
      } = kk;
      return (0, lk.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Rk.map((kk => {
          const Rk = kk.id === jk;
          return (0, lk.jsxs)("button", {
            type: "button",
            className: Gk()("GreenvilleBoardTab", {
              Selected: Rk
            }),
            "aria-pressed": Rk,
            "data-pad-tab": !0,
            "data-pad-selected": Rk ? "true" : void 0,
            onClick: () => {
              rk(kk.id)
            },
            children: [kk.label, kk.badge]
          }, kk.id)
        }))
      })
    }

    function oR(kk) {
      let {
        className: Rk,
        roomy: jk = !1,
        children: rk
      } = kk;
      return (0, lk.jsx)("div", {
        className: Gk()("GreenvilleBoardTiles", Rk, {
          Roomy: jk
        }),
        style: jk ? {
          "--tile-columns": (Qk = Yk.Children.count(rk), Qk <= 3 ? Qk : Math.min(4, Math.ceil(Qk / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: rk
      });
      var Qk
    }

    function tR(kk) {
      let {
        icon: Rk,
        name: jk,
        selected: rk,
        locked: Yk = !1,
        className: Qk,
        onSelect: wk,
        children: Tk
      } = kk;
      return (0, lk.jsxs)("button", {
        type: "button",
        className: Gk()("GreenvilleBoardTile", Qk, {
          Selected: rk,
          Locked: Yk
        }),
        "aria-pressed": rk,
        "data-pad-default-focus": rk || void 0,
        onClick: wk,
        children: [(0, lk.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Rk
        }), (0, lk.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: jk
        }), Tk]
      })
    }

    function XR(kk) {
      let {
        icon: Rk,
        name: jk,
        badges: rk,
        children: Yk
      } = kk;
      return (0, lk.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, lk.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, lk.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, lk.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Rk
            })
          }), (0, lk.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, lk.jsx)("h3", {
              children: jk
            }), rk && (0, lk.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: rk
            })]
          })]
        }), Yk]
      })
    }

    function xR(kk) {
      let {
        level: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)();
      return (0, lk.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, lk.jsx)(SR.e, {
          name: "lock"
        }), jk("greenvilleGame:boardLevelBadge", {
          level: Rk
        })]
      })
    }

    function JR() {
      const {
        t: kk
      } = (0, tk.D)();
      return (0, lk.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: kk("greenvilleGame:demolitionDepotPicked")
      })
    }

    function NR(kk) {
      let {
        line: Rk,
        picked: jk,
        level: rk
      } = kk;
      const Yk = Rk[3];
      return (0, lk.jsxs)(lk.Fragment, {
        children: [jk && (0, lk.jsx)(JR, {}), Yk > rk && (0, lk.jsx)(xR, {
          level: Yk
        })]
      })
    }

    function vR(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Yk = Rk.selected, Qk = Rk.explosives[Yk], [wk, Tk, ck, yk, Uk] = Qk, Ak = Yk === Rk.picked, Ck = yk > Rk.level;
      return (0, lk.jsxs)(XR, {
        icon: (0, lk.jsx)(FR, {
          item: wk
        }),
        name: rk(`greenvilleGame:${Tk}`),
        badges: Ck && (0, lk.jsx)(xR, {
          level: yk
        }),
        children: [(0, lk.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: rk(`greenvilleGame:${ck}`)
        }), (0, lk.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: rk("greenvilleGame:demolitionDepotMaxLive", {
            count: Uk
          })
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ak && (0, lk.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: rk("greenvilleGame:demolitionDepotPicked")
          }), !Ak && (0, lk.jsx)(qR.d, {
            disabled: Ck,
            onClick: () => {
              jk.lE(Yk)
            },
            children: rk("greenvilleGame:demolitionDepotLoad")
          }), Ck && (0, lk.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rk("greenvilleGame:demolitionDepotLocked", {
              level: yk
            })
          })]
        })]
      })
    }

    function fR(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Bk.h)(IR, Rk.getView()),
        {
          t: rk
        } = (0, tk.D)();
      return 0 === jk.explosives.length ? null : (0, lk.jsxs)(HR, {
        open: jk.open,
        onDismiss: Rk.dismiss,
        title: rk("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, lk.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: rk("greenvilleGame:demolitionDepotLevel", {
            level: jk.level
          })
        }),
        status: {
          speaker: rk("greenvilleGame:demolitionGrubnikName"),
          line: rk(`greenvilleGame:${jk.line}`)
        },
        children: [(0, lk.jsx)(oR, {
          roomy: !0,
          children: jk.explosives.map(((kk, Yk) => {
            const [Qk, wk, Tk, ck, yk] = kk;
            return (0, lk.jsxs)(tR, {
              icon: (0, lk.jsx)(FR, {
                item: Qk
              }),
              name: rk(`greenvilleGame:${wk}`),
              selected: Yk === jk.selected,
              locked: ck > jk.level,
              className: Gk()("GreenvilleDepotCrate", {
                Picked: Yk === jk.picked
              }),
              onSelect: () => {
                Rk.select(Yk)
              },
              children: [(0, lk.jsx)(NR, {
                line: kk,
                picked: Yk === jk.picked,
                level: jk.level
              }), (0, lk.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: rk("greenvilleGame:demolitionDepotMaxLive", {
                  count: yk
                })
              }), (0, lk.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: rk(`greenvilleGame:${Tk}`)
              })]
            }, Qk)
          }))
        }), (0, lk.jsx)(vR, {
          view: jk,
          controller: Rk
        })]
      })
    }
    const iR = "greenvilleGarageView",
      VR = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class sR extends BR {
      constructor(kk, Rk, jk) {
        super(VR, kk, Rk), this.picks = void 0, this.select = kk => {
          this.set({
            ...this.getView(),
            selected: kk
          })
        }, this.lE = kk => {
          kk !== this.picks.getLastPending() && (this.picks.push(kk), this.set({
            ...this.getView(),
            out: kk,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const kk = this.getView();
          kk.open && this.set({
            ...kk,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new bR(null, jk, this.onAnswersTimedOut)
      }
      xA(kk) {
        if ("open" === kk[0]) {
          var Rk;
          const jk = kk[3];
          null !== jk && this.picks.takeAnswer(jk, kk[2]);
          const rk = this.getView();
          if (null !== jk && !rk.open) return;
          this.picks.confirm(kk[2]);
          const Yk = kk[1],
            Qk = this.picks.getLatest(),
            wk = !rk.open;
          this.show({
            open: !0,
            cars: Yk,
            out: Qk,
            awaiting: !this.picks.isEmpty(),
            selected: wk ? null !== (Rk = null !== Qk && void 0 !== Qk ? Qk : Yk[0]) && void 0 !== Rk ? Rk : null : rk.selected,
            line: wk ? "dealershipGarageIntro" : rk.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function uR() {
      const {
        t: kk
      } = (0, tk.D)();
      return (0, lk.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: kk("greenvilleGame:dealershipGarageOut")
      })
    }

    function PR(kk) {
      let {
        car: Rk,
        out: jk,
        awaiting: rk,
        controller: Yk
      } = kk;
      const {
        t: Qk
      } = (0, tk.D)();
      return (0, lk.jsx)(XR, {
        icon: (0, lk.jsx)(FR, {
          item: Rk
        }),
        name: (0, lk.jsx)(zR, {
          item: Rk
        }),
        children: (0, lk.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [jk && (0, lk.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Qk("greenvilleGame:dealershipGarageOut")
          }), (0, lk.jsx)(qR.d, {
            disabled: jk && rk,
            onClick: () => {
              Yk.lE(Rk)
            },
            children: Qk(jk ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function mR(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Bk.h)(iR, Rk.getView()),
        {
          t: rk
        } = (0, tk.D)(),
        Yk = 0 === jk.cars.length;
      return (0, lk.jsxs)(HR, {
        open: jk.open,
        onDismiss: Rk.dismiss,
        title: rk("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: rk("greenvilleGame:dealershipDelName"),
          line: rk(Yk ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${jk.line}`)
        },
        children: [!Yk && (0, lk.jsx)(oR, {
          roomy: !0,
          children: jk.cars.map((kk => {
            const rk = kk === jk.out;
            return (0, lk.jsx)(tR, {
              icon: (0, lk.jsx)(FR, {
                item: kk
              }),
              name: (0, lk.jsx)(zR, {
                item: kk
              }),
              selected: kk === jk.selected,
              className: Gk()("GreenvilleGarageBay", {
                Out: rk
              }),
              onSelect: () => {
                Rk.select(kk)
              },
              children: rk && (0, lk.jsx)(uR, {})
            }, kk)
          }))
        }), null !== jk.selected && (0, lk.jsx)(PR, {
          car: jk.selected,
          out: jk.selected === jk.out,
          awaiting: jk.awaiting,
          controller: Rk
        })]
      })
    }
    const hR = {
        kind: "intro"
      },
      gR = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: hR
      };

    function eR(kk) {
      let [Rk, jk, rk, Yk, Qk, wk] = kk;
      return {
        slot: Rk,
        titleKey: jk,
        items: rk,
        exp: Yk,
        gold: Qk,
        accepted: wk,
        ready: rk.every((kk => {
          let [, Rk, jk] = kk;
          return jk >= Rk
        }))
      }
    }

    function WR(kk, Rk) {
      return "sell" === Rk.action ? function(kk, Rk) {
        const jk = kk.sellLines.map((kk => {
          const [jk, , rk] = kk;
          return null !== Rk && Rk !== jk ? kk : [jk, 0, rk]
        }));
        return {
          ...kk,
          sellLines: jk
        }
      }(kk, Rk.item) : "accept" === Rk.action ? function(kk, Rk) {
        var jk;
        const rk = kk.orders[Rk];
        return {
          ...kk,
          tracked: null !== (jk = kk.tracked) && void 0 !== jk ? jk : Rk,
          orders: kk.orders.map((kk => kk === rk ? {
            ...kk,
            accepted: !0
          } : kk)),
          sellLines: kk.sellLines.map((kk => {
            const [Rk, jk, Yk] = kk, Qk = rk.items.find((kk => {
              let [jk] = kk;
              return jk === Rk
            }));
            return void 0 === Qk ? kk : [Rk, Math.max(0, jk - Qk[1]), Yk]
          }))
        }
      }(kk, Rk.slot) : "track" === Rk.action ? {
        ...kk,
        tracked: Rk.slot
      } : {
        ...kk,
        delivering: [...kk.delivering, Rk.slot]
      }
    }
    const OR = "greenvilleLumberMillView",
      MR = "greenvilleLumberTrackerView";
    class kj extends BR {
      constructor(kk, Rk, jk, rk) {
        super(gR, kk, jk), this.publishTracker = Rk, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = hR, this.selectTab = kk => {
          this.tab = kk, this.set({
            ...this.getView(),
            tab: kk
          })
        }, this.selectOrder = kk => {
          this.selectedSlot = kk, this.set({
            ...this.getView(),
            selectedSlot: kk
          })
        }, this.selectWood = kk => {
          this.selectedWood = kk, this.set({
            ...this.getView(),
            selectedWood: kk
          })
        }, this.accept = kk => {
          this.findOrder(kk).accepted || this.queue({
            action: "accept",
            slot: kk
          })
        }, this.track = kk => {
          this.getView().tracked !== kk && this.findOrder(kk).accepted && this.queue({
            action: "track",
            slot: kk
          })
        }, this.deliver = kk => {
          const Rk = this.findOrder(kk);
          Rk.accepted && Rk.ready && !this.getView().delivering.includes(kk) && this.queue({
            action: "deliver",
            slot: kk
          })
        }, this.sell = kk => {
          this.getView().sellLines.some((Rk => {
            let [jk, rk] = Rk;
            return rk > 0 && (null === kk || kk === jk)
          })) && this.queue({
            action: "sell",
            item: kk
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new DR(((kk, Rk) => {
          rk(function(kk, Rk) {
            return "sell" === kk.action ? {
              lumberAction: "sell",
              lumberSellItem: kk.item,
              greenvilleLumberRequestId: Rk
            } : {
              lumberAction: kk.action,
              lumberSlot: kk.slot,
              greenvilleLumberRequestId: Rk
            }
          }(kk, Rk))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      xA(kk) {
        if ("open" === kk[0]) {
          const jk = kk[5],
            rk = null === jk ? null : this.commands.takeAnswer(jk),
            Yk = !this.getView().open;
          if (null !== jk && Yk) return;
          if (Yk) this.onReopened(kk);
          else if (null !== rk) {
            var Rk;
            this.line = null !== (Rk = function(kk, Rk, jk) {
              if ("deliver" === kk.action) {
                const [, rk] = Rk[1][kk.slot];
                return jk[1][kk.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: rk
                }
              }
              if ("sell" !== kk.action) return null;
              let rk = 0;
              return Rk[3].forEach(((Rk, Yk) => {
                let [Qk, wk] = Rk;
                null !== kk.item && kk.item !== Qk || (rk += Math.max(0, wk - jk[3][Yk][1]))
              })), rk > 0 ? {
                kind: "bought",
                count: rk
              } : null
            }(rk, this.board, kk)) && void 0 !== Rk ? Rk : this.line
          }
          this.board = kk, this.show(this.getBoardView())
        } else "close" === kk[0] ? this.close() : (this.tracker = null === kk[1] ? null : eR(kk[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(kk) {
        return this.getView().orders.find((Rk => Rk.slot === kk))
      }
      onReopened(kk) {
        let [, Rk, , jk] = kk;
        const rk = Rk.map(eR).find((kk => kk.accepted && kk.ready)),
          Yk = jk.findIndex((kk => {
            let [, Rk] = kk;
            return Rk > 0
          }));
        void 0 === rk && -1 !== Yk || (this.tab = "orders"), void 0 !== rk && (this.selectedSlot = rk.slot), -1 === Yk || this.selectedWood < jk.length && jk[this.selectedWood][1] > 0 || (this.selectedWood = Yk), this.line = hR
      }
      getBoardView() {
        const [, kk, Rk, jk, rk] = this.board;
        let Yk = {
          open: !0,
          orders: kk.map(eR),
          tracked: Rk,
          sellLines: jk,
          level: rk,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Qk of this.commands.getPending()) Yk = WR(Yk, Qk);
        return Yk
      }
      queue(kk) {
        this.commands.push(kk), this.set(this.getBoardView())
      }
    }
    var Rj = jk(1842),
      jj = jk(2663);

    function rj(kk) {
      let {
        amount: Rk,
        fullAmount: jk = Rk,
        item: rk = wR,
        held: Yk,
        inTile: Qk = !1,
        iconRef: wk
      } = kk;
      return (0, lk.jsx)(Rj.c, {
        delayShow: 200,
        hoverOnly: Qk,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, lk.jsx)(Yj, {
          item: rk,
          amount: Rk,
          held: Yk
        }),
        children: (0, lk.jsxs)("span", {
          className: Gk()("GreenvilleBoardChip", {
            Short: void 0 !== Yk && Yk < Rk
          }),
          children: [(0, lk.jsx)("span", {
            ref: wk,
            className: "GreenvilleBoardChipIcon",
            children: (0, lk.jsx)(FR, {
              item: rk
            })
          }), jk > Rk && (0, lk.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: jk.toLocaleString()
          }), Rk.toLocaleString()]
        })
      })
    }

    function Yj(kk) {
      let {
        item: Rk,
        amount: jk,
        held: rk
      } = kk;
      const {
        t: Yk
      } = (0, tk.D)(), Qk = (0, jj.h)("itemInfo", (kk => kk[Rk]));
      return (0, lk.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, lk.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, lk.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, lk.jsx)(FR, {
              item: Rk
            })
          }), (0, lk.jsx)(zR, {
            item: Rk,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.description) && (0, lk.jsx)(aR.e, {
          text: Qk.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== rk && (0, lk.jsxs)("div", {
          className: Gk()("GreenvilleChipTooltipHeld", {
            Short: rk < jk
          }),
          children: [(0, lk.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Yk("greenvilleGame:boardYouHave")
          }), (0, lk.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: rk.toLocaleString()
            }), ` / ${jk.toLocaleString()}`]
          }), (0, lk.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, lk.jsx)("span", {
              style: {
                width: (jk > 0 ? 100 * Math.min(1, rk / jk) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Qj(kk) {
      let {
        children: Rk
      } = kk;
      const jk = (0, Yk.useRef)(null);
      (0, YR.i)(QR, jk);
      const rk = (0, YR.k)(QR, TR());
      return (0, lk.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Rk, (0, lk.jsx)(rj, {
          amount: rk,
          iconRef: jk
        })]
      })
    }

    function wj(kk, Rk, jk) {
      const rk = (0, Yk.useRef)({
          slot: kk,
          accepted: Rk
        }),
        Qk = (0, Yk.useRef)(-1 / 0);
      return (0, Yk.useLayoutEffect)((() => {
        rk.current.slot === kk && rk.current.accepted && !Rk && (Qk.current = performance.now()), rk.current = {
          slot: kk,
          accepted: Rk
        }
      }), [kk, Rk]), () => {
        performance.now() - Qk.current >= 500 && jk(kk)
      }
    }
    const Tj = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function cj(kk, Rk) {
      return kk.accepted ? kk.ready ? "Ready" : kk.slot === Rk ? "Tracking" : "Accepted" : "New"
    }

    function yj(kk) {
      let {
        state: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)();
      return (0, lk.jsx)("span", {
        className: Gk()("GreenvilleBoardBadge GreenvilleLumberState", Rk, {
          Muted: "Accepted" === Rk
        }),
        children: jk(`greenvilleGame:${Tj[Rk]}`)
      })
    }

    function Uj(kk) {
      let {
        order: Rk
      } = kk;
      return (0, lk.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Rk.items.map((kk => {
          let [Rk, jk, rk] = kk;
          const Yk = rk >= jk;
          return (0, lk.jsxs)("span", {
            className: Gk()("GreenvilleLumberNeed", {
              Met: Yk
            }),
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, lk.jsx)(FR, {
                item: Rk
              })
            }), (0, lk.jsx)(zR, {
              item: Rk,
              className: "GreenvilleLumberNeedName"
            }), (0, lk.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(rk, jk).toLocaleString(), "/", jk.toLocaleString()]
            }), (0, lk.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Yk && "\u2713"
            })]
          }, Rk)
        }))
      })
    }

    function Aj(kk) {
      let {
        order: Rk,
        inTile: jk = !1
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return (0, lk.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, lk.jsx)(rj, {
          amount: Rk.gold,
          inTile: jk
        }), (0, lk.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: rk("greenvilleGame:boardExpGain", {
            exp: Rk.exp
          })
        })]
      })
    }

    function Cj(kk) {
      let {
        view: Rk,
        order: jk,
        controller: rk
      } = kk;
      const {
        t: Yk
      } = (0, tk.D)(), {
        slot: Qk,
        items: wk,
        accepted: Tk,
        ready: ck
      } = jk, yk = wj(Qk, Tk, rk.accept), Uk = wk.reduce(((kk, Rk) => {
        let [, jk, rk] = Rk;
        return kk + Math.max(0, jk - rk)
      }), 0);
      return (0, lk.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Tk && (0, lk.jsx)(qR.d, {
          onClick: yk,
          children: Yk("greenvilleGame:lumberBoardAccept")
        }), Tk && (0, lk.jsx)(qR.j, {
          disabled: !ck,
          loading: Rk.delivering.includes(Qk),
          onClick: () => {
            rk.deliver(Qk)
          },
          children: Yk("greenvilleGame:lumberBoardDeliver")
        }), Tk && !ck && (0, lk.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Yk("greenvilleGame:lumberBoardDeliverMissing", {
            count: Uk
          })
        }), Tk && Qk !== Rk.tracked && (0, lk.jsx)(qR._, {
          onClick: () => {
            rk.track(Qk)
          },
          children: Yk("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Ej(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Yk = Rk.orders[Rk.selectedSlot], Qk = cj(Yk, Rk.tracked), wk = Yk.accepted && Yk.slot === Rk.tracked;
      return (0, lk.jsxs)(XR, {
        icon: (0, lk.jsx)(FR, {
          item: Yk.items[0][0]
        }),
        name: rk(`greenvilleGame:${Yk.titleKey}`),
        badges: (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsx)(yj, {
            state: Qk
          }), wk && "Ready" === Qk && (0, lk.jsx)(yj, {
            state: "Tracking"
          })]
        }),
        children: [(0, lk.jsx)(Uj, {
          order: Yk
        }), (0, lk.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:lumberBoardReward")
            }), (0, lk.jsx)("dd", {
              children: (0, lk.jsx)(Aj, {
                order: Yk
              })
            })]
          })
        }), (0, lk.jsx)(Cj, {
          view: Rk,
          order: Yk,
          controller: jk
        })]
      })
    }

    function Gj(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(oR, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Rk.orders.map((kk => {
            const Yk = cj(kk, Rk.tracked);
            return (0, lk.jsxs)(tR, {
              icon: (0, lk.jsx)(FR, {
                item: kk.items[0][0]
              }),
              name: rk(`greenvilleGame:${kk.titleKey}`),
              selected: kk.slot === Rk.selectedSlot,
              className: Gk()("GreenvilleLumberTicket", Yk),
              onSelect: () => {
                jk.selectOrder(kk.slot)
              },
              children: [(0, lk.jsx)(yj, {
                state: Yk
              }), (0, lk.jsx)(Uj, {
                order: kk
              }), (0, lk.jsx)(Aj, {
                order: kk,
                inTile: !0
              })]
            }, kk.slot)
          }))
        }), (0, lk.jsx)(Ej, {
          view: Rk,
          controller: jk
        })]
      })
    }

    function Lj(kk) {
      let {
        item: Rk
      } = kk;
      return (0, lk.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, lk.jsx)(FR, {
          item: Rk
        })
      })
    }

    function Dj(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), [Yk, Qk, wk] = Rk.sellLines[Rk.selectedWood], Tk = function(kk, Rk) {
        let jk = 0,
          rk = 0;
        for (const Yk of kk.orders)
          if (Yk.accepted)
            for (const [kk, Qk, wk] of Yk.items) kk === Rk && (jk += Qk, rk = wk);
        return Math.min(jk, rk)
      }(Rk, Yk), ck = Rk.sellLines.some((kk => {
        let [, Rk] = kk;
        return Rk > 0
      }));
      return (0, lk.jsxs)(XR, {
        icon: (0, lk.jsx)(Lj, {
          item: Yk
        }),
        name: (0, lk.jsx)(zR, {
          item: Yk
        }),
        badges: Qk > 0 && (0, lk.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: rk("greenvilleGame:lumberBoardSellHeld", {
            count: Qk
          })
        }),
        children: [(0, lk.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:boardYouHave")
            }), (0, lk.jsx)("dd", {
              children: (Tk + Qk).toLocaleString()
            })]
          }), (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:lumberBoardSellKept")
            }), (0, lk.jsx)("dd", {
              children: Tk.toLocaleString()
            })]
          }), (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:lumberBoardSellSpare")
            }), (0, lk.jsx)("dd", {
              className: Gk()("GreenvilleLumberSpare", {
                None: 0 === Qk
              }),
              children: Qk.toLocaleString()
            })]
          }), (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:lumberBoardSellEach")
            }), (0, lk.jsx)("dd", {
              children: (0, lk.jsx)(rj, {
                amount: wk
              })
            })]
          })]
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, lk.jsxs)(qR.j, {
            disabled: 0 === Qk,
            onClick: () => {
              jk.sell(Yk)
            },
            children: [Qk > 0 && rk("greenvilleGame:lumberBoardSell", {
              count: Qk
            }), 0 === Qk && rk(Tk > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, lk.jsx)(qR.d, {
            disabled: !ck,
            onClick: () => {
              jk.sell(null)
            },
            children: rk("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function bj(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(oR, {
          className: "GreenvilleLumberWoodPile",
          children: Rk.sellLines.map(((kk, Yk) => {
            let [Qk, wk, Tk] = kk;
            return (0, lk.jsxs)(tR, {
              icon: (0, lk.jsx)(Lj, {
                item: Qk
              }),
              name: (0, lk.jsx)(zR, {
                item: Qk
              }),
              selected: Yk === Rk.selectedWood,
              className: Gk()("GreenvilleLumberWood", {
                Spare: wk > 0
              }),
              onSelect: () => {
                jk.selectWood(Yk)
              },
              children: [wk > 0 && (0, lk.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: rk("greenvilleGame:lumberBoardSellHeld", {
                  count: wk
                })
              }), (0, lk.jsx)(rj, {
                amount: Tk,
                inTile: !0
              })]
            }, Qk)
          }))
        }), (0, lk.jsx)(Dj, {
          view: Rk,
          controller: jk
        })]
      })
    }

    function Bj(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Bk.h)(OR, Rk.getView()),
        {
          t: rk
        } = (0, tk.D)(),
        Yk = function(kk) {
          const {
            t: Rk
          } = (0, tk.D)();
          return "delivered" === kk.kind ? Rk("greenvilleGame:lumberTimbertoothThanks", {
            order: Rk(`greenvilleGame:${kk.titleKey}`)
          }) : "bought" === kk.kind ? Rk("greenvilleGame:lumberTimbertoothBought", {
            count: kk.count
          }) : Rk("greenvilleGame:lumberBoardIntro")
        }(jk.line);
      if (0 === jk.orders.length) return null;
      const Qk = jk.orders.filter((kk => kk.accepted && kk.ready)).length,
        wk = jk.sellLines.reduce(((kk, Rk) => {
          let [, jk] = Rk;
          return kk + jk
        }), 0);
      return (0, lk.jsxs)(HR, {
        open: jk.open,
        onDismiss: Rk.dismiss,
        title: rk("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, lk.jsx)(Qj, {
          children: (0, lk.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: rk("greenvilleGame:lumberBoardLevel", {
              level: jk.level
            })
          })
        }),
        tabs: (0, lk.jsx)(ZR, {
          tabs: [{
            id: "orders",
            label: rk("greenvilleGame:lumberBoardOrders"),
            badge: Qk > 0 && (0, lk.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: rk("greenvilleGame:lumberBoardReadyCount", {
                count: Qk
              })
            })
          }, {
            id: "sell",
            label: rk("greenvilleGame:lumberBoardSellHeading"),
            badge: wk > 0 && (0, lk.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: rk("greenvilleGame:lumberBoardSellHeld", {
                count: wk
              })
            })
          }],
          selected: jk.tab,
          onSelect: Rk.selectTab
        }),
        status: {
          speaker: rk("greenvilleGame:lumberTimbertoothName"),
          line: Yk
        },
        children: ["orders" === jk.tab && (0, lk.jsx)(Gj, {
          view: jk,
          controller: Rk
        }), "sell" === jk.tab && (0, lk.jsx)(bj, {
          view: jk,
          controller: Rk
        })]
      })
    }

    function Ij(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(MR, null);
      const {
        t: jk
      } = (0, tk.D)(), rk = Rk.getTracker();
      return null === rk ? null : (0, lk.jsxs)(rR.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, lk.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: jk(`greenvilleGame:${rk.titleKey}`)
        }), (0, lk.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: rk.items.map((kk => {
            let [Rk, jk, rk] = kk;
            return (0, lk.jsxs)("li", {
              className: Gk()("GreenvilleTrackerRow", {
                Done: rk >= jk
              }),
              children: [(0, lk.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, lk.jsx)(Dk.c, {
                  itemName: Rk,
                  amount: 0
                })
              }), (0, lk.jsx)(zR, {
                item: Rk,
                className: "GreenvilleTrackerLabel"
              }), (0, lk.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(rk, jk), "/", jk]
              })]
            }, Rk)
          }))
        }), rk.ready && (0, lk.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: jk("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const dj = "greenvilleOreBuyerView",
      lj = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Sj extends BR {
      constructor(kk, Rk, jk) {
        super(lj, kk, Rk), this.sales = void 0, this.serverLines = [], this.select = kk => {
          this.set({
            ...this.getView(),
            selected: kk
          })
        }, this.sell = kk => {
          this.getView().lines.some((Rk => {
            let [jk, , , rk] = Rk;
            return rk > 0 && (null === kk || kk === jk)
          })) && (this.sales.push(kk), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const kk = this.getView();
          kk.open && this.set({
            ...kk,
            lines: this.getLines()
          })
        }, this.sales = new DR(jk, this.onAnswersTimedOut)
      }
      xA(kk) {
        if ("close" !== kk[0]) {
          const [, Rk, jk] = kk, rk = "open" === kk[0] ? kk[3] : null;
          null !== rk && this.sales.takeAnswer(rk);
          const Yk = this.getView();
          if ((null !== rk || "refresh" === kk[0]) && !Yk.open) return;
          this.serverLines = Rk;
          const Qk = Rk.findIndex((kk => kk[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Yk.open ? Yk.selected : Math.max(0, Qk),
            level: jk
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const kk = this.sales.getPending();
        return this.serverLines.map((Rk => {
          const [jk, rk, Yk, , Qk] = Rk;
          return kk.some((kk => null === kk || kk === jk)) ? [jk, rk, Yk, 0, Qk] : Rk
        }))
      }
    }

    function qj(kk) {
      let {
        line: Rk,
        level: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), [, , Yk, Qk, wk] = Rk;
      return (0, lk.jsxs)(lk.Fragment, {
        children: [Qk > 0 && (0, lk.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: rk("greenvilleGame:oreBuyerHeld", {
            count: Qk
          })
        }), Yk > jk && (0, lk.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, lk.jsx)(SR.e, {
            name: "lock"
          }), rk("greenvilleGame:boardLevelBadge", {
            level: Yk
          })]
        }), Yk <= jk && wk && (0, lk.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: rk("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function nj(kk) {
      let {
        line: Rk
      } = kk;
      return (0, lk.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, lk.jsx)(FR, {
          item: Rk[0]
        })
      })
    }

    function Kj(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Yk = Rk.lines[Rk.selected], [Qk, wk, Tk, ck, yk] = Yk, Uk = Tk > Rk.level, Ak = Rk.lines.some((kk => kk[3] > 0));
      return (0, lk.jsxs)(XR, {
        icon: (0, lk.jsx)(nj, {
          line: Yk
        }),
        name: (0, lk.jsx)(zR, {
          item: Qk
        }),
        badges: (0, lk.jsx)(qj, {
          line: Yk,
          level: Rk.level
        }),
        children: [(0, lk.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:boardYouHave")
            }), (0, lk.jsx)("dd", {
              className: Gk()("GreenvilleOreHeld", {
                None: 0 === ck
              }),
              children: ck.toLocaleString()
            })]
          }), (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:oreBuyerPriceEach")
            }), (0, lk.jsx)("dd", {
              children: (0, lk.jsx)(rj, {
                amount: wk
              })
            })]
          })]
        }), yk && (0, lk.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: rk("greenvilleGame:oreBuyerLegendary")
        }), Uk && (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: rk("greenvilleGame:oreBuyerLocked", {
              level: Tk
            })
          }), (0, lk.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: rk("greenvilleGame:oreBuyerTip")
          })]
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, lk.jsxs)(qR.j, {
            disabled: 0 === ck,
            onClick: () => {
              jk.sell(Qk)
            },
            children: [ck > 0 && rk("greenvilleGame:oreBuyerSell", {
              count: ck
            }), 0 === ck && rk("greenvilleGame:oreBuyerSellNone")]
          }), (0, lk.jsx)(qR.d, {
            disabled: !Ak,
            onClick: () => {
              jk.sell(null)
            },
            children: rk("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function aj(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Bk.h)(dj, Rk.getView()),
        {
          t: rk
        } = (0, tk.D)();
      return 0 === jk.lines.length ? null : (0, lk.jsxs)(HR, {
        open: jk.open,
        onDismiss: Rk.dismiss,
        title: rk("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, lk.jsx)(Qj, {
          children: (0, lk.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: rk("greenvilleGame:oreBuyerLevel", {
              level: jk.level
            })
          })
        }),
        status: {
          speaker: rk("greenvilleGame:oreBuyerName"),
          line: rk("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, lk.jsx)(oR, {
          roomy: !0,
          children: jk.lines.map(((kk, rk) => {
            const [Yk, Qk, wk, Tk, ck] = kk;
            return (0, lk.jsxs)(tR, {
              icon: (0, lk.jsx)(nj, {
                line: kk
              }),
              name: (0, lk.jsx)(zR, {
                item: Yk
              }),
              selected: rk === jk.selected,
              locked: wk > jk.level && 0 === Tk,
              className: Gk()("GreenvilleOreTile", {
                Legendary: ck
              }),
              onSelect: () => {
                Rk.select(rk)
              },
              children: [(0, lk.jsx)(qj, {
                line: kk,
                level: jk.level
              }), (0, lk.jsx)(rj, {
                amount: Qk,
                inTile: !0
              })]
            }, Yk)
          }))
        }), (0, lk.jsx)(Kj, {
          view: jk,
          controller: Rk
        })]
      })
    }
    const pj = {
      kind: "greet"
    };

    function zj(kk) {
      return kk.every((kk => {
        let [, , Rk, jk] = kk;
        return jk >= Rk
      }))
    }

    function Fj(kk) {
      let [Rk, jk, rk, Yk, Qk, wk] = kk;
      return {
        slot: Rk,
        nameKey: jk,
        needs: rk,
        exp: Yk,
        gold: Qk,
        accepted: wk,
        ready: zj(rk)
      }
    }

    function Hj(kk, Rk) {
      let [, , jk, rk] = kk;
      return Rk ? jk : jk - rk
    }

    function Zj(kk, Rk) {
      let [jk, rk] = kk;
      return jk === Rk.item && null !== rk === Rk.golden
    }

    function oj(kk, Rk) {
      return (Rk.golden ? kk.goldenLines : kk.sellLines).find((kk => Zj(kk, Rk)))
    }

    function tj(kk, Rk) {
      return "sell" === Rk.action ? Jj(function(kk, Rk, jk) {
        const rk = kk => {
          if (null !== Rk && !Zj(kk, Rk)) return kk;
          const [rk, Yk, Qk, wk, Tk] = kk;
          return [rk, Yk, Qk - Hj(kk, jk), jk ? 0 : wk, Tk]
        };
        return {
          ...kk,
          sellLines: kk.sellLines.map(rk),
          goldenLines: Xj(kk.goldenLines.map(rk))
        }
      }(kk, Rk.kind, Rk.all)) : "accept" === Rk.action ? function(kk, Rk) {
        var jk;
        const {
          needs: rk
        } = kk.orders[Rk], Yk = kk => {
          const [Rk, jk, Yk, Qk, wk] = kk, Tk = xj(rk, kk);
          return Tk ? [Rk, jk, Yk, Math.min(Yk, Qk + Tk[2]), wk] : kk
        };
        return {
          ...kk,
          tracked: null !== (jk = kk.tracked) && void 0 !== jk ? jk : Rk,
          orders: kk.orders.map((kk => kk.slot === Rk ? {
            ...kk,
            accepted: !0
          } : kk)),
          sellLines: kk.sellLines.map(Yk),
          goldenLines: kk.goldenLines.map(Yk)
        }
      }(kk, Rk.slot) : "track" === Rk.action ? {
        ...kk,
        tracked: Rk.slot
      } : Jj(function(kk, Rk) {
        const {
          needs: jk
        } = kk.orders[Rk], rk = kk => {
          const [Rk, rk, Yk, Qk, wk] = kk, Tk = xj(jk, kk);
          return Tk ? [Rk, rk, Yk - Tk[2], Qk - Tk[2], wk] : kk
        };
        return {
          ...kk,
          sellLines: kk.sellLines.map(rk),
          goldenLines: Xj(kk.goldenLines.map(rk)),
          delivering: [...kk.delivering, Rk]
        }
      }(kk, Rk.slot))
    }

    function Xj(kk) {
      return kk.filter((kk => {
        let [, , Rk] = kk;
        return Rk > 0
      }))
    }

    function xj(kk, Rk) {
      let [jk, rk] = Rk;
      return kk.find((kk => {
        let [Rk, Yk] = kk;
        return Rk === jk && Yk === rk
      }))
    }

    function Jj(kk) {
      const Rk = (Rk, jk) => {
          const rk = (null === jk ? kk.sellLines : kk.goldenLines).find((kk => {
            let [jk] = kk;
            return jk === Rk
          }));
          return rk ? rk[2] : 0
        },
        jk = kk.orders.map((jk => {
          if (kk.delivering.includes(jk.slot)) return jk;
          const rk = jk.needs.map((kk => {
            let [jk, rk, Yk] = kk;
            return [jk, rk, Yk, Rk(jk, rk)]
          }));
          return {
            ...jk,
            needs: rk,
            ready: zj(rk)
          }
        }));
      return {
        ...kk,
        orders: jk
      }
    }

    function Nj(kk) {
      let [, , , Rk, jk] = kk;
      return [...Rk, ...jk].reduce(((kk, Rk) => {
        let [, , jk] = Rk;
        return kk + jk
      }), 0)
    }
    const vj = "greenvilleFarmBoardView",
      fj = "greenvilleFarmTrackerView",
      ij = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        goldenLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedOrder: 0,
        selectedProduce: null,
        line: pj
      };
    class Vj extends BR {
      constructor(kk, Rk, jk, rk) {
        super(ij, kk, jk), this.publishTracker = Rk, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = pj, this.selectTab = kk => {
          this.tab = kk, this.set(this.getBoardView())
        }, this.selectOrder = kk => {
          this.selectedOrder = kk, this.set(this.getBoardView())
        }, this.selectProduce = kk => {
          this.selectedProduce = kk, this.set(this.getBoardView())
        }, this.accept = kk => {
          this.getView().orders[kk].accepted || this.queue({
            action: "accept",
            slot: kk
          })
        }, this.track = kk => {
          const Rk = this.getView();
          Rk.tracked !== kk && Rk.orders[kk].accepted && this.queue({
            action: "track",
            slot: kk
          })
        }, this.deliver = kk => {
          const Rk = this.getView(),
            jk = Rk.orders[kk];
          jk.accepted && jk.ready && !Rk.delivering.includes(kk) && this.queue({
            action: "deliver",
            slot: kk
          })
        }, this.sell = (kk, Rk) => {
          this.queueSale({
            item: kk,
            golden: Rk
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new DR(((kk, Rk) => {
          rk(function(kk, Rk) {
            return "sell" !== kk.action ? {
              farmAction: kk.action,
              farmSlot: kk.slot,
              greenvilleFarmRequestId: Rk
            } : kk.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Rk
            } : null === kk.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Rk
            } : {
              farmAction: kk.kind.golden ? "sellGolden" : "sell",
              farmSellItem: kk.kind.item,
              greenvilleFarmRequestId: Rk
            }
          }(kk, Rk))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      xA(kk) {
        if ("open" === kk[0]) {
          const jk = kk[7],
            rk = null === jk ? null : this.commands.takeAnswer(jk),
            Yk = !this.getView().open;
          if (null !== jk && Yk) return;
          const Qk = this.board;
          if (this.board = kk, Yk) this.onReopened();
          else if (null !== rk) {
            var Rk;
            this.line = null !== (Rk = function(kk, Rk, jk) {
              const rk = jk[6] - Rk[6];
              if (rk <= 0) return null;
              if ("deliver" === kk.action) return {
                kind: "delivered",
                nameKey: Rk[1][kk.slot][1],
                gold: rk
              };
              const Yk = Nj(Rk) - Nj(jk);
              return "sell" === kk.action && Yk > 0 ? {
                kind: "sold",
                count: Yk,
                gold: rk
              } : null
            }(rk, Qk, kk)) && void 0 !== Rk ? Rk : this.line
          }
          this.show(this.settleView())
        } else "close" === kk[0] ? this.close() : (this.tracker = null === kk[1] ? null : Fj(kk[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = pj;
        const kk = this.toView(this.board).orders.find((kk => kk.accepted && kk.ready));
        kk && (this.tab = "orders", this.selectedOrder = kk.slot)
      }
      queueSale(kk, Rk) {
        const {
          sellLines: jk,
          goldenLines: rk
        } = this.getView();
        [...jk, ...rk].some((jk => Hj(jk, Rk) > 0 && (null === kk || Zj(jk, kk)))) && this.queue({
          action: "sell",
          kind: kk,
          all: Rk
        })
      }
      toView(kk) {
        let [, Rk, jk, rk, Yk, Qk] = kk;
        return {
          open: !0,
          orders: Rk.map(Fj),
          tracked: jk,
          sellLines: rk,
          goldenLines: Yk,
          level: Qk,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let kk = this.toView(this.board);
        for (const Rk of this.commands.getPending()) kk = tj(kk, Rk);
        return {
          ...kk,
          selectedProduce: this.pickProduce(kk)
        }
      }
      settleView() {
        const kk = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = kk.selectedProduce), kk
      }
      pickProduce(kk) {
        var Rk, jk;
        const rk = this.selectedProduce;
        if (rk && oj(kk, rk)) return rk;
        if (rk) return {
          item: rk.item,
          golden: !1
        };
        const [Yk, Qk] = null !== (Rk = null !== (jk = kk.goldenLines[0]) && void 0 !== jk ? jk : kk.sellLines.find((kk => {
          let [, , Rk] = kk;
          return Rk > 0
        }))) && void 0 !== Rk ? Rk : kk.sellLines[0];
        return {
          item: Yk,
          golden: null !== Qk
        }
      }
      queue(kk) {
        this.commands.push(kk), this.set(this.getBoardView())
      }
    }
    var sj = jk(1990);

    function uj() {
      const kk = (0, Yk.useRef)(null);
      return (0, sj.d)(kk), (0, lk.jsx)("span", {
        ref: kk,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Pj(kk) {
      let {
        item: Rk,
        golden: jk
      } = kk;
      return (0, lk.jsx)("span", {
        className: Gk()("GreenvilleFarmProduce", {
          Golden: jk
        }),
        children: (0, lk.jsx)(FR, {
          item: Rk
        })
      })
    }

    function mj(kk) {
      let {
        item: Rk,
        goldenNameKey: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return null !== jk ? (0, lk.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: rk(jk)
      }) : (0, lk.jsx)(zR, {
        item: Rk
      })
    }
    const hj = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function gj(kk, Rk) {
      return kk.accepted ? kk.ready ? "Ready" : Rk ? "Tracking" : "Accepted" : "New"
    }

    function ej(kk) {
      return kk.needs.some((kk => {
        let [, Rk] = kk;
        return null !== Rk
      }))
    }

    function Wj(kk) {
      let {
        order: Rk
      } = kk;
      const [jk, rk] = Rk.needs[0];
      return (0, lk.jsx)(Pj, {
        item: jk,
        golden: null !== rk
      })
    }

    function Oj(kk) {
      let {
        state: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)();
      return (0, lk.jsx)("span", {
        className: Gk()("GreenvilleBoardBadge GreenvilleFarmState", Rk),
        children: jk(hj[Rk])
      })
    }

    function Mj(kk) {
      let {
        needs: Rk
      } = kk;
      return (0, lk.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Rk.map((kk => {
          let [Rk, jk, rk, Yk] = kk;
          const Qk = Yk >= rk;
          return (0, lk.jsxs)("span", {
            className: Gk()("GreenvilleFarmNeed", {
              Met: Qk,
              Golden: null !== jk
            }),
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, lk.jsx)(Pj, {
                item: Rk,
                golden: null !== jk
              })
            }), (0, lk.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, lk.jsx)(mj, {
                item: Rk,
                goldenNameKey: jk
              })
            }), (0, lk.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Qk && "\u2713 ", Math.min(Yk, rk), "/", rk]
            })]
          }, `${Rk}|${jk}`)
        }))
      })
    }

    function kr(kk) {
      let {
        order: Rk,
        inTile: jk = !1
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return (0, lk.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, lk.jsx)(rj, {
          amount: Rk.gold,
          inTile: jk
        }), (0, lk.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: rk("greenvilleGame:boardExpGain", {
            exp: Rk.exp
          })
        })]
      })
    }

    function Rr(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Yk = Rk.orders[Rk.selectedOrder], {
        slot: Qk,
        nameKey: wk,
        needs: Tk,
        accepted: ck,
        ready: yk
      } = Yk, Uk = Qk === Rk.tracked, Ak = wj(Qk, ck, jk.accept), Ck = Tk.reduce(((kk, Rk) => {
        let [, , jk, rk] = Rk;
        return kk + Math.max(0, jk - rk)
      }), 0);
      return (0, lk.jsxs)(XR, {
        icon: (0, lk.jsx)(Wj, {
          order: Yk
        }),
        name: rk(wk),
        badges: (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsx)(Oj, {
            state: gj(Yk, Uk)
          }), ej(Yk) && (0, lk.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: rk("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, lk.jsx)(Mj, {
          needs: Tk
        }), (0, lk.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:farmBoardReward")
            }), (0, lk.jsx)("dd", {
              children: (0, lk.jsx)(kr, {
                order: Yk
              })
            })]
          })
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!ck && (0, lk.jsx)(qR.d, {
            onClick: Ak,
            children: rk("greenvilleGame:farmOrderAccept")
          }), ck && Uk && (0, lk.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, lk.jsx)(SR.e, {
              name: "crosshairs"
            }), rk("greenvilleGame:farmOrderTracking")]
          }), ck && !Uk && (0, lk.jsx)(qR._, {
            onClick: () => {
              jk.track(Qk)
            },
            children: rk("greenvilleGame:farmOrderTrack")
          }), ck && (0, lk.jsx)(qR.j, {
            disabled: !yk,
            loading: Rk.delivering.includes(Qk),
            onClick: () => {
              jk.deliver(Qk)
            },
            children: rk("greenvilleGame:farmOrderDeliver")
          }), ck && !yk && (0, lk.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rk("greenvilleGame:farmBoardMissing", {
              count: Ck
            })
          })]
        })]
      })
    }

    function jr(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(oR, {
          roomy: !0,
          children: Rk.orders.map((kk => (0, lk.jsxs)(tR, {
            icon: (0, lk.jsx)(Wj, {
              order: kk
            }),
            name: rk(kk.nameKey),
            selected: kk.slot === Rk.selectedOrder,
            className: Gk()("GreenvilleFarmBasket", {
              WantsGolden: ej(kk)
            }),
            onSelect: () => {
              jk.selectOrder(kk.slot)
            },
            children: [(0, lk.jsx)(Oj, {
              state: gj(kk, kk.slot === Rk.tracked)
            }), (0, lk.jsx)(Mj, {
              needs: kk.needs
            }), (0, lk.jsx)(kr, {
              order: kk,
              inTile: !0
            })]
          }, kk.slot)))
        }), (0, lk.jsx)(Rr, {
          view: Rk,
          controller: jk
        })]
      })
    }

    function rr(kk) {
      let {
        line: Rk,
        selected: jk,
        onSelect: rk
      } = kk;
      const [Yk, Qk, wk, , Tk] = Rk, ck = null !== Qk;
      return (0, lk.jsxs)(tR, {
        icon: (0, lk.jsx)(Pj, {
          item: Yk,
          golden: ck
        }),
        name: (0, lk.jsx)(mj, {
          item: Yk,
          goldenNameKey: Qk
        }),
        selected: jk,
        className: Gk()("GreenvilleFarmCrate", {
          Golden: ck,
          Empty: 0 === wk
        }),
        onSelect: rk,
        children: [ck && (0, lk.jsx)(uj, {}), wk > 0 && (0, lk.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", wk]
        }), (0, lk.jsx)(rj, {
          amount: Tk,
          inTile: !0
        })]
      })
    }

    function Yr(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Yk = [...Rk.sellLines, ...Rk.goldenLines], Qk = Yk.some((kk => Hj(kk, !1) > 0)), wk = Yk.some((kk => Hj(kk, !0) > 0));
      return (0, lk.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, lk.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: rk("greenvilleGame:farmBoardPrices")
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, lk.jsx)(qR.d, {
            disabled: !Qk,
            onClick: jk.sellSpare,
            children: rk("greenvilleGame:farmStallSellSurplus")
          }), (0, lk.jsx)(qR.T, {
            disabled: !wk,
            onClick: jk.sellAll,
            children: rk("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Qr(kk) {
      let {
        line: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), [Yk, Qk, wk, Tk, ck] = Rk, yk = null !== Qk, Uk = Hj(Rk, !1);
      return (0, lk.jsxs)(XR, {
        icon: (0, lk.jsx)(Pj, {
          item: Yk,
          golden: yk
        }),
        name: (0, lk.jsx)(mj, {
          item: Yk,
          goldenNameKey: Qk
        }),
        badges: yk && (0, lk.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: rk("greenvilleGame:farmBoardGolden")
        }),
        children: [yk && (0, lk.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: rk("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, lk.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:boardYouHave")
            }), (0, lk.jsx)("dd", {
              children: wk
            })]
          }), Tk > 0 && (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:farmBoardKept")
            }), (0, lk.jsx)("dd", {
              children: Tk
            })]
          }), (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:farmBoardSpare")
            }), (0, lk.jsx)("dd", {
              children: Uk
            })]
          }), (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: rk("greenvilleGame:farmBoardPriceEach")
            }), (0, lk.jsx)("dd", {
              children: (0, lk.jsx)(rj, {
                amount: ck
              })
            })]
          })]
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Uk > 0 && (0, lk.jsx)(qR.j, {
            onClick: () => {
              jk.sell(Yk, yk)
            },
            children: rk("greenvilleGame:farmBoardSell", {
              count: Uk
            })
          }), 0 === wk && (0, lk.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rk("greenvilleGame:farmStallNothing")
          }), wk > 0 && 0 === Uk && (0, lk.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rk("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function wr(kk) {
      let {
        view: Rk,
        produce: jk,
        controller: rk
      } = kk;
      const {
        t: Yk
      } = (0, tk.D)(), Qk = kk => {
        const [Rk, Yk] = kk;
        return (0, lk.jsx)(rr, {
          line: kk,
          selected: Zj(kk, jk),
          onSelect: () => {
            rk.selectProduce({
              item: Rk,
              golden: null !== Yk
            })
          }
        }, `${Rk}|${null!==Yk}`)
      };
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsxs)(oR, {
          children: [(0, lk.jsx)(Yr, {
            view: Rk,
            controller: rk
          }), Rk.goldenLines.length > 0 && (0, lk.jsxs)(lk.Fragment, {
            children: [(0, lk.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Yk("greenvilleGame:farmBoardGoldenCrops")
            }), Rk.goldenLines.map(Qk), (0, lk.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Rk.sellLines.map(Qk)]
        }), (0, lk.jsx)(Qr, {
          line: oj(Rk, jk),
          controller: rk
        })]
      })
    }

    function Tr(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Bk.h)(vj, Rk.getView()),
        {
          t: rk
        } = (0, tk.D)(),
        Yk = function(kk) {
          const {
            t: Rk
          } = (0, tk.D)();
          return "delivered" === kk.kind ? Rk("greenvilleGame:tillieDelivered", {
            order: Rk(kk.nameKey),
            gold: kk.gold
          }) : "sold" === kk.kind ? Rk("greenvilleGame:tillieSold", {
            count: kk.count,
            gold: kk.gold
          }) : Rk("greenvilleGame:tillieGreet")
        }(jk.line),
        Qk = jk.selectedProduce;
      if (null === Qk) return null;
      const wk = function(kk) {
        return kk.orders.filter((kk => kk.accepted && kk.ready)).length
      }(jk);
      return (0, lk.jsxs)(HR, {
        open: jk.open,
        onDismiss: Rk.dismiss,
        title: rk("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, lk.jsx)(Qj, {
          children: (0, lk.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: rk("greenvilleGame:farmBoardLevel", {
              level: jk.level
            })
          })
        }),
        tabs: (0, lk.jsx)(ZR, {
          tabs: [{
            id: "orders",
            label: rk("greenvilleGame:farmBoardOrdersTab"),
            badge: wk > 0 && (0, lk.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: rk("greenvilleGame:farmBoardReadyCount", {
                count: wk
              })
            })
          }, {
            id: "stall",
            label: rk("greenvilleGame:farmBoardStallTab")
          }],
          selected: jk.tab,
          onSelect: Rk.selectTab
        }),
        status: {
          speaker: rk("greenvilleGame:farmTillieName"),
          line: Yk
        },
        children: ["orders" === jk.tab && (0, lk.jsx)(jr, {
          view: jk,
          controller: Rk
        }), "stall" === jk.tab && (0, lk.jsx)(wr, {
          view: jk,
          produce: Qk,
          controller: Rk
        })]
      })
    }
    var cr = jk(66330);

    function yr(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(fj, null);
      const {
        t: jk
      } = (0, tk.D)(), rk = Rk.getTracker();
      return null === rk ? null : (0, lk.jsxs)(rR.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, lk.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: jk(rk.nameKey)
        }), (0, lk.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: rk.needs.map((kk => {
            let [Rk, rk, Yk, Qk] = kk;
            return (0, lk.jsxs)("li", {
              className: Gk()("GreenvilleTrackerRow", {
                Done: Qk >= Yk,
                Golden: null !== rk
              }),
              children: [(0, lk.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, lk.jsx)(Dk.c, {
                  itemName: Rk,
                  amount: 0
                })
              }), (0, lk.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === rk ? (0, cr.e)(jk, Rk) : jk(rk)
              }), (0, lk.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Qk, Yk), "/", Yk]
              })]
            }, `${Rk}|${rk}`)
          }))
        }), rk.ready && (0, lk.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: jk("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Ur = "greenvillePlaceView",
      Ar = "greenvilleMoodView";
    class Cr {
      constructor(kk, Rk) {
        this.publishPlace = kk, this.publishMood = Rk, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      xA(kk) {
        const Rk = performance.now();
        switch (kk[0]) {
          case "hudMood": {
            const [, jk, rk, Yk, Qk, wk, Tk] = kk;
            return this.mood = {
              energy: jk,
              earningsPercent: rk,
              breakEvenEnergy: Yk,
              restedEndsAt: Qk > 0 ? Rk + Qk : 0,
              adBoosted: wk,
              luckPercent: Tk
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Rk, jk, rk] = kk;
            this.place = {
              kind: Rk,
              place: jk,
              levels: rk
            };
            break
          }
          case "hudJob": {
            const [Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk] = kk;
            this.place = {
              kind: Rk,
              place: jk,
              job: rk,
              level: Yk,
              expInto: Qk,
              expNeeded: wk,
              status: null === Tk ? null : Er(Tk),
              next: null === ck ? null : {
                item: ck[0],
                nameKey: ck[1],
                level: ck[2]
              },
              stats: yk.map((kk => {
                let [Rk, jk, rk, Yk] = kk;
                return {
                  stat: Rk,
                  value: jk,
                  max: rk,
                  boosted: Yk
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk] = kk;
            this.place = {
              kind: jk,
              houseName: rk,
              ownerName: Yk,
              isOwner: Qk,
              visitorsAllowed: wk,
              pvp: Tk,
              parkour: ck,
              runStartedAt: yk < 0 ? null : this.getRunStart(Rk - yk),
              bestTimes: Uk.map((kk => {
                let [Rk, jk] = kk;
                return {
                  playerName: Rk,
                  seconds: jk
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Rk, jk, rk] = kk;
            this.place = {
              kind: Rk,
              eliminations: jk,
              wins: rk
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(kk) {
        var Rk;
        const jk = "hudHome" === (null === (Rk = this.place) || void 0 === Rk ? void 0 : Rk.kind) ? this.place.runStartedAt : null;
        return null !== jk && Math.abs(jk - kk) < 500 ? jk : kk
      }
    }

    function Er(kk) {
      switch (kk[0]) {
        case "hudTier":
          return {
            kind: kk[0], tierKey: kk[1], locked: kk[2]
          };
        case "hudBay":
          return {
            kind: kk[0], materialKey: kk[1], objectKey: kk[2], percent: kk[3]
          };
        case "hudBayEmpty":
          return {
            kind: kk[0]
          };
        case "hudFarmTier":
          return {
            kind: kk[0], goldenPercent: kk[1]
          }
      }
    }
    var Gr = jk(6423),
      Lr = jk(1445),
      Dr = jk(1178),
      br = jk(6672),
      Br = jk(1591),
      Ir = jk(933);
    const dr = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      lr = Ir.e.zA,
      Sr = 1e3 * lr,
      qr = lr,
      nr = qr + 2 * lr,
      Kr = 4 * nr + qr;

    function ar(kk, Rk, jk) {
      return Rk >= kk.x0 && Rk <= kk.x1 && jk >= kk.z0 && jk <= kk.z1
    }
    const pr = dr.h,
      zr = Object.fromEntries(Object.entries(dr.d).map((kk => {
        let [Rk, {
          name: jk
        }] = kk;
        return [Rk, jk]
      })));

    function Fr(kk, Rk) {
      return [Sr + qr + kk * nr, Sr + qr + Rk * nr]
    }

    function Hr() {
      const kk = [];
      pr.forEach(((Rk, jk) => {
        Rk.forEach(((Rk, rk) => {
          if ("residential" !== Rk.kind) return;
          const [Yk, Qk] = Fr(rk, jk);
          for (const [jk, wk, Tk] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) kk.push({
            chunk: [Yk / lr + jk, 0, Qk / lr + wk],
            facing: Tk,
            neighbourhood: Rk.name
          })
        }))
      }));
      const Rk = Sr + Kr / 2,
        jk = kk => {
          let {
            chunk: jk
          } = kk;
          return Math.hypot(jk[0] * lr + lr / 2 - Rk, jk[2] * lr + lr / 2 - Rk)
        };
      return kk.sort(((kk, Rk) => jk(kk) - jk(Rk)))
    }
    const Zr = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      or = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function tr(kk, Rk) {
      switch (Rk) {
        case "quarry":
          return zr.quarry;
        case "demolitionYard":
          return zr.industry;
        case "marketStreet":
          return zr.market;
        case "farm":
          return zr.farm;
        case "lumberMill":
          return zr.lumberMill;
        case "supermarket":
          return kk("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return kk(`greenvilleGame:${Rk}`)
      }
    }

    function Xr(kk) {
      let {
        controller: Rk,
        children: jk
      } = kk;
      (0, Bk.h)(Ur, null);
      const [rk, Qk] = (0, Yk.useState)(null), [wk, Tk] = (0, Yk.useState)(null);
      (0, Gr.p)(wk, ".RightElements"),
      function(kk) {
        const Rk = (0, br.g)(Lk.o),
          jk = (0, Dr.o)(Lr.q);
        (0, Yk.useLayoutEffect)((() => {
          if (!kk || null === Rk || !jk) return;
          const rk = new ResizeObserver((() => {
            kk.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Rk-kk.getBoundingClientRect().top)}px`)
          }));
          return rk.observe(kk, {
            box: "border-box"
          }), () => {
            rk.disconnect(), kk.style.removeProperty("--greenville-top-bar-below")
          }
        }), [kk, Rk, jk])
      }(rk);
      const ck = Rk.getPlace(),
        yk = "hudTown" === (null === ck || void 0 === ck ? void 0 : ck.kind) ? ck : null;
      return (0, lk.jsx)(Lk.f, {
        placement: "topRight",
        children: (0, lk.jsx)("div", {
          ref: Qk,
          className: "GreenvilleHudColumn",
          children: (0, lk.jsxs)("div", {
            ref: Tk,
            className: "GreenvilleHudColumnStack",
            children: [jk, yk && (0, lk.jsx)(Jr, {
              levels: yk.levels
            }), "hudJob" === (null === ck || void 0 === ck ? void 0 : ck.kind) && (0, lk.jsx)(Nr, {
              job: ck
            }), "hudHome" === (null === ck || void 0 === ck ? void 0 : ck.kind) && ck.bestTimes.length > 0 && (0, lk.jsx)(vr, {
              home: ck
            }), "hudSpleef" === (null === ck || void 0 === ck ? void 0 : ck.kind) && (0, lk.jsx)(rR.b, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, lk.jsx)(xr, {
                rows: [
                  ["greenvilleGame:spleefEliminations", ck.eliminations],
                  ["greenvilleGame:spleefWins", ck.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function xr(kk) {
      let {
        rows: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)();
      return (0, lk.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Rk.map((kk => {
          let [Rk, rk] = kk;
          return (0, lk.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: jk(Rk)
            }), (0, lk.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, RR.g)(rk)
            })]
          }, Rk)
        }))
      })
    }

    function Jr(kk) {
      let {
        levels: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)();
      return (0, lk.jsxs)(rR.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, lk.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: jk("greenvilleGame:jobs")
        }), (0, lk.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: rk.map(((kk, rk) => {
            const Yk = Rk[rk],
              Qk = jk(`greenvilleGame:${kk}`);
            return (0, lk.jsxs)("li", {
              className: Gk()("GreenvilleJobsStripJob", {
                Max: Yk >= 50
              }),
              "aria-label": jk("greenvilleGame:jobLevel", {
                job: Qk,
                level: Yk
              }),
              children: [(0, lk.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, lk.jsx)(Dk.c, {
                  itemName: Zr[kk],
                  amount: 0
                })
              }), (0, lk.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Qk
              }), (0, lk.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: jk("greenvilleGame:levelShort", {
                  level: Yk
                })
              })]
            }, kk)
          }))
        })]
      })
    }

    function Nr(kk) {
      let {
        job: {
          stats: Rk,
          next: jk
        }
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return (0, lk.jsxs)(lk.Fragment, {
        children: [Rk.length > 0 && (0, lk.jsx)(rR.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, lk.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Rk.map((kk => {
              let {
                stat: Rk,
                value: jk,
                max: Yk,
                boosted: Qk
              } = kk;
              return (0, lk.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, lk.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: rk(or[Rk])
                }), (0, lk.jsxs)("span", {
                  className: Gk()("GreenvilleTrackerValue", {
                    Boosted: Qk
                  }),
                  children: [(0, RR.g)(jk), null !== Yk && `/${(0,RR.g)(Yk)}`]
                })]
              }, Rk)
            }))
          })
        }), null !== jk && (0, lk.jsxs)(rR.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, lk.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: rk("greenvilleGame:nextUnlock")
          }), (0, lk.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, lk.jsx)(Dk.c, {
                itemName: jk.item,
                amount: 0
              })
            }), (0, lk.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, lk.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: rk(jk.nameKey)
              }), (0, lk.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: rk("greenvilleGame:unlockAtLevel", {
                  level: jk.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function vr(kk) {
      let {
        home: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, tk.D)(), Yk = (0, jj.i)("hiddenPlayerNames");
      return (0, lk.jsxs)(rR.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, lk.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, lk.jsx)(SR.e, {
            name: "trophy"
          }), jk("greenvilleGame:parkourBestTimes")]
        }), (0, lk.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Rk.bestTimes.slice(0, 3).map(((kk, Rk) => {
            let {
              playerName: Qk,
              seconds: wk
            } = kk;
            return (0, lk.jsxs)("li", {
              className: Gk()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Rk
              }),
              children: [(0, lk.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Rk + 1
              }), (0, lk.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Br.e)(Qk, Yk)
              }), (0, lk.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: jk("greenvilleGame:parkourTime", {
                  seconds: wk.toLocaleString(rk.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Rk}|${Qk}`)
          }))
        })]
      })
    }
    const fr = "greenvilleLevelUpsView";
    class ir {
      constructor(kk) {
        this.publishReveals = kk, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = kk => {
          var Rk, jk;
          this.dispose(), this.heldAfterToken = null !== (Rk = null === (jk = this.reveals[0]) || void 0 === jk ? void 0 : jk.token) && void 0 !== Rk ? Rk : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), kk)
        }, this.celebrate = (kk, Rk) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: kk,
            gold: Rk,
            token: ++this.token
          }])
        }, this.revealed = kk => {
          this.setReveals(this.reveals.filter((Rk => Rk.token !== kk)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((kk => kk.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      xA(kk) {
        const [Rk, jk, rk] = kk;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Rk,
          level: jk,
          unlocks: rk.map((kk => {
            let [Rk, jk, rk] = kk;
            return {
              item: Rk,
              nameKey: jk,
              level: rk
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(kk) {
        this.reveals = kk, this.publishReveals(this.getReveals())
      }
    }
    const Vr = [{
        opacity: 0
      }, {
        opacity: 1,
        offset: .04
      }, {
        opacity: 1,
        offset: .9
      }, {
        opacity: 0
      }],
      sr = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      ur = Array.from({
        length: 16
      }, ((kk, Rk) => ({
        "--angle": 360 * Rk / 16 + Rk % 3 * 7 + "deg",
        "--distance": 5 + Rk % 4 * 1.2 + "rem",
        "--delay": Rk % 5 * 30 + "ms"
      })));

    function Pr(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(fr, null);
      const jk = Rk.getReveals();
      return 0 === jk.length ? null : (0, Fk.createPortal)((0, lk.jsx)(mr, {
        reveal: jk[0],
        onDone: Rk.revealed
      }, jk[0].token), document.body)
    }

    function mr(kk) {
      let {
        reveal: Rk,
        onDone: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Qk = (0, Yk.useRef)(null), wk = "levelUp" === Rk.kind ? Rk.unlocks : [], Tk = 0 === wk.length ? 2600 : 4200;
      return (0, Yk.useLayoutEffect)((() => {
        const kk = document.querySelector(".GreenvilleTopBar");
        kk && Qk.current.style.setProperty("--top-bar-bottom", `${kk.getBoundingClientRect().bottom}px`)
      }), []), (0, Yk.useEffect)((() => {
        const kk = Qk.current.animate(Vr, {
          duration: Tk,
          fill: "both"
        });
        return kk.onfinish = () => {
          jk(Rk.token)
        }, () => {
          kk.onfinish = null, kk.cancel()
        }
      }), [Rk, Tk, jk]), (0, lk.jsxs)("div", {
        ref: Qk,
        className: Gk()("GreenvilleLevelUpReveal", {
          Plain: 0 === wk.length
        }),
        style: {
          "--reveal-ms": `${Tk}ms`,
          "--unlock-count": wk.length
        },
        role: "status",
        children: [wk.length > 0 && (0, lk.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, lk.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, lk.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, lk.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, lk.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: ur.map(((kk, Rk) => (0, lk.jsx)("span", {
                style: kk
              }, Rk)))
            }), (0, lk.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: wk.map((kk => (0, lk.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, lk.jsx)(Dk.c, {
                  itemName: kk.item,
                  amount: 0
                })
              }, `${kk.level}|${kk.nameKey}`)))
            })]
          })
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Rk.kind && (0, lk.jsx)(hr, {
            levelUp: Rk
          }), "celebration" === Rk.kind && (0, lk.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: rk(sr[Rk.celebration], {
              gold: (0, RR.g)(Rk.gold)
            })
          })]
        })]
      })
    }

    function hr(kk) {
      let {
        levelUp: {
          job: Rk,
          level: jk,
          unlocks: rk
        }
      } = kk;
      const {
        t: Yk
      } = (0, tk.D)(), Qk = Yk(`greenvilleGame:${Rk}`);
      return (0, lk.jsxs)(lk.Fragment, {
        children: [rk.length > 0 && (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Yk("greenvilleGame:levelUpUnlockHeading", {
              job: Qk,
              level: 1 === rk.length ? rk[0].level : jk
            })
          }), (0, lk.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: rk.map((kk => (0, lk.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Yk(kk.nameKey)
            }, `${kk.level}|${kk.nameKey}`)))
          })]
        }), 0 === rk.length && (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Yk("greenvilleGame:levelUpHeading")
          }), (0, lk.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Yk("greenvilleGame:jobLevel", {
              job: Qk,
              level: jk
            })
          })]
        })]
      })
    }
    const gr = "greenvilleMarketView";

    function er(kk) {
      return kk.map((kk => {
        let [Rk, jk, rk, Yk, Qk, wk] = kk;
        return {
          key: `${Rk}|${jk}|${rk}|${Yk}|${Qk}`,
          icon: Rk,
          target: [jk, rk, Yk],
          item: Qk,
          label: wk
        }
      }))
    }

    function Wr(kk, Rk) {
      return Rk > 0 ? kk + Rk : 0
    }
    class Or {
      constructor(kk) {
        this.EA = kk, this.view = null
      }
      getView() {
        return this.view
      }
      xA(kk) {
        const Rk = performance.now();
        switch (kk[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [jk, rk, Yk, Qk, wk, Tk] = kk;
            this.view = {
              job: {
                kind: jk,
                goods: rk,
                shelves: Qk,
                speedyEndsAt: Wr(Rk, wk),
                onTimeEndsAt: Wr(Rk, Tk)
              },
              waypoints: er(Yk)
            };
            break
          }
          case "marketStock": {
            const [jk, rk, Yk, Qk, wk] = kk;
            this.view = {
              job: {
                kind: jk,
                goods: rk,
                shelves: [],
                speedyEndsAt: Wr(Rk, Qk),
                onTimeEndsAt: Wr(Rk, wk)
              },
              waypoints: er(Yk)
            };
            break
          }
          case "marketDeliver": {
            const [jk, rk, Yk, Qk, wk, Tk] = kk;
            this.view = {
              job: {
                kind: jk,
                parcelsLeft: rk,
                delivered: Yk,
                gold: Qk,
                endsAt: Rk + Tk
              },
              waypoints: er(wk)
            };
            break
          }
        }
        this.EA(this.view)
      }
    }
    var Mr = jk(42260);
    const kY = [{
      transform: "scale(1)",
      filter: "brightness(1)"
    }, {
      transform: "scale(1.35)",
      filter: "brightness(1.4)",
      offset: .3
    }, {
      transform: "scale(1)",
      filter: "brightness(1)"
    }];

    function RY(kk) {
      var Rk;
      let {
        controller: jk
      } = kk;
      (0, Bk.h)(gr, null);
      const rk = null === (Rk = jk.getView()) || void 0 === Rk ? void 0 : Rk.job;
      return "marketDeliver" !== (null === rk || void 0 === rk ? void 0 : rk.kind) ? null : (0, lk.jsx)(Lk.f, {
        placement: "topCentre",
        children: (0, lk.jsx)(jY, {
          endsAt: rk.endsAt,
          delivered: rk.delivered
        })
      })
    }

    function jY(kk) {
      let {
        endsAt: Rk,
        delivered: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Qk = (0, Mr.h)(Rk), wk = (0, Yk.useRef)(null), Tk = (0, Yk.useRef)(null), ck = (0, Yk.useRef)({
        endsAt: Rk,
        delivered: jk
      }), [yk, Ak] = (0, Yk.useState)(null);
      return (0, Yk.useLayoutEffect)((() => {
        const kk = jk > ck.current.delivered ? Math.round((Rk - ck.current.endsAt) / 1e3) : 0;
        var rk;
        (ck.current = {
          endsAt: Rk,
          delivered: jk
        }, kk <= 0) || (Ak((Rk => {
          var jk;
          return {
            seconds: kk,
            token: (null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.token) && void 0 !== jk ? jk : 0) + 1
          }
        })), (0, Uk.b)() || (null === (rk = Tk.current) || void 0 === rk || rk.cancel(), Tk.current = wk.current.animate(kY, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Rk, jk]), (0, Yk.useEffect)((() => () => {
        var kk;
        null === (kk = Tk.current) || void 0 === kk || kk.cancel()
      }), []), (0, lk.jsxs)("div", {
        className: Gk()("GreenvilleMarketCountdown Market", {
          Urgent: Qk < 10
        }),
        role: "timer",
        children: [(0, lk.jsx)("div", {
          ref: wk,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, Mr.c)(Qk)
        }), null !== yk && (0, lk.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Ak(null)
          },
          children: rk("greenvilleGame:marketCountdownAdded", {
            seconds: yk.seconds
          })
        }, yk.token)]
      })
    }

    function rY(kk) {
      var Rk;
      let {
        controller: jk
      } = kk;
      (0, Bk.h)(gr, null);
      const rk = null === (Rk = jk.getView()) || void 0 === Rk ? void 0 : Rk.job;
      return rk ? (0, lk.jsxs)(rR.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === rk.kind && (0, lk.jsx)(wY, {
          shift: rk
        }), "marketDeliver" !== rk.kind && (0, lk.jsx)(YY, {
          task: rk
        })]
      }) : null
    }

    function YY(kk) {
      let {
        task: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)(), rk = "marketPick" === Rk.kind && Rk.goods.every((kk => {
        let [, Rk] = kk;
        return 0 === Rk
      }));
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: jk("marketPick" === Rk.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, lk.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Rk.goods.map((kk => {
            let [Rk, rk, Yk] = kk;
            return (0, lk.jsxs)("li", {
              className: Gk()("GreenvilleTrackerRow", {
                Done: 0 === rk
              }),
              children: [(0, lk.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, lk.jsx)(Dk.c, {
                  itemName: Rk,
                  amount: 0
                })
              }), (0, lk.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, cr.e)(jk, Rk)
              }), (0, lk.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Yk - rk, "/", Yk]
              })]
            }, Rk)
          }))
        }), rk && (0, lk.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: jk("greenvilleGame:marketPanelReturn")
        }), (0, lk.jsx)(QY, {
          speedyEndsAt: Rk.speedyEndsAt,
          onTimeEndsAt: Rk.onTimeEndsAt
        })]
      })
    }

    function QY(kk) {
      let {
        speedyEndsAt: Rk,
        onTimeEndsAt: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Yk = (0, Mr.h)(Rk), Qk = (0, Mr.h)(jk);
      return Yk > 0 ? (0, lk.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: rk("greenvilleGame:marketPanelSpeedy", {
          seconds: Yk
        })
      }) : Qk > 0 ? (0, lk.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: rk("greenvilleGame:marketPanelOnTime", {
          seconds: Qk
        })
      }) : null
    }

    function wY(kk) {
      let {
        shift: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)();
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: jk("greenvilleGame:marketPanelDeliveries")
        }), (0, lk.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, lk.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: jk("greenvilleGame:marketPanelParcels")
            }), (0, lk.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Rk.parcelsLeft
            })]
          }), (0, lk.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: jk("greenvilleGame:marketPanelDelivered")
            }), (0, lk.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Rk.delivered
            })]
          }), (0, lk.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: jk("greenvilleGame:marketPanelEarned")
            }), (0, lk.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, lk.jsx)(Dk.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, lk.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, RR.g)(Rk.gold)
            })]
          })]
        }), 0 === Rk.parcelsLeft && (0, lk.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: jk("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var TY = jk(66161);
    const cY = [1, .8, .2],
      yY = .02,
      UY = [];
    class AY {
      constructor(kk, Rk) {
        this.api = kk, this.market = Rk, this.shelves = UY, this.goods = new Map
      }
      frame() {
        var kk;
        const Rk = null === (kk = this.market.getView()) || void 0 === kk ? void 0 : kk.job,
          jk = "marketPick" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) ? Rk.shelves : UY;
        if (jk !== this.shelves) {
          this.shelves = jk;
          for (const [kk, Rk] of this.goods) {
            jk.some((Rk => {
              let [jk] = Rk;
              return jk === kk
            })) || (this.disposeMeshes(Rk), this.goods.delete(kk))
          }
          for (const [kk, Rk] of jk) this.goods.has(kk) || this.goods.set(kk, [this.buildMesh(Rk, !1), this.buildMesh(Rk, !0)])
        }
      }
      dispose() {
        for (const kk of this.goods.values()) this.disposeMeshes(kk);
        this.goods.clear(), this.shelves = UY
      }
      buildMesh(kk, Rk) {
        const jk = [kk[0], kk[1], kk[2]],
          rk = [],
          Yk = [];
        for (let Qk = 0; Qk < kk.length; Qk += 6) {
          const wk = [kk[Qk] - jk[0] - yY, kk[Qk + 1] - jk[1] - yY, kk[Qk + 2] - jk[2] - yY],
            Tk = [kk[Qk + 3] - jk[0] + yY, kk[Qk + 4] - jk[1] + yY, kk[Qk + 5] - jk[2] + yY],
            ck = [Tk[0] - wk[0], Tk[1] - wk[1], Tk[2] - wk[2]],
            yk = [(wk[0] + Tk[0]) / 2, (wk[1] + Tk[1]) / 2, (wk[2] + Tk[2]) / 2];
          Rk ? (0, TY.b)(rk, Yk, yk, ck, .06) : (0, TY.j)(rk, Yk, yk, ck)
        }
        return this.api.createGameMesh({
          positions: rk,
          indices: Yk
        }, {
          rgb: cY,
          alpha: Rk ? .85 : .14
        }, jk)
      }
      disposeMeshes(kk) {
        for (const Rk of kk) this.api.disposeGameMesh(Rk)
      }
    }
    const CY = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      EY = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function GY(kk) {
      let {
        market: Rk,
        markers: jk
      } = kk;
      (0, Bk.h)(gr, null);
      const rk = Rk.getView();
      if (null === rk || void 0 === rk || !rk.waypoints.length) return null;
      const {
        job: Yk,
        waypoints: Qk
      } = rk, wk = "marketDeliver" === Yk.kind ? [] : Yk.goods;
      return (0, lk.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Qk.map((kk => {
          var Rk, rk;
          return (0, lk.jsx)(LY, {
            waypoint: kk,
            left: null !== (Rk = null === (rk = wk.find((Rk => {
              let [jk] = Rk;
              return jk === kk.item
            }))) || void 0 === rk ? void 0 : rk[1]) && void 0 !== Rk ? Rk : null,
            bind: jk.waypoints.bindMarker(kk.key)
          }, kk.key)
        }))
      })
    }

    function LY(kk) {
      let {
        waypoint: {
          icon: Rk,
          item: jk,
          label: rk
        },
        left: Yk,
        bind: Qk
      } = kk;
      return (0, lk.jsxs)(DY, {
        bind: Qk,
        look: EY[Rk],
        label: rk,
        children: [null !== jk && (0, lk.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, lk.jsx)(Dk.c, {
            itemName: jk,
            amount: 0
          })
        }), null !== Yk && (0, lk.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Yk]
        }), null === jk && (0, lk.jsx)(SR.e, {
          name: CY[Rk]
        })]
      })
    }

    function DY(kk) {
      let {
        bind: Rk,
        look: jk,
        label: rk,
        extra: Yk,
        children: Qk
      } = kk;
      return (0, lk.jsxs)("div", {
        ref: Rk,
        className: Gk()("GreenvilleMarketWaypoint", {
          House: "house" === jk,
          Shelf: "shelf" === jk
        }),
        children: ["house" === jk && (0, lk.jsx)(bY, {}), (0, lk.jsx)(rR.b, {
          level: "plain" === jk ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: Qk
        }), Yk, (0, lk.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== rk && (0, lk.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: rk
          }), (0, lk.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function bY() {
      const kk = (0, Yk.useRef)(null);
      return (0, sj.d)(kk), (0, lk.jsx)("span", {
        ref: kk,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const BY = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class IY {
      constructor(kk) {
        this.market = kk, this.waypoints = new yk.b(BY, "greenvilleGame:marketDistance")
      }
      frame(kk, Rk) {
        this.waypoints.setRender(kk);
        const jk = this.market.getView();
        if (jk && this.waypoints.hasMarkers())
          for (const {
              key: rk,
              icon: Yk,
              target: Qk
            }
            of jk.waypoints) {
            const [kk, wk, Tk] = Qk;
            if (this.waypoints.update(rk, kk, wk + 1, Tk, Rk), "marketShelf" === Yk && "marketPick" === jk.job.kind) {
              const jk = null !== Rk && Math.hypot(kk - Rk[0], Tk - Rk[2]) < 6;
              this.waypoints.toggleClass(rk, "Near", jk)
            }
          }
      }
    }
    const dY = "greenvilleMapView",
      lY = {
        open: !1
      };
    class SY extends BR {
      constructor(kk, Rk, jk) {
        super(lY, kk, Rk), this.nav = jk, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(kk) {
        super.set(kk), this.nav.setFullMapOpen(kk.open)
      }
    }
    var qY = jk(66590),
      nY = jk(66602);
    const KY = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function aY(kk, Rk) {
      return Rk.map(((Rk, jk) => {
        const rk = Rk.lastIndexOf(" "),
          Yk = Rk.slice(rk + 1);
        let Qk = KY[Yk];
        return void 0 === Qk && (console.warn(`Greenville street "${Rk}" has no suffix abbreviation`), Qk = Yk), {
          axis: kk,
          line: jk,
          name: Rk,
          shortName: Rk.slice(0, rk),
          suffix: Qk
        }
      }))
    }
    const pY = {
        eastWest: aY("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: aY("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      zY = {
        kind: "outside"
      };

    function FY(kk, Rk, jk) {
      return 100 * (kk + 1) + Rk + (jk ? 1 : 0)
    }

    function HY(kk, Rk, jk, rk) {
      return {
        x0: Sr + kk,
        z0: Sr + Rk,
        x1: Sr + kk + jk - 1,
        z1: Sr + Rk + rk - 1
      }
    }
    let ZY = null;

    function oY(kk, Rk, jk, rk) {
      if (rk && "outside" !== rk.kind) {
        const {
          box: jk
        } = rk;
        if (!ar(jk, kk, Rk) && ar({
            x0: jk.x0 - 2,
            z0: jk.z0 - 2,
            x1: jk.x1 + 2,
            z1: jk.z1 + 2
          }, kk, Rk)) return rk
      }
      return function(kk, Rk, jk) {
        const {
          eastWest: rk,
          northSouth: Yk
        } = pY;
        switch (kk.kind) {
          case "outside":
            return zY;
          case "street": {
            const Rk = kk.segment * nr + qr,
              jk = kk.line * nr;
            return {
              kind: "street",
              box: "eastWest" === kk.axis ? HY(Rk, jk, nr - qr, qr) : HY(jk, Rk, qr, nr - qr),
              street: pY[kk.axis][kk.line],
              block: 100 * (kk.segment + 1)
            }
          }
          case "junction": {
            const Qk = HY(kk.column * nr, kk.row * nr, qr, qr),
              wk = [rk[kk.row], Yk[kk.column]],
              Tk = "street" === (null === jk || void 0 === jk ? void 0 : jk.kind) ? jk.street : "junction" === (null === jk || void 0 === jk ? void 0 : jk.kind) ? jk.along : null,
              ck = Tk && wk.includes(Tk) ? Tk : Math.abs(Math.sin(Rk)) > Math.abs(Math.cos(Rk)) ? wk[0] : wk[1];
            return {
              kind: "junction",
              box: Qk,
              along: ck,
              cross: ck === wk[0] ? wk[1] : wk[0]
            }
          }
          case "plot": {
            const Rk = kk.column * nr + qr + kk.dx * qr,
              jk = kk.row * nr + qr + kk.dz * qr,
              Yk = 0 === kk.dz;
            return {
              kind: "plot",
              box: HY(Rk, jk, qr, qr),
              plotId: (Qk = (Sr + Rk) / qr, wk = (Sr + jk) / qr, ZY || (ZY = new Map(Hr().map(((kk, Rk) => {
                let {
                  chunk: jk
                } = kk;
                return [`${jk[0]},${jk[2]}`, Rk + 1]
              })))), ZY.get(`${Qk},${wk}`)),
              number: FY(kk.column, 0 === kk.dx ? 30 : 70, Yk),
              street: rk[Yk ? kk.row : kk.row + 1],
              neighbourhood: kk.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Rk,
              row: jk,
              district: Yk
            } = kk;
            return {
              kind: "tile",
              box: HY(Rk * nr + qr, jk * nr + qr, nr - qr, nr - qr),
              district: Yk,
              number: FY(Rk, 50, !0),
              street: rk[jk]
            }
          }
        }
        var Qk, wk
      }(function(kk, Rk) {
        const jk = kk - Sr,
          rk = Rk - Sr;
        if (jk < 0 || rk < 0 || jk >= Kr || rk >= Kr) return {
          kind: "outside"
        };
        const Yk = Math.floor(jk / nr),
          Qk = Math.floor(rk / nr),
          wk = jk - Yk * nr - qr,
          Tk = rk - Qk * nr - qr;
        if (wk < 0 && Tk < 0) return {
          kind: "junction",
          column: Yk,
          row: Qk
        };
        if (Tk < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Qk,
          segment: Yk
        };
        if (wk < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Yk,
          segment: Qk
        };
        const ck = pr[Qk][Yk];
        return "residential" === ck.kind ? {
          kind: "plot",
          column: Yk,
          row: Qk,
          dx: Math.floor(wk / qr),
          dz: Math.floor(Tk / qr),
          neighbourhood: ck.name
        } : {
          kind: "tile",
          column: Yk,
          row: Qk,
          district: ck.district
        }
      }(kk, Rk), jk, rk)
    }

    function tY(kk) {
      switch (kk.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${kk.along.name}|${kk.cross.name}`;
        case "plot":
        case "tile":
          return `${kk.kind}|${kk.number}|${kk.street.name}`;
        case "street":
          return `street|${kk.block}|${kk.street.name}`
      }
    }
    const XY = Ir.e.zA,
      xY = {
        origin: Sr,
        size: Kr,
        XR: -2 * XY,
        xR: 4 * XY
      },
      JY = new Set(["quarry", "industry"]);
    const NY = {
        origin: 1562 * XY,
        size: 13 * XY,
        XR: 0,
        xR: 5 * XY
      },
      vY = jk.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var fY = jk(66619),
      iY = jk(66597),
      VY = jk(43154),
      sY = jk(43145),
      uY = jk(961);
    const PY = Ir.e.zA;
    class mY {
      constructor(kk, Rk, jk) {
        this.api = kk, this.map = Rk, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(PY, PY), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.dE = !1, this.ids = new Uint16Array(PY * PY), this.tops = new Int32Array(PY * PY), this.edgeIds = new Uint16Array(PY), this.edgeTops = new Int32Array(PY), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = kk => {
          this.cancelIdle = null;
          let Rk = !1;
          const jk = performance.now();
          let rk = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Yk of this.order) {
              if (!this.readVersions(Yk)) continue;
              const Qk = !kk.didTimeout && kk.timeRemaining() < 2;
              if (!rk && (Qk || performance.now() - jk > 6)) {
                Rk = !0;
                break
              }
              rk = !1, this.versions.set(this.current, Yk * this.layers), this.paint(Yk % this.columns, Math.floor(Yk / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Rk ? 0 : 500)
        };
        const {
          origin: rk,
          size: Yk,
          XR: Qk,
          xR: wk
        } = Rk.area;
        this.columns = Yk / PY, this.lowestLayer = Qk / PY, this.layers = (wk - Qk) / PY, this.plots = new Set(jk.map((kk => {
          let {
            chunkX: Rk,
            chunkZ: jk
          } = kk;
          return jk * this.columns + Rk
        }))), this.heights = new Int32Array(Yk * Yk).fill(VY.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Yk, this.canvas.height = Yk, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== jk.length ? (this.focusOn(rk + Yk / 2, rk + Yk / 2), Promise.all([(0, sY.d)(), this.drawBakedMap()]).then((kk => {
          let [Rk] = kk;
          this.colours = {
            lookup: Rk,
            drawn: Rk.getDrawnIds()
          }
        }), (kk => {
          console.error("Greenville map: block colours failed to load", kk)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(kk) {
        this.host = kk, null === kk || void 0 === kk || kk.replaceChildren(this.canvas)
      }
      focusOn(kk, Rk) {
        const {
          columns: jk
        } = this, {
          origin: rk
        } = this.map.area, Yk = Math.min(jk - 1, Math.max(0, Math.floor((kk - rk) / PY))), Qk = Math.min(jk - 1, Math.max(0, Math.floor((Rk - rk) / PY)));
        Yk === this.focus.column && Qk === this.focus.row || (this.focus = {
          column: Yk,
          row: Qk
        }, this.order = [...this.plots].sort(((kk, Rk) => Math.hypot(kk % jk - Yk, Math.floor(kk / jk) - Qk) - Math.hypot(Rk % jk - Yk, Math.floor(Rk / jk) - Qk))))
      }
      forget(kk, Rk) {
        const jk = Rk * this.columns + kk;
        this.stale[jk] = 1, this.versions.fill(NaN, jk * this.layers, (jk + 1) * this.layers)
      }
      dispose() {
        var kk, Rk;
        null !== this.timer && clearTimeout(this.timer), null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.host = null, this.dE = !0, null === (Rk = this.baked) || void 0 === Rk || Rk.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const kk = await fetch(this.map.imageUrl);
          if (!kk.ok) throw new Error(`HTTP ${kk.status}`);
          const Rk = await createImageBitmap(await kk.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.dE) return void Rk.close();
          this.baked = Rk, this.context.drawImage(Rk, 0, 0)
        } catch (kk) {
          console.error("Greenville map: the baked map failed to load", kk)
        }
      }
      schedule(kk) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, uY.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), kk)
      }
      readVersions(kk) {
        const {
          origin: Rk
        } = this.map.area, jk = Rk / PY + kk % this.columns, rk = Rk / PY + Math.floor(kk / this.columns);
        let Yk = !1;
        for (let wk = 0; wk < this.layers; wk++) {
          var Qk;
          const Rk = null !== (Qk = this.api.getChunkVersion(jk, this.lowestLayer + wk, rk)) && void 0 !== Qk ? Qk : 0;
          this.current[wk] = Rk, Yk ||= Rk !== this.versions[kk * this.layers + wk]
        }
        return Yk
      }
      repaintIfPainted(kk, Rk) {
        const jk = Rk * this.columns + kk;
        kk < this.columns && Rk < this.columns && 1 === this.painted[jk] && this.versions.fill(NaN, jk * this.layers, (jk + 1) * this.layers)
      }
      storeHeights(kk, Rk) {
        const {
          size: jk
        } = this.map.area;
        let rk = !1,
          Yk = !1;
        for (let Qk = 0; Qk < this.ids.length; Qk++) {
          const wk = Qk % PY,
            Tk = Math.floor(Qk / PY),
            ck = (Rk * PY + Tk) * jk + kk * PY + wk,
            yk = 0 === this.ids[Qk] ? VY.f : this.tops[Qk];
          this.heights[ck] !== yk && (rk ||= wk === PY - 1, Yk ||= Tk === PY - 1, this.heights[ck] = yk)
        }
        rk && this.repaintIfPainted(kk + 1, Rk), Yk && this.repaintIfPainted(kk, Rk + 1)
      }
      readEdgeHeights(kk, Rk, jk, rk, Yk) {
        const {
          origin: Qk,
          size: wk,
          XR: Tk,
          xR: ck
        } = this.map.area;
        this.api.readColumnTops(kk, Rk, jk, rk, Tk, ck, Yk, this.edgeIds, this.edgeTops);
        const yk = jk - kk;
        for (let Uk = 0; Uk < PY; Uk++) {
          const jk = (Rk - Qk + Math.floor(Uk / yk)) * wk + kk - Qk + Uk % yk;
          this.heights[jk] = 0 === this.edgeIds[Uk] ? VY.f : this.edgeTops[Uk]
        }
      }
      paint(kk, Rk, jk, rk) {
        const {
          origin: Yk,
          size: Qk,
          XR: wk,
          xR: Tk
        } = this.map.area, ck = Rk * this.columns + kk, yk = 1 === this.stale[ck];
        this.stale[ck] = 0;
        const Uk = Yk + kk * PY,
          Ak = Yk + Rk * PY,
          Ck = Qk - (kk + 1) * PY,
          {
            ids: Ek,
            tops: Gk,
            heights: Lk
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(yk && (this.context.clearRect(Ck, Rk * PY, PY, PY), this.baked && this.context.drawImage(this.baked, Ck, Rk * PY, PY, PY, Ck, Rk * PY, PY, PY), Ek.fill(0), this.storeHeights(kk, Rk)));
        this.painted[ck] = 1, this.api.readColumnTops(Uk, Ak, Uk + PY, Ak + PY, wk, Tk, rk, Ek, Gk), this.storeHeights(kk, Rk), this.plots.has(ck - 1) || this.readEdgeHeights(Uk - 1, Ak, Uk, Ak + PY, rk), this.plots.has(ck - this.columns) || this.readEdgeHeights(Uk, Ak - 1, Uk + PY, Ak, rk);
        const Dk = this.image.data;
        for (let bk = 0; bk < PY; bk++)
          for (let rk = 0; rk < PY; rk++) {
            const Yk = 4 * (bk * PY + PY - 1 - rk),
              wk = Ek[bk * PY + rk];
            if (0 === wk) {
              Dk[Yk + 3] = 0;
              continue
            }
            const Tk = kk * PY + rk,
              ck = Rk * PY + bk;
            jk.drawPixel(Dk, Yk, wk, Gk[bk * PY + rk], Lk[(ck - 1) * Qk + Tk], Lk[ck * Qk + Tk - 1])
          }
        this.context.putImageData(this.image, Ck, Rk * PY)
      }
    }
    const hY = 5 * Math.PI / 180,
      gY = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class eY {
      constructor(kk) {
        this.onTerrainHost = kk, this.terrainHost = null, this.uA = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...gY
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = kk => {
          this.terrainHost = kk, this.onTerrainHost()
        }, this.mountWorld = kk => {
          var Rk;
          this.uA = kk, this.written = {
            ...gY
          }, null === (Rk = this.worldResize) || void 0 === Rk || Rk.disconnect(), this.worldResize = null, kk && (this.worldResize = new ResizeObserver((kk => {
            let [Rk] = kk;
            this.worldPx = {
              width: Rk.contentRect.width,
              height: Rk.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(kk))
        }, this.mountArrow = kk => {
          var Rk;
          this.arrowTrack = kk, this.arrow = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".GreenvilleNavArrow")) && void 0 !== Rk ? Rk : null, this.written = {
            ...gY
          }
        }, this.mountGoal = kk => {
          this.goalTrack = kk, kk && (kk.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(kk) {
        this.goal = kk, this.goalTrack && (this.goalTrack.hidden = null === kk), this.written.left = NaN
      }
      write(kk, Rk, jk, rk, Yk, Qk, wk) {
        const {
          uA: Tk,
          arrowTrack: ck,
          arrow: yk,
          written: Uk
        } = this;
        if (!Tk || !ck || !yk) return;
        const Ak = Math.abs(Math.atan2(Math.sin(jk - Uk.heading), Math.cos(jk - Uk.heading))),
          Ck = Qk !== Uk.scale,
          {
            width: Ek,
            height: Gk
          } = this.worldPx,
          Lk = Ck || !(Math.hypot((rk - Uk.left) * Ek, (Yk - Uk.top) * Gk) < 1),
          Dk = Ck || !(Math.hypot(kk - Uk.u, Rk - Uk.v) * Math.min(Ek, Gk) * Qk < 1);
        Lk && (this.written.left = rk, this.written.top = Yk, Tk.style.transform = `translate(${100*rk}%, ${100*Yk}%) scale(${Qk})`, this.writeGoal(rk, Yk, Qk)), Dk && (this.written.u = kk, this.written.v = Rk, ck.style.transform = `translate(${100*kk}%, ${100*Rk}%)`), (Ck || Ak >= hY) && (yk.style.transform = `translate(-50%, -50%) scale(${1/Qk}) rotate(${180+180*jk/Math.PI}deg)`, this.written.heading = jk), Ck && (Tk.style.setProperty("--greenville-map-unzoom", String(1 / Qk)), Tk.style.setProperty("--greenville-map-fade", String(wk)), this.written.scale = Qk)
      }
      writeGoal(kk, Rk, jk) {
        const {
          goal: rk,
          goalTrack: Yk
        } = this;
        if (!rk || !Yk) return;
        const Qk = kk + rk[0] * jk - .5,
          wk = Rk + rk[1] * jk - .5,
          Tk = Math.min(1, .4 / Math.max(Math.abs(Qk), Math.abs(wk)));
        Yk.style.transform = `translate(${100*(.5+Qk*Tk)}%, ${100*(.5+wk*Tk)}%)`
      }
    }
    const WY = "greenvilleNavAddress",
      OY = "greenvilleNavPlots",
      MY = "greenvilleNavMarkers",
      kQ = {
        kind: "outside"
      };
    class RQ {
      constructor(kk, Rk, jk, rk) {
        this.map = kk, this.publishAddress = Rk, this.publishPlots = jk, this.publishMarkers = rk, this.address = kQ, this.addressKey = tY(kQ), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = iY.i, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new eY(this.placeTerrain), this.fullMap = new eY(this.placeTerrain);
        const {
          origin: Yk,
          size: Qk
        } = kk.area;
        this.logLocalScale = Math.log(Qk / 80), this.plots = {
          plots: (kk.city ? Hr() : []).map(((kk, Rk) => {
            let {
              chunk: jk,
              facing: rk
            } = kk;
            return {
              plotId: Rk + 1,
              chunkX: jk[0] - Yk / Ir.e.zA,
              chunkZ: jk[2] - Yk / Ir.e.zA,
              facing: rk,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(kk) {
        this.terrain = new mY(kk, this.map, this.plots.plots)
      }
      dispose() {
        this.terrain.dispose()
      }
      getAddress() {
        return this.address
      }
      isInSewers() {
        return this.inSewers
      }
      isMapShown() {
        return !this.map.city || "outside" !== this.address.kind
      }
      getPlots() {
        return this.plots
      }
      getMarkers() {
        return this.markers
      }
      getHomeGate() {
        return this.homeGate
      }
      setGoal(kk) {
        const {
          origin: Rk,
          size: jk
        } = this.map.area;
        this.minimap.setGoal(kk && [(Rk + jk - kk.x) / jk, (kk.z - Rk) / jk])
      }
      xA(kk) {
        const Rk = [...this.plots.plots];
        for (const [Qk, wk, Tk] of "plotsAll" === kk[0] ? kk[1] : [kk[1]]) {
          const kk = Rk[Qk - 1];
          var jk;
          if (kk.state === wk && kk.mine === Tk || (Rk[Qk - 1] = {
              ...kk,
              state: wk,
              mine: Tk
            }), kk.state !== wk) null === (jk = this.terrain) || void 0 === jk || jk.forget(kk.chunkX, kk.chunkZ)
        }
        this.plots = {
          plots: Rk,
          animate: "plotsOne" === kk[0]
        };
        const rk = Rk.find((kk => kk.mine)),
          Yk = this.map.area.origin / Ir.e.zA;
        this.homeGate = rk ? function(kk, Rk, jk) {
          const rk = kk[0] * lr,
            Yk = kk[2] * lr,
            Qk = lr / 2 + .5;
          return "north" === Rk ? [rk + Qk, Yk - jk] : [rk + lr - Qk, Yk + lr + jk]
        }([rk.chunkX + Yk, 0, rk.chunkZ + Yk], rk.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(kk) {
        this.markers = kk.map((kk => {
          const [Rk, jk] = [this.toMapUnits(kk[2]), this.toMapUnits(kk[3])];
          return "mapPlace" === kk[0] ? {
            kind: "place",
            place: kk[1],
            x: Rk,
            z: jk
          } : {
            kind: "npc",
            face: null === kk[1] ? "npc" : `npc_${kk[1]}`,
            x: Rk,
            z: jk
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(kk) {
        kk !== this.fullMapOpen && (this.fullMapOpen = kk, this.fullMapZoom = iY.i, this.placeTerrain())
      }
      setFullMapZoom(kk) {
        this.fullMapZoom = kk
      }
      frame(kk, Rk, jk) {
        if (!Rk) return;
        const rk = Math.floor(Rk[0]),
          Yk = Math.floor(Rk[1]),
          Qk = Math.floor(Rk[2]),
          {
            origin: wk,
            size: Tk
          } = this.map.area;
        if (rk !== this.block.x || Yk !== this.block.y || Qk !== this.block.z) {
          rk === this.block.x && Qk === this.block.z || (this.terrain.focusOn(rk, Qk), this.address = oY(rk, Qk, kk.cameraHeading, this.address)), this.block = {
            x: rk,
            y: Yk,
            z: Qk
          };
          const Rk = this.map.city && (ck = this.address, yk = Yk, Uk = this.inSewers, !(yk >= (Uk ? -1 : -3)) && ("street" === ck.kind || "junction" === ck.kind || "tile" === ck.kind && !JY.has(ck.district))),
            jk = tY(this.address);
          jk === this.addressKey && Rk === this.inSewers || (this.addressKey = jk, this.inSewers = Rk, this.publishAddress(this.address))
        }
        var ck, yk, Uk;
        const Ak = performance.now(),
          Ck = function(kk, Rk, jk, rk) {
            return !kk || rk || "tile" === Rk.kind && "quarry" === Rk.district ? 1 : jk || "plot" !== Rk.kind && "tile" !== Rk.kind ? 0 : 1
          }(this.map.city, this.address, jk, this.inSewers);
        if (this.zoom !== Ck) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const kk = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Ak - this.lastFrameMs) / 150);
          this.zoom += (Ck - this.zoom) * (Number.isNaN(kk) ? 1 : kk), Math.abs(Ck - this.zoom) < .002 && (this.zoom = Ck)
        }
        this.lastFrameMs = Ak;
        const Ek = (wk + Tk - Rk[0]) / Tk,
          Gk = (Rk[2] - wk) / Tk,
          Lk = kk.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: kk,
            x: Rk,
            y: jk
          } = this.fullMapZoom;
          this.fullMap.write(Ek, Gk, Lk, Rk, jk, kk, 0)
        } else if (this.isMapShown()) {
          const kk = Math.exp(this.zoom * this.logLocalScale),
            Rk = Ek + (.5 - Ek) * this.zoom - Ek * kk,
            jk = Gk + (.5 - Gk) * this.zoom - Gk * kk;
          this.minimap.write(Ek, Gk, Lk, Rk, jk, kk, this.zoom)
        }
      }
      toMapUnits(kk) {
        return (kk - this.map.area.origin) / Ir.e.zA
      }
    }
    const jQ = Kr / Ir.e.zA,
      rQ = `matrix(-1 0 0 1 ${jQ} 0)`,
      YQ = .08,
      QQ = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      wQ = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      TQ = {
        quarry: Zr.mining,
        industry: Zr.demolition,
        market: Zr.market,
        lumberMill: Zr.woodcutting,
        farm: Zr.farming,
        dealership: "Light Blue Car"
      },
      cQ = {
        drillBay: Zr.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Zr.demolition,
        farmField: Zr.farming,
        woods: Zr.woodcutting
      },
      yQ = pr.flatMap(((kk, Rk) => kk.map(((kk, jk) => ({
        tile: kk,
        x: 1 + 3 * jk,
        z: 1 + 3 * Rk
      }))))),
      UQ = yQ.flatMap((kk => {
        let {
          tile: Rk,
          x: jk,
          z: rk
        } = kk;
        return "residential" === Rk.kind ? [] : [{
          tile: Rk,
          x: jk,
          z: rk
        }]
      })),
      AQ = yQ.flatMap((kk => {
        let {
          tile: Rk,
          x: jk,
          z: rk
        } = kk;
        return "residential" === Rk.kind ? [{
          name: Rk.name,
          x: jk,
          z: rk
        }] : []
      })),
      CQ = [...pY.eastWest, ...pY.northSouth],
      EQ = {
        "--greenville-sewers-fog": 32 / (2 * Kr) * 100 + "%"
      },
      GQ = {
        "--greenville-map-tile": 2 / jQ * 100 + "cqw"
      };

    function LQ(kk, Rk) {
      return {
        left: (jQ - kk) / jQ * 100 + "%",
        top: Rk / jQ * 100 + "%"
      }
    }

    function DQ(kk) {
      let {
        axis: Rk,
        line: jk
      } = kk;
      const rk = .3,
        Yk = 3 * jk + rk,
        Qk = jQ - .6;
      return "eastWest" === Rk ? {
        x: rk,
        y: Yk,
        width: Qk,
        height: .4
      } : {
        x: Yk,
        y: rk,
        width: .4,
        height: Qk
      }
    }

    function bQ(kk) {
      let {
        controller: Rk,
        full: jk = !1
      } = kk;
      const rk = jk ? Rk.fullMap : Rk.minimap;
      (0, Bk.h)(OY, null), (0, Bk.h)(WY, null);
      const Yk = Rk.isInSewers(),
        {
          plots: Qk,
          animate: wk
        } = Rk.getPlots(),
        {
          city: Tk
        } = Rk.map;
      return (0, lk.jsxs)("div", {
        className: Gk()("GreenvilleNavMap", {
          Full: jk,
          Sewers: Yk
        }),
        style: jk ? GQ : void 0,
        children: [(0, lk.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: rk.mountWorld,
          children: (0, lk.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Tk && (0, lk.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${jQ} ${jQ}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, lk.jsxs)("g", {
                transform: rQ,
                children: [(0, lk.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: jQ,
                  height: jQ
                }), CQ.map((kk => (0, lk.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...DQ(kk)
                }, kk.name))), UQ.map((kk => {
                  let {
                    tile: Rk,
                    x: jk,
                    z: rk
                  } = kk;
                  return (0, lk.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Rk.district,
                    x: jk,
                    y: rk,
                    width: 2,
                    height: 2
                  }, Rk.district)
                })), Qk.map((kk => (0, lk.jsx)(dQ, {
                  plot: kk,
                  animate: wk
                }, kk.plotId)))]
              })
            }), (0, lk.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: rk.mountTerrain
            }), Tk && (0, lk.jsxs)(lk.Fragment, {
              children: [(0, lk.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${jQ} ${jQ}`,
                preserveAspectRatio: "none",
                children: (0, lk.jsx)("g", {
                  transform: rQ,
                  children: Qk.map((kk => (0, lk.jsx)("rect", {
                    className: Gk()("GreenvilleNavLot", {
                      Vacant: "vacant" === kk.state,
                      Loading: "loading" === kk.state,
                      Mine: kk.mine
                    }),
                    x: kk.chunkX + YQ,
                    y: kk.chunkZ + YQ,
                    width: .84,
                    height: .84
                  }, kk.plotId)))
                })
              }), Yk && (0, lk.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: vY,
                alt: "",
                draggable: !1
              }), UQ.map((kk => {
                let {
                  tile: Rk,
                  x: jk,
                  z: rk
                } = kk;
                const Yk = TQ[Rk.district];
                return Yk && (0, lk.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: LQ(jk + 1, rk + 1),
                  children: (0, lk.jsx)(Dk.c, {
                    itemName: Yk,
                    amount: 0
                  })
                }, Rk.district)
              })), jk && (0, lk.jsx)(BQ, {}), (0, lk.jsx)(IQ, {
                controller: Rk
              })]
            }), (0, lk.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: rk.mountArrow,
              children: [Yk && (0, lk.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: EQ
              }), (0, lk.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, lk.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, lk.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Qk.map((kk => kk.mine && (0, lk.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: LQ(kk.chunkX + .5, kk.chunkZ + ("north" === kk.facing ? 0 : 1)),
              children: (0, lk.jsx)(SR.e, {
                name: "house"
              })
            }, kk.plotId)))]
          })
        }), !jk && (0, lk.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Rk.minimap.mountGoal,
          children: (0, lk.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, lk.jsx)(SR.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function BQ() {
      return (0, lk.jsxs)(lk.Fragment, {
        children: [UQ.map((kk => {
          let {
            tile: Rk,
            x: jk,
            z: rk
          } = kk;
          return (0, lk.jsx)("span", {
            className: Gk()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Rk.district in TQ
            }),
            style: LQ(jk + 1, rk + 1),
            children: zr[Rk.district]
          }, Rk.district)
        })), AQ.map((kk => {
          let {
            name: Rk,
            x: jk,
            z: rk
          } = kk;
          return (0, lk.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: LQ(jk + 1, rk + 1),
            children: Rk
          }, Rk)
        }))]
      })
    }

    function IQ(kk) {
      let {
        controller: Rk
      } = kk;
      return (0, Bk.h)(MY, null), (0, lk.jsx)(lk.Fragment, {
        children: Rk.getMarkers().map(((kk, Rk) => (0, lk.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: LQ(kk.x, kk.z),
          children: ["npc" === kk.kind && (0, lk.jsx)(fY.e, {
            icon: kk.face
          }), "place" === kk.kind && (0, lk.jsx)(Dk.c, {
            itemName: cQ[kk.place],
            amount: 0
          })]
        }, Rk)))
      })
    }
    const dQ = (0, Yk.memo)((function(kk) {
      let {
        plot: Rk,
        animate: jk
      } = kk;
      const rk = (0, Yk.useRef)(null),
        Qk = (0, Yk.useRef)(Rk.state),
        wk = (0, Yk.useRef)(null);
      return (0, Yk.useLayoutEffect)((() => {
        var kk;
        const Yk = Qk.current;
        Qk.current = Rk.state, Yk !== Rk.state && (null === (kk = wk.current) || void 0 === kk || kk.cancel(), jk && !(0, Uk.b)() && ("built" === Rk.state ? wk.current = rk.current.animate(QQ, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Rk.state && (wk.current = rk.current.animate(wQ, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Rk.state]), (0, Yk.useEffect)((() => () => {
        var kk;
        null === (kk = wk.current) || void 0 === kk || kk.cancel()
      }), []), (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Rk.chunkX + YQ,
          y: Rk.chunkZ + YQ,
          width: .84,
          height: .84
        }), (0, lk.jsx)("rect", {
          ref: rk,
          className: Gk()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Rk.state,
            Built: "built" === Rk.state,
            Mine: Rk.mine
          }),
          x: Rk.chunkX + YQ,
          y: Rk.chunkZ + YQ,
          width: .84,
          height: .84
        })]
      })
    }));

    function lQ(kk) {
      let {
        controller: Rk,
        nav: jk
      } = kk;
      const rk = (0, Bk.h)(dY, Rk.getView()),
        {
          t: Qk
        } = (0, tk.D)(),
        wk = (0, Yk.useRef)(null);
      return (0, lk.jsx)(HR, {
        open: rk.open,
        onDismiss: Rk.dismiss,
        title: Qk("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, lk.jsxs)("div", {
          ref: wk,
          className: "GreenvilleMapFrame",
          children: [(0, lk.jsx)(bQ, {
            controller: jk,
            full: !0
          }), (0, lk.jsx)(SQ, {
            frame: wk,
            nav: jk
          })]
        })
      })
    }

    function SQ(kk) {
      let {
        frame: Rk,
        nav: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)(), Qk = (0, nY.b)(Rk, !0, "", 1);
      return (0, Yk.useEffect)((() => {
        jk.setFullMapZoom(Qk.view)
      }), [jk, Qk.view]), (0, lk.jsx)(qY.d, {
        zoom: Qk,
        zoomInLabel: rk("greenvilleGame:mapZoomIn"),
        zoomOutLabel: rk("greenvilleGame:mapZoomOut")
      })
    }
    var qQ = jk(1992);

    function nQ(kk) {
      let {
        controller: Rk,
        onOpen: jk
      } = kk;
      const [rk, Qk] = (0, Yk.useState)((() => Rk.isMapShown()));
      (0, Bk.e)(WY, (() => {
        Qk(Rk.isMapShown())
      }));
      const wk = (0, bk.e)(),
        {
          isTouchScreen: Tk
        } = (0, Hk.p)(["isTouchScreen"]),
        {
          t: ck
        } = (0, tk.D)(),
        [yk, Uk] = (0, Yk.useState)(null);
      return function(kk) {
        (0, Yk.useLayoutEffect)((() => {
          if (!kk) return;
          const Rk = kk.closest(".GreenvilleHudColumnStack"),
            jk = new ResizeObserver((() => {
              kk.offsetWidth > 0 && Rk.style.setProperty("--greenville-map-width", `${kk.offsetWidth}px`)
            }));
          return jk.observe(kk), () => {
            jk.disconnect()
          }
        }), [kk])
      }(yk), (0, lk.jsx)("div", {
        className: Gk()("GreenvilleNavRoom", {
          Hidden: wk || !rk
        }),
        children: (0, lk.jsxs)(rR.b, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: Uk,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": ck("greenvilleGame:map"),
          ...(0, qQ.h)(jk, "pointerup"),
          onMouseDown: kk => {
            kk.preventDefault()
          },
          children: [(0, lk.jsx)(bQ, {
            controller: Rk
          }), (0, lk.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Tk && (0, lk.jsx)(SR.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Tk && (0, lk.jsx)(Zk.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const KQ = jk.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      aQ = jk.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      pQ = {
        area: xY,
        imageUrl: KQ,
        city: !0
      },
      zQ = {
        area: NY,
        imageUrl: aQ,
        city: !1
      };

    function FQ(kk) {
      return kk >= 75 ? "face-smile" : kk >= 50 ? "face-diagonal-mouth" : kk >= 25 ? "face-worried" : "face-dizzy"
    }

    function HQ(kk) {
      const Rk = Math.round(kk);
      return `${Rk>0?"+":""}${Rk}%`
    }

    function ZQ(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(Ar, null);
      const jk = Rk.getMood();
      return jk ? (0, lk.jsx)(Lk.f, {
        placement: "statBars",
        children: (0, lk.jsx)(oQ, {
          mood: jk
        })
      }) : null
    }

    function oQ(kk) {
      let {
        mood: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)(), rk = function(kk) {
        const [, Rk] = (0, Yk.useState)(0);
        return (0, Yk.useEffect)((() => {
          const jk = kk - performance.now();
          if (jk <= 0) return;
          const rk = window.setTimeout((() => {
            Rk((kk => kk + 1))
          }), jk);
          return () => {
            window.clearTimeout(rk)
          }
        }), [kk]), kk > performance.now()
      }(Rk.restedEndsAt), {
        energy: Qk,
        breakEvenEnergy: wk,
        luckPercent: Tk
      } = Rk, ck = null !== Tk && void 0 !== Tk ? Tk : Rk.earningsPercent;
      return (0, lk.jsxs)("div", {
        className: Gk()("GreenvilleMoodChip", {
          Exhausted: Qk < 25,
          Rested: rk,
          Tired: !rk && Qk < wk && Qk >= 25,
          Drained: !rk && Qk < 25
        }),
        role: "img",
        "aria-label": jk("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Qk)
        }),
        children: [(0, lk.jsx)(SR.e, {
          name: FQ(Qk),
          className: "GreenvilleMoodChipFace"
        }), rk && (0, lk.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: jk("greenvilleGame:moodRestedGlyph")
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${wk}%`
          },
          children: [(0, lk.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, lk.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Qk))/100})`
              }
            })
          }), (0, lk.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Tk && (0, lk.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, lk.jsx)(Dk.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, lk.jsxs)("span", {
          className: Gk()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(ck) > 0,
            Negative: Math.round(ck) < 0
          }),
          children: [null !== Tk && (0, lk.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: jk("greenvilleGame:luck")
          }), HQ(ck)]
        }), Rk.adBoosted && (0, lk.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, lk.jsx)(SR.e, {
            name: "bolt"
          })
        })]
      })
    }

    function tQ(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(Ur, null);
      const jk = Rk.getPlace();
      return "hudHome" !== (null === jk || void 0 === jk ? void 0 : jk.kind) || null === jk.runStartedAt ? null : (0, lk.jsx)(Lk.f, {
        placement: "topCentre",
        children: (0, lk.jsx)(XQ, {
          startedAt: jk.runStartedAt
        })
      })
    }

    function XQ(kk) {
      let {
        startedAt: Rk
      } = kk;
      const jk = Math.max(0, Math.floor(-(0, Mr.f)(Rk)));
      return (0, lk.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, lk.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(jk / 60), ":", String(jk % 60).padStart(2, "0")]
        })
      })
    }
    const xQ = "greenvilleSmugglerView",
      JQ = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class NQ extends BR {
      constructor(kk, Rk, jk, rk) {
        super(JQ, kk, Rk), this.onBought = rk, this.purchases = void 0, this.day = 0, this.select = kk => {
          this.set({
            ...this.getView(),
            selected: kk
          })
        }, this.buy = kk => {
          const Rk = this.getView();
          Rk.open && this.purchases.isEmpty() && !Rk.soldOutSlots.includes(kk) && this.purchases.push([this.day, kk])
        }, this.purchases = new DR(((kk, Rk) => {
          let [rk, Yk] = kk;
          jk(rk, Yk, Rk)
        }), (() => {}))
      }
      xA(kk) {
        if ("close" === kk[0]) return void this.close();
        const [Rk, jk, rk, Yk, Qk, wk] = kk;
        null !== wk && this.purchases.takeAnswer(wk[0]);
        const Tk = this.getView();
        if ("update" === Rk && !Tk.open) return;
        this.day = jk;
        const ck = rk.findIndex(((kk, Rk) => !Qk.includes(Rk)));
        let yk = "update" === Rk ? Tk : JQ;
        if (null !== wk) {
          const [, kk, Rk] = wk;
          yk = {
            statusKey: null === kk ? Rk : "greenvilleGame:smugglerBought",
            boughtSlot: kk
          }
        }
        const Uk = {
          open: !0,
          deals: rk,
          soldOutSlots: Qk,
          selected: Tk.open ? Tk.selected : Math.max(0, ck),
          rotatesAtMs: Date.now() + Yk,
          statusKey: yk.statusKey,
          boughtSlot: yk.boughtSlot
        };
        "open" === Rk ? this.show(Uk) : this.set(Uk), null !== wk && null !== wk[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var vQ = jk(66649);
    const fQ = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function iQ(kk) {
      let {
        deal: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)(), [rk, Yk] = Rk;
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(zR, {
          item: rk
        }), Yk > 1 && ` ${jk("greenvilleGame:smugglerAmount",{amount:Yk})}`]
      })
    }

    function VQ(kk, Rk) {
      return kk.boughtSlot === Rk ? "bought" : kk.soldOutSlots.includes(Rk) ? "soldOut" : "forSale"
    }

    function sQ(kk) {
      let [, , Rk, jk] = kk;
      return Rk < jk
    }

    function uQ(kk) {
      let {
        state: Rk,
        deal: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return (0, lk.jsxs)(lk.Fragment, {
        children: ["bought" === Rk && (0, lk.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: rk("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Rk && (0, lk.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: rk("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Rk && sQ(jk) && (0, lk.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, lk.jsx)(SR.e, {
            name: "cloud-fog"
          }), rk("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const PQ = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function mQ(kk) {
      let {
        view: Rk,
        gold: jk,
        controller: rk
      } = kk;
      const {
        t: Yk
      } = (0, tk.D)(), Qk = Rk.selected, wk = Rk.deals[Qk], [Tk, , ck, yk] = wk, Uk = VQ(Rk, Qk), Ak = ck > jk;
      return (0, lk.jsxs)(XR, {
        icon: (0, lk.jsx)(FR, {
          item: Tk
        }),
        name: (0, lk.jsx)(iQ, {
          deal: wk
        }),
        badges: (0, lk.jsx)(uQ, {
          state: Uk,
          deal: wk
        }),
        children: [(0, lk.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, lk.jsxs)("div", {
            children: [(0, lk.jsx)("dt", {
              children: Yk("greenvilleGame:smugglerPrice")
            }), (0, lk.jsx)("dd", {
              children: (0, lk.jsx)(rj, {
                amount: ck,
                fullAmount: "forSale" === Uk ? yk : ck,
                held: "forSale" === Uk ? jk : void 0
              })
            })]
          })
        }), (0, lk.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Uk && Ak && (0, lk.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Yk("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, lk.jsx)(qR.j, {
            disabled: "forSale" !== Uk || Ak,
            onClick: () => {
              rk.buy(Qk)
            },
            children: Yk(PQ[Uk])
          })]
        })]
      })
    }

    function hQ(kk) {
      var Rk;
      let {
        controller: jk
      } = kk;
      const rk = (0, Bk.h)(xQ, jk.getView()),
        Yk = TR(),
        {
          t: Qk
        } = (0, tk.D)(),
        wk = (0, vQ.e)(fQ, rk.rotatesAtMs, rk.open);
      return 0 === rk.deals.length ? null : (0, lk.jsxs)(HR, {
        open: rk.open,
        onDismiss: jk.dismiss,
        title: Qk("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, lk.jsx)(Qj, {
          children: (0, lk.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: wk
          })
        }),
        status: {
          speaker: Qk("greenvilleGame:smugglerName"),
          line: Qk(null !== (Rk = rk.statusKey) && void 0 !== Rk ? Rk : "greenvilleGame:smugglerIntro")
        },
        children: [(0, lk.jsx)(oR, {
          roomy: !0,
          children: rk.deals.map(((kk, Rk) => {
            const [Qk, , wk] = kk, Tk = VQ(rk, Rk);
            return (0, lk.jsxs)(tR, {
              icon: (0, lk.jsx)(FR, {
                item: Qk
              }),
              name: (0, lk.jsx)(iQ, {
                deal: kk
              }),
              selected: Rk === rk.selected,
              locked: "soldOut" === Tk,
              className: Gk()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Tk
              }),
              onSelect: () => {
                jk.select(Rk)
              },
              children: [(0, lk.jsx)(uQ, {
                state: Tk,
                deal: kk
              }), (0, lk.jsx)(rj, {
                amount: wk,
                held: "forSale" === Tk ? Yk : void 0,
                inTile: !0
              })]
            }, Rk)
          }))
        }), (0, lk.jsx)(mQ, {
          view: rk,
          gold: Yk,
          controller: jk
        })]
      })
    }
    var gQ = jk(42278);
    const eQ = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      WQ = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function OQ(kk) {
      return kk ? `${kk.number}|${kk.street.name}` : ""
    }

    function MQ(kk) {
      let {
        address: Rk,
        large: jk,
        rootRef: rk
      } = kk;
      const Qk = function(kk) {
          switch (kk.kind) {
            case "junction":
              return [{
                street: kk.along,
                number: null
              }, {
                street: kk.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: kk.street,
                number: kk.number
              }, null];
            case "street":
              return [{
                street: kk.street,
                number: kk.block
              }, null]
          }
        }(Rk),
        wk = jk && "plot" === Rk.kind ? Rk.neighbourhood : null,
        Tk = (0, Yk.useRef)(null),
        ck = (0, Yk.useRef)(null),
        yk = (0, Yk.useRef)(Qk),
        Ak = (0, Yk.useRef)({
          large: jk,
          top: 0,
          height: 0
        }),
        Ck = (0, Yk.useRef)([]),
        Ek = (0, Yk.useRef)(null);
      (0, Yk.useLayoutEffect)((() => {
        const kk = yk.current;
        if (yk.current = Qk, (0, Uk.b)()) return;
        const Rk = [];
        if (OQ(kk[0]) !== OQ(Qk[0]) && Rk.push(Tk.current.animate(eQ, {
            duration: 180,
            easing: "ease-out"
          })), Qk[1] && !kk[1] && Rk.push(ck.current.animate(WQ, {
            duration: 220,
            easing: "ease-out"
          })), Rk.length > 0) {
          for (const kk of Ck.current) kk.cancel();
          Ck.current = Rk
        }
      }), [OQ(Qk[0]), OQ(Qk[1])]), (0, Yk.useLayoutEffect)((() => {
        var kk;
        const Rk = rk.current,
          Yk = Ak.current;
        Ak.current = {
          large: jk,
          top: Rk.offsetTop,
          height: Rk.offsetHeight
        }, Yk.large === jk || 0 === Yk.height || 0 === Rk.offsetHeight || (0, Uk.b)() || (null === (kk = Ek.current) || void 0 === kk || kk.cancel(), Ek.current = Rk.animate([{
          transform: `translateY(${Yk.top-Rk.offsetTop}px) scale(${Yk.height/Rk.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [jk, wk, OQ(Qk[0]), OQ(Qk[1])]), (0, Yk.useEffect)((() => {
        const kk = rk.current,
          Rk = new ResizeObserver((() => {
            Ak.current = {
              ...Ak.current,
              top: kk.offsetTop,
              height: kk.offsetHeight
            }
          }));
        return Rk.observe(kk.parentElement), () => {
          var kk;
          Rk.disconnect();
          for (const Rk of Ck.current) Rk.cancel();
          null === (kk = Ek.current) || void 0 === kk || kk.cancel()
        }
      }), [rk]);
      const [Lk, Dk] = Qk;
      return (0, lk.jsxs)("div", {
        ref: rk,
        className: Gk()("GreenvilleNavSign", {
          Large: jk
        }),
        children: [(0, lk.jsxs)(rR.b, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== wk && (0, lk.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: wk
          }), (0, lk.jsx)(kw, {
            blade: Lk,
            textRef: Tk
          })]
        }), Dk && (0, lk.jsx)(rR.b, {
          level: 3,
          ref: ck,
          className: "GreenvilleNavBlade",
          children: (0, lk.jsx)(kw, {
            blade: Dk
          })
        })]
      })
    }

    function kw(kk) {
      let {
        blade: Rk,
        textRef: jk
      } = kk;
      return (0, lk.jsxs)("span", {
        ref: jk,
        className: "GreenvilleNavBladeText",
        children: [null !== Rk.number && (0, lk.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Rk.number
        }), (0, lk.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Rk.street.shortName, " ", (0, lk.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Rk.street.suffix
          })]
        })]
      })
    }
    const Rw = "4rem",
      jw = `translateY(${Rw}) scale(1.4)`,
      rw = [{
        transform: jw,
        opacity: 0
      }, {
        transform: jw,
        opacity: 1,
        offset: .12
      }, {
        transform: jw,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Yw = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Qw(kk) {
      var Rk;
      let {
        controller: jk,
        nav: rk
      } = kk;
      (0, Bk.h)(Ur, null), (0, Bk.h)(WY, null);
      const {
        t: Qk
      } = (0, tk.D)(), wk = (0, bk.e)(), Tk = (0, Yk.useRef)(null), ck = (0, Yk.useRef)(null), yk = (0, Yk.useRef)(null), Ak = (0, Yk.useRef)(null), Ck = (0, Yk.useRef)(null), Ek = (0, Yk.useRef)(null), Gk = (0, jj.i)("hiddenPlayerNames"), [Dk, Ik] = (0, Yk.useState)(null), {
        top: dk,
        bottom: Sk,
        belowToasts: qk
      } = (0, gQ.y)(Dk, Dk, !1, !0), nk = jk.getPlace(), Kk = rk.getAddress(), ak = rk.isInSewers(), pk = nk && function(kk, Rk, jk, rk, Yk) {
        if (rk) return {
          key: "sewers",
          name: kk("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Rk.kind) {
          case "hudTown":
            return "city" !== Rk.place ? {
              key: Rk.place,
              name: kk(`greenvilleGame:${Rk.place}`),
              eyebrow: null
            } : "tile" === jk.kind ? {
              key: `place|${zr[jk.district]}`,
              name: zr[jk.district],
              eyebrow: null
            } : "outside" === jk.kind ? {
              key: "city|outside",
              name: kk("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const jk = tr(kk, Rk.place);
            return {
              key: `place|${jk}`,
              name: jk,
              eyebrow: null
            }
          }
          case "hudHome": {
            const jk = Rk.isOwner ? kk("greenvilleGame:placeYourHouse") : kk("greenvilleGame:homePlayersHouse", {
                player: (0, Br.e)(Rk.ownerName, Yk)
              }),
              rk = `home|${Rk.ownerName}|${Rk.houseName}`;
            return null === Rk.houseName ? {
              key: rk,
              name: jk,
              eyebrow: null
            } : {
              key: rk,
              name: Rk.houseName,
              eyebrow: jk
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: kk("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Qk, nk, Kk, ak, Gk), zk = pk ? pk.key : null;
      (0, Yk.useLayoutEffect)((() => {
        var kk, Rk, jk, rk;
        if (null === zk) return null === (jk = Ak.current) || void 0 === jk || jk.cancel(), void(null === (rk = Ck.current) || void 0 === rk || rk.cancel());
        if (Tk.current === zk) return;
        if (Tk.current = zk, wk) return;
        const Yk = (0, Uk.b)();
        null === (kk = Ak.current) || void 0 === kk || kk.cancel(), Ak.current = ck.current.animate(Yk ? Yw : rw, {
          duration: Yk ? 400 : 2200
        }), null === (Rk = Ck.current) || void 0 === Rk || Rk.cancel(), !Yk && yk.current && (Ck.current = yk.current.animate(function(kk) {
          const Rk = `0 calc(${Rw} + ${(1.4-1)*kk}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Rk,
            offset: .12
          }, {
            translate: Rk,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(ck.current.offsetHeight), {
          duration: 2200
        }))
      }), [zk]), (0, Yk.useLayoutEffect)((() => () => {
        var kk, Rk;
        null === (kk = Ak.current) || void 0 === kk || kk.cancel(), null === (Rk = Ck.current) || void 0 === Rk || Rk.cancel(), Lk.o.set(null)
      }), []);
      const Fk = Dk && Sk;
      if ((0, Yk.useLayoutEffect)((() => {
          Lk.o.set(Fk)
        }), [Fk]), !nk) return null;
      let Hk = "outside" === Kk.kind || ak ? null : Kk;
      return !pk || "plot" !== Kk.kind && "tile" !== Kk.kind ? pk && Hk && (null === (Rk = Ek.current) || void 0 === Rk ? void 0 : Rk.key) === pk.key && (Hk = Ek.current.address) : Ek.current = {
        key: pk.key,
        address: Kk
      }, (0, lk.jsxs)("div", {
        ref: Ik,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === dk ? void 0 : `${dk}px`,
          "--greenville-toasts-clearance": null === qk ? void 0 : `${qk}px`
        },
        children: [pk && (0, lk.jsx)(ww, {
          title: pk,
          tagRef: ck,
          job: ak || "hudJob" !== nk.kind ? null : nk,
          home: ak || "hudHome" !== nk.kind ? null : nk,
          sewers: ak
        }), Hk && (0, lk.jsx)(MQ, {
          address: Hk,
          large: !pk,
          rootRef: yk
        })]
      })
    }

    function ww(kk) {
      let {
        title: Rk,
        tagRef: jk,
        job: rk,
        home: Yk,
        sewers: Qk
      } = kk;
      return (0, lk.jsxs)(rR.b, {
        level: 3,
        surface: "hud",
        ref: jk,
        className: Gk()("GreenvillePlaceTag", {
          Sewers: Qk
        }),
        role: "status",
        children: [null !== Rk.eyebrow && (0, lk.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Rk.eyebrow
        }), (0, lk.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Rk.name
        }), rk && (0, lk.jsx)(Tw, {
          job: rk
        }), Yk && (0, lk.jsx)(Uw, {
          home: Yk
        })]
      })
    }

    function Tw(kk) {
      let {
        job: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)(), {
        level: rk,
        expInto: Yk,
        expNeeded: Qk
      } = Rk, wk = 0 === Qk;
      return (0, lk.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, lk.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, lk.jsx)(Dk.c, {
            itemName: Zr[Rk.job],
            amount: 0
          })
        }), (0, lk.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: jk("greenvilleGame:levelShort", {
            level: rk
          })
        }), (0, lk.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": wk ? 100 : Math.round(Yk / Qk * 100),
          children: (0, lk.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${wk?1:Math.min(1,Yk/Qk)})`
            }
          })
        }), !wk && (0, lk.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, RR.g)(Yk), "/", (0, RR.g)(Qk)]
        }), wk && (0, lk.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: jk("greenvilleGame:levelMax")
        }), null !== Rk.status && (0, lk.jsx)(yw, {
          status: Rk.status
        })]
      })
    }

    function yw(kk) {
      let {
        status: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)();
      switch (Rk.kind) {
        case "hudTier":
          return (0, lk.jsxs)("span", {
            className: Gk()("GreenvillePlaceChip", {
              Locked: Rk.locked
            }),
            children: [Rk.locked && (0, lk.jsx)(SR.e, {
              name: "lock"
            }), jk(`greenvilleGame:${Rk.tierKey}`)]
          });
        case "hudBay":
          return (0, lk.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [jk("greenvilleGame:demolitionBayObject", {
              material: jk(`greenvilleGame:${Rk.materialKey}`),
              object: jk(`greenvilleGame:${Rk.objectKey}`)
            }), (0, lk.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, lk.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Rk.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, lk.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: jk("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, lk.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: jk("greenvilleGame:farmGoldenChance", {
              percent: Rk.goldenPercent
            })
          })
      }
    }

    function Uw(kk) {
      let {
        home: Rk
      } = kk;
      const {
        t: jk
      } = (0, tk.D)();
      return Rk.pvp || Rk.parkour || !Rk.visitorsAllowed ? (0, lk.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Rk.pvp && (0, lk.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: jk("greenvilleGame:houseChipPvp")
        }), Rk.parkour && (0, lk.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: jk("greenvilleGame:houseChipParkour")
        }), !Rk.visitorsAllowed && (0, lk.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, lk.jsx)(SR.e, {
            name: "lock"
          }), jk("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Aw = "greenvilleTutorialView",
      Cw = "target",
      Ew = "home",
      Gw = GR.d + 1e4,
      Lw = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Dw(kk) {
      return null === kk ? "" : "jobs" === kk.kind ? kk.kind : `${kk.owner}|${kk.lineKey}|${kk.action}`
    }
    class bw {
      constructor(kk, Rk, jk, rk, Yk) {
        this.markers = kk, this.EA = Rk, this.send = jk, this.celebrate = rk, this.nav = Yk, this.view = Lw, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = kk => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: kk
          })
        }, this.skip = kk => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: kk
          })
        }, this.lE = kk => {
          const Rk = this.view.picker;
          null === Rk || Rk.movingIn || kk === this.getLatestHouse() || (this.tries.push(kk), this.set({
            ...this.view,
            picker: {
              ...Rk,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const kk = this.view.picker;
          null === kk || kk.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Gw), this.set({
            ...this.view,
            picker: {
              ...kk,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const kk = this.view.picker;
          null !== kk && this.set({
            ...this.view,
            picker: {
              ...kk,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const kk = this.view.picker;
          null !== kk && void 0 !== kk && kk.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...kk,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new DR(((kk, Rk) => {
          jk({
            tutorialAction: "try",
            tutorialHouse: kk,
            greenvilleHouseTryRequestId: Rk
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      xA(kk) {
        switch (kk[0]) {
          case "tutCard": {
            const [, Rk, jk, rk, Yk, Qk, wk, Tk, ck] = kk;
            this.setCard({
              kind: "step",
              owner: Rk,
              lineKey: jk,
              byDevice: rk,
              count: Yk,
              goal: Qk,
              action: wk,
              target: Tk && {
                x: Tk[0],
                y: Tk[1],
                z: Tk[2],
                labelKey: Tk[3]
              },
              skippable: ck
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: kk[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Rk;
            const [, jk, rk, Yk] = kk, Qk = this.view.picker;
            null !== Yk && this.tries.takeAnswer(Yk), this.confirmedHouse = rk, this.set({
              ...this.view,
              picker: {
                houses: jk.map((kk => {
                  let [Rk, jk, rk] = kk;
                  return {
                    schemName: Rk,
                    icon: jk,
                    titleKey: rk
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Rk = null === Qk || void 0 === Qk ? void 0 : Qk.movingIn) && void 0 !== Rk && Rk
              }
            });
            break
          }
          case "tutPickerClosed":
            this.dropPickerPresses(), this.set({
              ...this.view,
              picker: null
            });
            break;
          case "tutCelebrate":
            this.celebrate(kk[1], kk[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: kk[1]
            })
        }
      }
      getTarget() {
        const kk = this.view.card;
        return "step" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const kk = this.nav.getHomeGate(),
          Rk = this.getTarget();
        return null === kk || Rk && Math.hypot(Rk.x - kk[0], Rk.z - kk[1]) < 12 ? null : kk
      }
      frame(kk, Rk) {
        if (this.markers.setRender(kk), !this.markers.hasMarkers()) return;
        const jk = this.getTarget();
        jk && this.markers.update(Cw, jk.x, jk.y + 1, jk.z, Rk);
        const rk = Rk && this.getShownHome();
        rk && this.markers.update(Ew, rk[0], 2, rk[1], Rk)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(kk) {
        Dw(kk) !== Dw(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: kk
        });
        const Rk = this.getTarget();
        this.nav.setGoal(Rk && {
          x: Rk.x,
          z: Rk.z
        })
      }
      set(kk) {
        this.view = kk, this.EA(kk)
      }
      press(kk) {
        const Rk = JSON.stringify(kk);
        this.pressed.has(Rk) || (this.pressed.set(Rk, setTimeout((() => {
          this.pressed.delete(Rk)
        }), 3e3)), this.send(kk))
      }
      forgetPresses() {
        for (const kk of this.pressed.values()) clearTimeout(kk);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var kk;
        return null !== (kk = this.tries.getPending().at(-1)) && void 0 !== kk ? kk : this.confirmedHouse
      }
    }
    const Bw = "GreenvilleHousePickerTitle";

    function Iw() {}

    function dw(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(Aw, null);
      const jk = Rk.getView().picker;
      return (0, lk.jsx)(pR.e, {
        show: null !== jk,
        forcePointerUnlock: null !== jk,
        close: Iw,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== jk && (0, lk.jsx)(lw, {
          picker: jk,
          controller: Rk
        })
      })
    }

    function lw(kk) {
      let {
        picker: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, tk.D)();
      return (0, lk.jsxs)(rR.b, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Bw,
        children: [(0, lk.jsx)("h2", {
          id: Bw,
          className: "GreenvilleHousePickerTitle",
          children: rk("greenvilleGame:tutPickerTitle")
        }), (0, lk.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Rk.houses.map((kk => {
            let {
              schemName: Yk,
              icon: Qk,
              titleKey: wk
            } = kk;
            const Tk = Yk === Rk.selected;
            return (0, lk.jsxs)("button", {
              type: "button",
              className: Gk()("GreenvilleHousePickerHouse", {
                Selected: Tk
              }),
              "aria-pressed": Tk,
              disabled: Rk.movingIn,
              "data-pad-default-focus": Tk || void 0,
              onClick: () => {
                jk.lE(Yk)
              },
              children: [(0, lk.jsx)("img", {
                src: `/textures/games/greenville/${Qk}`,
                alt: "",
                draggable: !1
              }), (0, lk.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: rk(`greenvilleGame:${wk}`)
              })]
            }, Yk)
          }))
        }), (0, lk.jsx)(qR.j, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Rk.movingIn,
          onClick: jk.moveIn,
          children: rk("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Sw = jk(66336),
      qw = jk(2194),
      nw = jk(3062),
      Kw = jk(6636);

    function aw(kk, Rk, jk, rk, Qk) {
      const wk = Qk ? null : rk,
        {
          isTouchScreen: Tk
        } = (0, Hk.p)(["isTouchScreen"]),
        ck = (0, bk.e)(),
        yk = (0, Yk.useRef)(1 / 0),
        Uk = Rk => () => performance.now() >= yk.current && !(0, qw.w)() && null === kk.getView().picker && (Rk(), !0),
        Ak = !Tk && !ck && (null !== jk || null !== wk),
        Ck = (0, Kw.f)("hudCard", Ak ? {
          yes: jk && Uk(jk),
          no: wk && Uk(wk)
        } : null);
      return (0, Yk.useLayoutEffect)((() => {
        yk.current = Ck ? performance.now() + nw.w : 1 / 0
      }), [Ck, Rk]), Ck
    }

    function pw(kk) {
      let {
        keyCode: Rk
      } = kk;
      return (0, lk.jsx)(Zk.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Rk,
        padHidesKey: !0
      })
    }
    const zw = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      Fw = new br.e;

    function Hw() {
      const [kk, Rk] = (0, Yk.useState)(null);
      return (0, Yk.useLayoutEffect)((() => kk ? Fw.claim(kk) : void 0), [kk]), (0, lk.jsx)("div", {
        ref: Rk,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Zw(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(Aw, null);
      const jk = (0, Dr.o)(Lr.q),
        rk = (0, Lk.p)("topCentre"),
        Qk = (0, br.g)(Fw),
        wk = jk ? Qk : rk,
        [Tk] = (0, Yk.useState)((() => {
          const kk = document.createElement("div");
          return kk.style.display = "contents", kk
        }));
      (0, Yk.useLayoutEffect)((() => {
        if (wk) return wk.append(Tk), () => {
          Tk.remove()
        }
      }), [wk, Tk]);
      const ck = Rk.getView().card;
      return wk && (0, Fk.createPortal)((0, lk.jsxs)(lk.Fragment, {
        children: ["step" === (null === ck || void 0 === ck ? void 0 : ck.kind) && (0, lk.jsx)(ow, {
          card: ck,
          controller: Rk,
          wide: !jk
        }), "jobs" === (null === ck || void 0 === ck ? void 0 : ck.kind) && (0, lk.jsx)(tw, {
          card: ck,
          controller: Rk,
          wide: !jk
        })]
      }), Tk)
    }

    function ow(kk) {
      let {
        card: Rk,
        controller: jk,
        wide: rk
      } = kk;
      const {
        t: Yk
      } = (0, tk.D)(), {
        isTouchScreen: Qk
      } = (0, Hk.p)(["isTouchScreen"]), wk = Yk(`greenvilleGame:${Rk.lineKey}${Rk.byDevice&&Qk?"Touch":""}`, {
        count: (0, RR.g)(Rk.count),
        goal: (0, RR.g)(Rk.goal),
        target: Rk.target && Yk(Rk.target.labelKey)
      }), Tk = Rk.goal > 0, ck = Rk.skippable ? () => {
        jk.skip(Rk.owner)
      } : null, yk = xw(), Uk = aw(jk, Dw(Rk), "go" === Rk.action ? jk.go : null, ck, yk.compact), Ak = "go" === Rk.action && (0, lk.jsxs)(qR.j, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: jk.go,
        children: [Yk("greenvilleGame:tutGo"), Uk && (0, lk.jsx)(pw, {
          keyCode: "KeyY"
        })]
      });
      return (0, lk.jsx)(Jw, {
        wide: rk,
        fold: yk,
        heading: (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: wk
          }), Tk && (0, lk.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, RR.g)(Math.min(Rk.count, Rk.goal)), "/", (0, RR.g)(Rk.goal)]
          })]
        }),
        compactAction: Ak,
        body: Tk && (0, lk.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, lk.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Rk.count/Rk.goal)}%`
            }
          })
        }),
        actions: (Ak || ck) && (0, lk.jsxs)(lk.Fragment, {
          children: [Ak, ck && (0, lk.jsx)(Xw, {
            owner: Rk.owner,
            skip: ck,
            showKey: Uk
          })]
        })
      })
    }

    function tw(kk) {
      let {
        card: Rk,
        controller: jk,
        wide: rk
      } = kk;
      const {
        t: Yk
      } = (0, tk.D)(), Qk = () => {
        jk.skip("guide")
      }, wk = xw(), Tk = aw(jk, Dw(Rk), null, Qk, wk.compact);
      return (0, lk.jsx)(Jw, {
        wide: rk,
        fold: wk,
        jobs: !0,
        heading: (0, lk.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Yk("greenvilleGame:tutJobsTitle")
        }),
        body: (0, lk.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Rk.places.map((kk => (0, lk.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, lk.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, lk.jsx)(Dk.c, {
                itemName: Zr[zw[kk]],
                amount: 0
              })
            }), (0, lk.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: tr(Yk, kk)
            }), (0, lk.jsx)(qR.j, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                jk.goTo(kk)
              },
              children: Yk("greenvilleGame:tutGo")
            })]
          }, kk)))
        }),
        actions: (0, lk.jsx)(Xw, {
          owner: "guide",
          skip: Qk,
          showKey: Tk
        })
      })
    }

    function Xw(kk) {
      let {
        owner: Rk,
        skip: jk,
        showKey: rk
      } = kk;
      const {
        t: Yk
      } = (0, tk.D)();
      return (0, lk.jsxs)(qR.e, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: jk,
        children: [Yk("guide" === Rk ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), rk && (0, lk.jsx)(pw, {
          keyCode: "KeyX"
        })]
      })
    }

    function xw() {
      const kk = (0, Sw.e)(),
        [Rk, jk] = (0, Yk.useState)(!1);
      return {
        phone: kk,
        expanded: Rk,
        setExpanded: jk,
        compact: kk && !Rk
      }
    }

    function Jw(kk) {
      let {
        wide: Rk,
        fold: {
          phone: jk,
          expanded: rk,
          setExpanded: Yk,
          compact: Qk
        },
        jobs: wk = !1,
        heading: Tk,
        compactAction: ck,
        body: yk,
        actions: Uk
      } = kk;
      return (0, lk.jsxs)(rR.b, {
        level: 3,
        surface: "hud",
        className: Gk()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Rk,
          Jobs: wk,
          Compact: Qk
        }),
        children: [(0, lk.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, lk.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [jk && (0, lk.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": rk,
              ...(0, qQ.h)((() => {
                Yk(!rk)
              }), "pointerup"),
              children: [Tk, (0, lk.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: rk ? "\u25b4" : "\u25be"
              })]
            }), !jk && Tk, Qk && ck]
          }), !Qk && yk]
        }), !Qk && Uk && (0, lk.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Uk
        })]
      })
    }

    function Nw(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(Aw, null), (0, Bk.h)(OY, null);
      const {
        isTouchScreen: jk
      } = (0, Hk.p)(["isTouchScreen"]), {
        t: rk
      } = (0, tk.D)(), Yk = Rk.getTarget(), Qk = Rk.getShownHome();
      return null === Yk && null === Qk ? null : (0, lk.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Yk && (0, lk.jsx)(DY, {
          bind: Rk.markers.bindMarker(Cw),
          look: "house",
          label: rk(Yk.labelKey),
          extra: jk && (0, lk.jsx)(SR.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, lk.jsx)(SR.e, {
            name: "flag"
          })
        }), null !== Qk && (0, lk.jsx)(DY, {
          bind: Rk.markers.bindMarker(Ew),
          look: "house",
          label: rk("greenvilleGame:tutMarkHome"),
          children: (0, lk.jsx)(SR.e, {
            name: "house"
          })
        })]
      })
    }
    var vw = jk(66651),
      fw = jk(66657);
    class iw {
      constructor(kk, Rk, jk) {
        this.api = kk, this.localPlayerId = Rk, this.muffle = jk, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), kk.preloadSounds(["thunderRain"])
      }
      strike(kk, Rk, jk) {
        const rk = this.api.getCameraPosition(),
          Yk = Math.hypot(rk[0] - kk, rk[2] - Rk);
        if (Yk > 160) return;
        if ("underground" !== this.muffle()) {
          var Qk;
          const kk = .55 * (1 - .6 * Yk / 160) * (jk ? .35 : 1);
          null === (Qk = this.flashAnimation) || void 0 === Qk || Qk.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: kk,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const wk = setTimeout((() => {
          this.thunders.delete(wk), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Yk / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Yk / 60 * 1e3);
        this.thunders.add(wk)
      }
      dispose() {
        var kk;
        null === (kk = this.flashAnimation) || void 0 === kk || kk.cancel(), this.flash.remove();
        for (const Rk of this.thunders) clearTimeout(Rk);
        this.thunders.clear()
      }
    }
    const Vw = {
        rain: {
          style: fw.c,
          rate: .6
        },
        storm: {
          style: fw.c,
          rate: 1
        },
        snow: {
          style: {
            ...fw.f,
            desktop: {
              capacity: 1200,
              perS: 110
            },
            prefill: !1,
            roofThickness: 1
          },
          rate: 1
        }
      },
      sw = "greenvilleWeatherView";
    class uw {
      constructor(kk, Rk, jk) {
        this.api = kk, this.localPlayerId = Rk, this.name = jk, this.sound = null, kk.preloadSounds([jk])
      }
      set(kk, Rk) {
        0 === kk ? this.stop() : this.sound ? this.sound.setRelativeVolume(kk).setMuffle(Rk) : this.sound = this.api.playSound(this.localPlayerId, this.name, kk, 1, void 0, !0).setMuffle(Rk)
      }
      stop() {
        var kk;
        null === (kk = this.sound) || void 0 === kk || kk.stop(), this.sound = null
      }
    }
    class Pw {
      constructor(kk, Rk, jk) {
        this.api = kk, this.localPlayerId = Rk, this.publishWeather = jk, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new iw(kk, Rk, (() => this.muffle())), this.rain = new uw(kk, Rk, "rainLoop"), this.roofPatter = new uw(kk, Rk, "rainOnRoofLoop"), kk.prepareSoundMuffle("underground")
      }
      xA(kk) {
        if ("weather" === kk[0]) this.weather = kk[1], this.publishWeather(this.weather);
        else if ("lightning" === kk[0]) {
          var Rk, jk;
          this.lightning.strike(kk[1], kk[2], null !== (Rk = null === (jk = this.precipitation) || void 0 === jk ? void 0 : jk.isRoofed()) && void 0 !== Rk && Rk)
        } else this.inCabin = kk[1]
      }
      getWeather() {
        return this.weather
      }
      frame(kk, Rk) {
        this.inSewers = Rk;
        const jk = performance.now(),
          rk = 0 === this.lastMs ? 0 : Math.min(jk - this.lastMs, 250);
        if (this.lastMs = jk, this.shown !== this.weather && 0 === this.strength) {
          var Yk, Qk;
          this.shown = this.weather;
          const kk = null === (Yk = Vw[this.shown]) || void 0 === Yk ? void 0 : Yk.style;
          var wk;
          if (kk && kk !== (null === (Qk = this.precipitation) || void 0 === Qk ? void 0 : Qk.style)) null === (wk = this.precipitation) || void 0 === wk || wk.dispose(), this.precipitation = new vw.d(this.api, kk)
        }
        const Tk = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Tk > this.strength ? Math.min(Tk, this.strength + rk / 2e4) : Math.max(Tk, this.strength - rk / 2e4);
        const ck = Vw[this.shown];
        ck && this.precipitation.onAfterRender(kk, this.strength * ck.rate);
        const yk = (null === ck || void 0 === ck ? void 0 : ck.style) === fw.c ? this.strength * ck.rate : 0;
        this.rain.set(.35 * yk, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * yk : 0, null)
      }
      dispose() {
        var kk;
        null === (kk = this.precipitation) || void 0 === kk || kk.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const mw = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      hw = {
        clear: mw,
        rain: {
          ...mw,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...mw,
          deliveryGold: 1.5
        },
        snow: {
          ...mw,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...mw,
          smugglerPrice: .75
        }
      },
      gw = {
        rain: {
          modifier: "Rain",
          icon: "cloud-rain",
          nameKey: "greenvilleGame:weatherRain",
          perkKey: "greenvilleGame:weatherPerkRain",
          perk: "farmGold"
        },
        storm: {
          modifier: "Storm",
          icon: "cloud-bolt",
          nameKey: "greenvilleGame:weatherStorm",
          perkKey: "greenvilleGame:weatherPerkStorm",
          perk: "deliveryGold"
        },
        snow: {
          modifier: "Snow",
          icon: "cloud-snow",
          nameKey: "greenvilleGame:weatherSnow",
          perkKey: "greenvilleGame:weatherPerkSnow",
          perk: "oreGold"
        },
        fog: {
          modifier: "Fog",
          icon: "cloud-fog",
          nameKey: "greenvilleGame:weatherFog",
          perkKey: "greenvilleGame:weatherPerkFog",
          perk: "smugglerPrice"
        }
      };

    function ew(kk) {
      let {
        controller: Rk
      } = kk;
      (0, Bk.h)(sw, null);
      const {
        t: jk
      } = (0, tk.D)(), rk = Rk ? Rk.getWeather() : "clear";
      if ("clear" === rk) return null;
      const {
        modifier: Yk,
        icon: Qk,
        nameKey: wk,
        perkKey: Tk,
        perk: ck
      } = gw[rk], yk = jk(Tk, {
        percent: Math.round(100 * Math.abs(hw[rk][ck] - 1))
      });
      return (0, lk.jsx)(Lk.f, {
        placement: "statBars",
        children: (0, lk.jsxs)("div", {
          className: Gk()("GreenvilleWeatherChip", Yk),
          role: "img",
          "aria-label": `${jk(wk)}: ${yk}`,
          children: [(0, lk.jsx)(SR.e, {
            name: Qk,
            className: "GreenvilleWeatherChipIcon"
          }), (0, lk.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: yk
          })]
        })
      })
    }
    const Ww = function(kk, Rk, jk, rk) {
      let Uk, {
        localPlayerId: Ek
      } = rk;
      const Gk = new ir((kk => {
          Qk.l.EA(fr, kk)
        })),
        Lk = new Ck((kk => {
          Qk.l.EA(Ak, kk)
        }), Gk.holdFor),
        Dk = {
          onGain: () => {
            Uk.playSound(Ek, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (kk, Rk) => {
            Uk.playSound(Ek, "pickUp", .3, 1 + .5 * kk / Math.max(1, Rk - 1))
          }
        },
        bk = [],
        Bk = {
          open: kk => {
            for (const Rk of bk) Rk !== kk && Rk.onMenuClosed();
            (0, ck.G)()
          },
          close: ck.o,
          dismiss: ck.p
        },
        Ik = new Sj((kk => {
          Qk.l.EA(dj, kk)
        }), Bk, ((kk, Rk) => {
          Uk.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: kk,
            greenvilleOreSellRequestId: Rk
          })
        })),
        dk = new lR((kk => {
          Qk.l.EA(IR, kk)
        }), Bk, ((kk, Rk) => {
          Uk.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: kk,
            greenvilleDemolitionPickRequestId: Rk
          })
        })),
        lk = new sR((kk => {
          Qk.l.EA(iR, kk)
        }), Bk, ((kk, Rk) => {
          Uk.sendMessageToServer("greenvilleGaragePick", {
            garageCar: kk,
            greenvilleGaragePickRequestId: Rk
          })
        })),
        Sk = new Or((kk => {
          Qk.l.EA(gr, kk)
        })),
        qk = new Cr((kk => {
          Qk.l.EA(Ur, kk)
        }), (kk => {
          Qk.l.EA(Ar, kk)
        })),
        nk = new RQ(function(kk) {
          return "profIsland" === kk ? zQ : pQ
        }(jk), (kk => {
          Qk.l.EA(WY, kk)
        }), (kk => {
          Qk.l.EA(OY, kk)
        }), (kk => {
          Qk.l.EA(MY, kk)
        })),
        Kk = new SY((kk => {
          Qk.l.EA(dY, kk)
        }), Bk, nk);
      let ak = null,
        pk = null,
        zk = null,
        Fk = null;
      const Hk = new kj((kk => {
          Qk.l.EA(OR, kk)
        }), (kk => {
          Qk.l.EA(MR, kk)
        }), Bk, (kk => {
          Uk.sendMessageToServer("greenvilleLumberAction", kk)
        })),
        Zk = new Vj((kk => {
          Qk.l.EA(vj, kk)
        }), (kk => {
          Qk.l.EA(fj, kk)
        }), Bk, (kk => {
          Uk.sendMessageToServer("greenvilleFarmAction", kk)
        })),
        tk = new NQ((kk => {
          Qk.l.EA(xQ, kk)
        }), Bk, ((kk, Rk, jk) => {
          Uk.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: kk,
            smugglerSlot: Rk,
            greenvilleSmuggleRequestId: jk
          })
        }), (() => {
          (0, wk.c)(Uk, Ek)
        }));
      bk.push(Ik, dk, lk, Hk, Zk, tk, Kk);
      let Xk = null,
        xk = null,
        Jk = null;
      return {
        onCreate: kk => {
          Uk = kk, nk.start(kk), ak = new IY(Sk), pk = new AY(kk, Sk), Fk = jk ? null : new Pw(kk, Ek, (kk => {
            Qk.l.EA(sw, kk)
          })), zk = new bw(new yk.b(BY, "greenvilleGame:marketDistance"), (kk => {
            Qk.l.EA(Aw, kk)
          }), (Rk => {
            kk.sendMessageToServer("greenvilleTutorialAction", Rk)
          }), Gk.celebrate, nk), Xk = (0, ck.V)((0, Yk.createElement)(Yk.Fragment, null, (0, Yk.createElement)(Qw, {
            controller: qk,
            nav: nk
          }), (0, Yk.createElement)(Wk, {
            controller: Lk
          }), (0, Yk.createElement)(Pr, {
            controller: Gk
          }), (0, Yk.createElement)(GY, {
            market: Sk,
            markers: ak
          }), (0, Yk.createElement)(Nw, {
            controller: zk
          }), (0, Yk.createElement)(dw, {
            controller: zk
          }), (0, Yk.createElement)(RY, {
            controller: Sk
          }), (0, Yk.createElement)(Zw, {
            controller: zk
          }), (0, Yk.createElement)(ZQ, {
            controller: qk
          }), (0, Yk.createElement)(ew, {
            controller: Fk
          }), (0, Yk.createElement)(Xr, {
            controller: qk
          }, (0, Yk.createElement)(Hw), (0, Yk.createElement)(nQ, {
            controller: nk,
            onOpen: Kk.open
          }), (0, Yk.createElement)(AR, {
            sounds: Dk
          }), (0, Yk.createElement)(yr, {
            controller: Zk
          }), (0, Yk.createElement)(rY, {
            controller: Sk
          }), (0, Yk.createElement)(Ij, {
            controller: Hk
          })), (0, Yk.createElement)(tQ, {
            controller: qk
          })), {
            content: (0, Yk.createElement)(Yk.Fragment, null, (0, Yk.createElement)(aj, {
              controller: Ik
            }), (0, Yk.createElement)(fR, {
              controller: dk
            }), (0, Yk.createElement)(mR, {
              controller: lk
            }), (0, Yk.createElement)(Bj, {
              controller: Hk
            }), (0, Yk.createElement)(Tr, {
              controller: Zk
            }), (0, Yk.createElement)(hQ, {
              controller: tk
            }), (0, Yk.createElement)(lQ, {
              controller: Kk,
              nav: nk
            })),
            onClose: () => {
              for (const kk of bk) kk.onMenuClosed()
            }
          }), xk = (0, ck.Q)(Kk.open), Jk = (0, Tk.y)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Kk.open
          })
        },
        onClose: () => {
          var kk;
          Xk(), xk(), Jk(), nk.dispose(), Gk.dispose(), Lk.dispose(), Ik.dropPresses(), dk.dropPresses(), lk.dropPresses(), ak.waypoints.dispose(), pk.dispose(), Hk.dropPresses(), Zk.dropPresses(), zk.dispose(), tk.dropPresses(), null === (kk = Fk) || void 0 === kk || kk.dispose()
        },
        onAfterRender: (kk, Rk) => {
          var jk;
          const rk = Uk.getPositionView(Ek);
          ak.frame(Rk, rk), pk.frame(), zk.frame(Rk, rk), nk.frame(Rk, rk, Uk.isLocalPlayerInVehicle()), null === (jk = Fk) || void 0 === jk || jk.frame(Rk.cameraPosition, nk.isInSewers())
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          "greenvilleBackpack" === kk ? Lk.xA(Rk) : "greenvilleOreBuyer" === kk ? Ik.xA(Rk) : "greenvilleLumberMill" === kk ? Hk.xA(Rk) : "greenvilleDemolition" === kk ? dk.xA(Rk) : "greenvilleGarage" === kk ? lk.xA(Rk) : "greenvilleFarmBoard" === kk ? Zk.xA(Rk) : "greenvilleSmuggler" === kk ? tk.xA(Rk) : "greenvilleMarket" === kk ? Sk.xA(Rk) : "greenvilleHud" === kk ? qk.xA(Rk) : "greenvilleLevelUp" === kk ? Gk.xA(Rk) : "greenvillePlots" === kk ? nk.xA(Rk) : "greenvilleMapMarkers" === kk ? nk.receiveMarkers(Rk) : "greenvilleTutorial" === kk ? zk.xA(Rk) : "greenvilleWeather" === kk && Fk.xA(Rk)
        }
      }
    }
  },
  66154: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      h: () => Qk
    });
    const rk = 1 / .6,
      Yk = {
        kind: "smokePuff"
      };
    class Qk {
      constructor(kk, Rk, jk) {
        this.style = kk, this.capacity = Rk, this.half = jk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, Rk, jk) {
        var rk;
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (jk === this.lastFrame) return !1;
        if (this.lastFrame = jk, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Qk = null !== (rk = this.particles) && void 0 !== rk ? rk : this.make(kk, Rk, jk);
        return Qk && (Qk.moveTo(Rk, this.half), Qk.emit(Yk)), !0
      }
      make(kk, Rk, jk) {
        if (jk - this.failedFrame < this.retryFrames && jk >= this.failedFrame) return null;
        const Qk = kk.createParticles(function(kk, Rk) {
          var jk;
          const [
            [Qk, wk, Tk],
            [ck, yk, Uk]
          ] = kk.colours, [Ak, Ck] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Ek = {
            minColor: [Qk, wk, Tk, Ak],
            maxColor: [ck, yk, Uk, Ck]
          }, Gk = [{
            timeFraction: 0,
            ...Ek
          }];
          return kk.hold && Gk.push({
            timeFraction: kk.hold,
            ...Ek
          }), Gk.push({
            timeFraction: 1,
            minColor: [Qk, wk, Tk, 0],
            maxColor: [ck, yk, Uk, 0]
          }), {
            texture: null !== (jk = kk.texture) && void 0 !== jk ? jk : kk.soft ? Yk : "square_particle",
            capacity: Rk,
            minLifeTime: kk.life[0] / rk,
            maxLifeTime: kk.life[1] / rk,
            minEmitPower: kk.power[0] * rk,
            maxEmitPower: kk.power[1] * rk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * rk * rk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: Gk,
            blendMode: kk.blendMode
          }
        }(this.style, this.capacity), {
          pos: Rk,
          half: this.half
        });
        return Qk.isLive() ? (this.retryFrames = 0, this.particles = Qk, Qk) : (Qk.dispose(), this.failedFrame = jk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66651: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(117);
    class Yk {
      constructor(kk, Rk) {
        this.api = kk, this.style = Rk, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, rk.isMobile)() ? Rk.touch : Rk.desktop;
        const {
          half: jk,
          low: Yk,
          high: Qk
        } = Rk.box;
        this.boxHalfExtents = [jk, (Qk - Yk) / 2, jk]
      }
      onAfterRender(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const jk = performance.now(),
          rk = 0 === this.lastMs ? 0 : Math.min(jk - this.lastMs, 250) / 1e3;
        this.lastMs = jk;
        const {
          half: Yk,
          low: Qk,
          high: wk
        } = this.style.box, Tk = Math.hypot(kk[0] - this.last[0], kk[1] - this.last[1], kk[2] - this.last[2]) > Yk;
        if (this.last[0] = kk[0], this.last[1] = kk[1], this.last[2] = kk[2], Tk && this.dispose(), (Tk || jk >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = jk + 250, this.roofed = this.hasRoof(kk)), !this.api.particlesEnabled()) return void this.dispose();
        const ck = this.tier.perS * Rk;
        if (this.roofed || ck <= 0) return void(this.budget = 0);
        const yk = this.at;
        let Uk;
        yk[0] = kk[0], yk[1] = kk[1] + (Qk + wk) / 2, yk[2] = kk[2], this.system ? (this.budget = Math.min(this.budget + ck * rk, ck / 4), Uk = Math.floor(this.budget), this.budget -= Uk) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: yk,
          half: this.boxHalfExtents
        }), Uk = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Uk > 0 && (this.system.moveTo(yk, this.boxHalfExtents), this.system.emit(Uk))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var kk;
        null === (kk = this.system) || void 0 === kk || kk.dispose(), this.system = null
      }
      hasRoof(kk) {
        let [Rk, jk, rk] = kk;
        const Yk = Math.floor(Rk),
          Qk = Math.floor(rk);
        let wk = 0;
        for (let Tk = Math.floor(jk) + 1; Tk <= Math.floor(jk) + this.style.box.high; Tk++)
          if (wk = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Yk, Tk, Qk)) ? wk + 1 : 0, wk >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66585: (kk, Rk, jk) => {
    function rk(kk) {
      return document.querySelector(`.HotBar [data-inven-idx="${kk}"]`)
    }
    jk.d(Rk, {
      e: () => rk
    })
  },
  66657: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      f: () => ck
    });
    var rk = jk(3992),
      Yk = jk(66154);

    function Qk(kk, Rk, jk, rk) {
      let [Yk, Qk, wk] = kk;
      return [{
        timeFraction: 0,
        minColor: [Yk, Qk, wk, 0]
      }, {
        timeFraction: jk,
        minColor: [Yk, Qk, wk, Rk]
      }, {
        timeFraction: rk,
        minColor: [Yk, Qk, wk, Rk]
      }, {
        timeFraction: 1,
        minColor: [Yk, Qk, wk, 0]
      }]
    }
    const wk = [8, 12],
      Tk = .3,
      ck = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: wk[0] / Yk.d,
          maxLifeTime: wk[1] / Yk.d,
          minEmitPower: 1.1 * Yk.d * .8,
          maxEmitPower: 1.1 * Yk.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Tk, -1, Tk],
          colorGradients: Qk([245, 250, 255], .9, .12, .85),
          blendMode: rk.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      yk = [.9, 1.2],
      Uk = [.04, .1],
      Ak = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: yk[0] / Yk.d,
          maxLifeTime: yk[1] / Yk.d,
          minEmitPower: 14 * Yk.d * .9,
          maxEmitPower: 14 * Yk.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Uk[0], -1, Uk[0]],
          dir2: [Uk[1], -1, Uk[1]],
          colorGradients: Qk([190, 210, 235], .6, .08, .9),
          blendMode: rk.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66336: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      e: () => Tk,
      f: () => wk
    });
    var rk = jk(1184);
    const Yk = "(max-height: 420px), (max-width: 650px)";

    function Qk() {
      return (0, rk.e)(Yk)
    }

    function wk(kk) {
      return (0, rk.k)(Yk, kk)
    }

    function Tk() {
      return (0, rk.g)(Yk)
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
  43154: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => wk
    });
    var rk = jk(9674);
    const Yk = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Qk = [150, 150, 150],
      wk = -2147483648;
    class Tk {
      constructor(kk) {
        this.averages = kk, this.byId = new Map
      }
      get(kk) {
        var Rk, jk, wk, Tk, ck;
        const yk = this.byId.get(kk);
        if (void 0 !== yk) return yk;
        const Uk = null !== (Rk = null === (jk = rk.h[kk]) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : "",
          Ak = Uk.split("|")[0],
          Ck = null !== (wk = this.averages[Uk]) && void 0 !== wk ? wk : this.averages[Ak],
          Ek = null !== (Tk = null !== (ck = null === Ck || void 0 === Ck ? void 0 : Ck[0]) && void 0 !== ck ? ck : Yk[Ak]) && void 0 !== Tk ? Tk : 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.length) ? null : Qk;
        return this.byId.set(kk, Ek), Ek
      }
      getDrawnIds() {
        const kk = new Uint8Array(65536);
        for (let Rk = 1; Rk < 65536; Rk++) void 0 !== rk.h[Rk] && null !== this.get(Rk) && (kk[Rk] = 1);
        return kk
      }
      drawPixel(kk, Rk, jk, rk, Yk, Qk) {
        const Tk = function(kk, Rk, jk) {
            const rk = kk - Rk + (kk - jk);
            return Math.max(.65, Math.min(1.2, .97 + .055 * rk))
          }(rk, Yk === wk ? rk : Yk, Qk === wk ? rk : Qk),
          ck = this.get(jk);
        kk[Rk] = ck[0] * Tk, kk[Rk + 1] = ck[1] * Tk, kk[Rk + 2] = ck[2] * Tk, kk[Rk + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);