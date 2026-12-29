export const id = 20;
export const ids = [20];
export const modules = {
  43062: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      f: () => ck,
      g: () => Kk,
      h: () => yk,
      k: () => uk,
      m: () => Ak,
      p: () => xk
    });
    var Xk = Ck(40088),
      Sk = Ck(4791),
      Tk = Ck(4796),
      wk = Ck(13606),
      ik = Ck(1994),
      Gk = Ck(7345),
      Vk = Ck(62),
      Yk = Ck(83),
      dk = Ck(1402);

    function uk() {
      var kk;
      return (0, ik.i)(Sk.e, (0, Sk.x)()), (0, dk.jsx)(dk.Fragment, {
        children: null === (kk = (0, Sk.x)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Kk(kk) {
      var ek;
      let {
        show: Ck
      } = kk;
      (0, ik.i)(Sk.e, (0, Sk.x)());
      const Gk = null === (ek = (0, Sk.x)()) || void 0 === ek ? void 0 : ek.menu;
      return (0, Vk.useEffect)((() => {
        var kk;
        Ck || (null === Gk || void 0 === Gk || null === (kk = Gk.onClose) || void 0 === kk || kk.call(Gk), (0, Tk.n)())
      }), [Ck, Gk]), (0, Vk.useEffect)((() => Ck ? (0, wk.f)(Tk.s, Tk.e) : void 0), [Ck]), (0, dk.jsx)(Xk.d, {
        showing: Ck,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gk || void 0 === Gk ? void 0 : Gk.content
      })
    }
    const Qk = new Map;

    function Jk(kk) {
      let ek = Qk.get(kk);
      return ek || (ek = new Gk.d, Qk.set(kk, ek)), ek
    }

    function Pk(kk) {
      let {
        placement: ek = "bottom"
      } = kk;
      const Ck = (0, Vk.useRef)(null);
      return (0, Vk.useLayoutEffect)((() => Jk(ek).claim(Ck.current)), [ek]), (0, dk.jsx)("div", {
        ref: Ck,
        id: `clientGameHud-${ek}`,
        style: {
          display: "contents"
        }
      })
    }

    function xk(kk) {
      return (0, Gk.f)(Jk(kk))
    }

    function ck(kk) {
      let {
        children: ek,
        placement: Ck = "bottom"
      } = kk;
      const Xk = xk(Ck);
      return Xk ? (0, Yk.createPortal)(ek, Xk) : null
    }
    const Ak = new Gk.d;

    function yk() {
      const kk = (0, Gk.f)(Ak);
      return (0, dk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, dk.jsx)(Pk, {
          placement: "topCentre"
        })
      })
    }
  },
  40088: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk = Ck(7716),
      Sk = Ck(7706);

    function Tk(kk) {
      let {
        children: ek,
        showing: Ck,
        globallyUniqueKey: Tk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: ik = !0,
        keepsMovement: Gk = !1
      } = kk;
      return (0, Sk.e)(!0, Ck, Tk, Gk), (0, Xk.e)(ik, Ck), Ck || wk ? ek : null
    }
  },
  43072: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      e: () => Sk,
      g: () => Tk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      return ik(kk, Gk)
    }

    function Tk(kk) {
      return ik(kk, Vk)
    }

    function wk(kk) {
      return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
    }

    function ik(kk, ek) {
      const [, Ck] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        if (0 === kk) return;
        const Xk = window.setInterval((() => {
          const Xk = ek(kk);
          Ck((ek => (null === ek || void 0 === ek ? void 0 : ek.endsAt) === kk && ek.value === Xk ? ek : {
            endsAt: kk,
            value: Xk
          }))
        }), 250);
        return () => {
          window.clearInterval(Xk)
        }
      }), [kk, ek]), ek(kk)
    }

    function Gk(kk) {
      return (kk - performance.now()) / 1e3
    }

    function Vk(kk) {
      return Math.max(0, Math.ceil(Gk(kk)))
    }
  },
  43103: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    const Xk = [{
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

    function Sk(kk, ek, Ck) {
      const Sk = Math.abs(kk - ek),
        Tk = Date.now() - Ck;
      for (const wk of Xk)
        if (kk < wk.maxDist) return Sk >= wk.hardUpdateDist || Tk > wk.timeBetweenSoftChecks && Sk >= wk.softUpdateDist;
      return !1
    }
  },
  13606: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Sk
    });
    let Xk = null;
    const Sk = function(kk) {
        const ek = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Xk = ek, () => {
          Xk === ek && (Xk = null)
        }
      },
      Tk = () => {
        var kk;
        return null !== (kk = Xk) && void 0 !== kk && kk.canCycle() ? Xk.cycle : null
      }
  },
  66622: (kk, ek, Ck) => {
    function Xk(kk, ek, Ck) {
      var Xk;
      const {
        width: Sk,
        height: Tk
      } = Ck, wk = null !== (Xk = kk.text) && void 0 !== Xk ? Xk : kk, ik = (wk.x / 100 - .5) * Sk, Gk = (wk.y / 100 - .5) * Tk, Vk = Sk / 2 - ek.x;
      if (null !== kk.text && Math.abs(ik) <= Vk && Gk >= ek.top - Tk / 2 && Gk <= Tk / 2 - ek.bottom) return {
        x: wk.x,
        y: wk.y
      };
      const Yk = Math.min(0 === ik ? 1 / 0 : Vk / Math.abs(ik), Gk > 0 ? (Tk / 2 - ek.bottom) / Gk : Gk < 0 ? (ek.top - Tk / 2) / Gk : 1 / 0);
      return !Number.isFinite(Yk) || Yk < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + ik * Yk / Sk * 100,
        y: 50 + Gk * Yk / Tk * 100
      }
    }
    Ck.d(ek, {
      b: () => Xk
    })
  },
  66247: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    const Xk = 1e3;

    function Sk(kk, ek) {
      const Ck = performance.now() + kk;
      return 0 !== ek && Math.abs(Ck - ek) < Xk ? ek : Ck
    }
  },
  66617: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk
    });
    var Xk = Ck(43103),
      Sk = Ck(1510),
      Tk = Ck(1554),
      wk = Ck(66359),
      ik = Ck(66622);
    class Gk {
      constructor(kk, ek) {
        var Ck;
        this.classes = kk, this.distanceKey = ek, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.pK = !1, this.Nx = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Nx), null === (Ck = window.visualViewport) || void 0 === Ck || Ck.addEventListener("resize", this.Nx)
      }
      bindMarker(kk) {
        const ek = this.refs.get(kk);
        if (ek) return ek;
        const Ck = ek => {
          var Xk;
          null === (Xk = this.markers.get(kk)) || void 0 === Xk || Xk.stopObserving(), this.markers.delete(kk), ek && !this.pK ? (this.markers.set(kk, this.mount(ek)), this.refs.set(kk, Ck)) : this.refs.delete(kk)
        };
        return this.refs.set(kk, Ck), Ck
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(kk) {
        this.render = kk
      }
      update(kk, ek, Ck, Xk, Sk) {
        const Tk = this.markers.get(kk);
        Tk && (Tk.target ??= [0, 0, 0], Tk.target[0] = ek, Tk.target[1] = Ck, Tk.target[2] = Xk, this.place(Tk), this.yS(Tk, Sk && Math.hypot(ek - Sk[0], Ck - Sk[1], Xk - Sk[2])))
      }
      toggleClass(kk, ek, Ck) {
        var Xk;
        null === (Xk = this.markers.get(kk)) || void 0 === Xk || Xk.root.classList.toggle(ek, Ck)
      }
      dispose() {
        var kk;
        this.pK = !0, window.removeEventListener("resize", this.Nx), null === (kk = window.visualViewport) || void 0 === kk || kk.removeEventListener("resize", this.Nx);
        for (const ek of this.markers.values()) ek.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(kk) {
        const {
          render: ek,
          viewport: Ck
        } = this;
        if (!ek || !kk.target) return;
        const Xk = (50 - ek.screenBandPct.y) / 100 * Ck.height,
          Sk = {
            x: kk.halfSize.width + 8,
            top: kk.halfSize.height + 8,
            bottom: kk.halfSize.height + kk.labelsBelow + Xk
          },
          Tk = ek.projectWorldPosToViewport(kk.target),
          Gk = null !== Tk && void 0 !== Tk ? Tk : ek.projectWorldPosToScreenPos(kk.target),
          Vk = (0, ik.b)({
            x: Gk.x,
            y: Gk.y,
            text: Tk
          }, Sk, Ck);
        (0, wk.d)(kk.root, Math.round(100 * Vk.x) / 100, Math.round(100 * Vk.y) / 100)
      }
      yS(kk, ek) {
        if (null === ek) return void(null !== kk.metres && (kk.metres = null, kk.distance.textContent = ""));
        const Ck = Date.now();
        (null === kk.metres || (0, Xk.c)(ek, kk.metres, kk.metresShownAt)) && (kk.metres = Math.round(ek), kk.metresShownAt = Ck, kk.distance.textContent = (0, Sk.x)(Tk.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(kk.metres)
        }))
      }
      mount(kk) {
        const ek = {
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
          Ck = kk.querySelector(`.${this.classes.labels}`),
          Xk = new ResizeObserver((() => {
            ek.halfSize = {
              width: Math.max(kk.offsetWidth, Ck.offsetWidth) / 2,
              height: kk.offsetHeight / 2
            }, ek.labelsBelow = Ck.offsetTop + Ck.offsetHeight - kk.offsetHeight, this.place(ek)
          }));
        return Xk.observe(kk, {
          box: "border-box"
        }), Xk.observe(Ck, {
          box: "border-box"
        }), ek.stopObserving = () => {
          Xk.disconnect()
        }, ek
      }
    }
  },
  66599: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Ve
    });
    const Xk = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Sk = Ck(62),
      Tk = Ck(4791),
      wk = Ck(66602),
      ik = Ck(10561),
      Gk = Ck(43080),
      Vk = Ck(2501),
      Yk = Ck(26);
    const dk = {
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
    const uk = 32;

    function Kk(kk, ek, Ck, Xk) {
      return {
        tag: "line",
        attrs: {
          x1: kk,
          y1: ek,
          x2: Ck,
          y2: Xk,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Qk(kk) {
      return {
        tag: "circle",
        attrs: {
          cx: uk,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk,
          r: kk,
          class: "Fill"
        }
      }
    }

    function Jk(kk, ek) {
      return {
        tag: "path",
        attrs: {
          d: kk,
          "stroke-width": ek
        }
      }
    }

    function Pk(kk, ek, Ck) {
      return {
        tag: "circle",
        attrs: {
          cx: uk,
          cy: uk,
          r: kk,
          "stroke-width": ek,
          class: Ck
        }
      }
    }

    function xk(kk, ek, Ck) {
      return {
        tag: "text",
        attrs: {
          x: kk,
          y: ek,
          class: "Fill Label"
        },
        text: Ck
      }
    }
    const ck = {
      pistol: kk => [Kk(uk, uk - kk - 5, uk, uk - kk), Kk(uk - kk - 5, uk, uk - kk, uk), Kk(uk + kk, uk, uk + kk + 5, uk), Qk(1.4)],
      rifle: kk => [Kk(uk, uk - kk - 8, uk, uk - kk), Kk(uk, uk + kk, uk, uk + kk + 8), Kk(uk - kk - 8, uk, uk - kk, uk), Kk(uk + kk, uk, uk + kk + 8, uk), Qk(1)],
      smg: kk => {
        const ek = Math.PI / 2,
          Ck = [];
        for (let wk = 0; wk < 4; wk++) Ck.push((Sk = wk * ek + .35, Tk = (wk + 1) * ek - .35, Jk(`M${uk+(Xk=6+kk)*Math.cos(Sk)} ${uk+Xk*Math.sin(Sk)} A${Xk} ${Xk} 0 0 1 ${uk+Xk*Math.cos(Tk)} ${uk+Xk*Math.sin(Tk)}`, 2)));
        var Xk, Sk, Tk;
        return [...Ck, Qk(1.4)]
      },
      shotgun: kk => [Pk(kk, 3, "Ring Outline"), Pk(kk, 1.5, "Ring")],
      marksman: kk => [Jk(`M${26-kk/2} ${39+kk/2} L32 33 L${38+kk/2} ${39+kk/2}`, 2), Kk(14 - kk, uk, 24 - kk, uk, 1.5), Kk(40 + kk, uk, 50 + kk, uk, 1.5), Kk(14 - kk, 30, 14 - kk, 34, 1.5), Kk(50 + kk, 30, 50 + kk, 34, 1.5)],
      machineGun: kk => {
        const ek = 10 + kk,
          Ck = [];
        for (const [Xk, Sk] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Ck.push(Jk(`M${uk+Xk*ek} ${uk+Sk*(ek-5)} L${uk+Xk*ek} ${uk+Sk*ek} L${uk+Xk*(ek-5)} ${uk+Sk*ek}`, 2));
        return [...Ck, Kk(uk, 28, uk, 36, 1.5), Kk(28, uk, 36, uk, 1.5)]
      },
      launcher: () => [Kk(14, 30, 50, 30, 1.5), Kk(uk, 24, uk, 52, 1.5), Kk(28, 38, 36, 38, 1.5), Kk(29, 44, 35, 44, 1.5), Kk(30, 50, 34, 50, 1.5), xk(38, 40, "100"), xk(37, 46, "200"), Qk(1.4, 30)],
      melee: () => [Jk("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Qk(1.2)],
      throwable: () => [Qk(1.6)]
    };

    function Ak(kk) {
      let {
        tag: ek,
        attrs: Ck,
        text: Xk
      } = kk, Sk = `<${ek}`;
      for (const [Tk, wk] of Object.entries(Ck)) Sk += ` ${Tk}="${wk}"`;
      return void 0 === Xk ? `${Sk}/>` : `${Sk}>${Xk}</${ek}>`
    }
    class yk {
      constructor(kk, ek) {
        this.api = kk, this.localPlayerId = ek, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = kk => {
          this.element = kk, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, kk && !this.enabled && (kk.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Vk.getRemInPx)()))
        }, this.tokens = [Yk.k.subscribe("aimingOverlay", (kk => {
          this.sniperOverlay = "sniper" === kk
        })), Yk.k.subscribe("mouseState", (kk => {
          let {
            isDown: ek
          } = kk;
          this.mouseDown = ek
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      HZ(kk) {
        kk !== this.enabled && (this.enabled = kk, this.drawnVisible = null, kk || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(kk, ek) {
        var Ck, Xk;
        if (!this.enabled) return;
        const {
          api: Sk
        } = this, Tk = Sk.isAlive(this.localPlayerId) && null !== (Ck = null === (Xk = Sk.zW(this.localPlayerId)) || void 0 === Xk ? void 0 : Xk.name) && void 0 !== Ck ? Ck : null, wk = (ik = Tk) && dk[ik] || null;
        var ik;
        if (this.setOwnsCrosshair(null !== wk), !this.element) return;
        const Gk = Sk.getHeldGunInaccuracy(),
          Vk = null !== Gk,
          Yk = null !== wk && !this.sniperOverlay && Sk.isCrosshairShown();
        if (Yk !== this.drawnVisible && (this.drawnVisible = Yk, this.element.style.display = Yk ? "block" : "none"), !Yk) return;
        const uk = Vk ? function(kk) {
            return "launcher" === kk || "melee" === kk || "throwable" === kk ? "none" : "shotgun" === kk ? "cone" : "offset"
          }(wk) : "none",
          Kk = null !== Gk && void 0 !== Gk ? Gk : 0;
        "cone" === uk ? this.drawCone(wk, this.coneRadiusVh(Kk, ek) * this.gapPerVh, kk) : (this.coneDrawn = !1, this.draw(wk, "none" === uk ? 2 : this.offsetGap(Kk)));
        const Qk = !Vk && this.mouseDown;
        Qk !== this.drawnPressed && (this.drawnPressed = Qk, this.element.classList.toggle("Pressed", Qk))
      }
      dispose() {
        for (const kk of this.tokens) Yk.k.unsubscribe(kk);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(kk, ek) {
        var Ck, Xk;
        kk !== this.drawnFamily ? (this.drawnFamily = kk, this.drawnGap = ek, this.element.innerHTML = function(kk, ek) {
          return `<svg viewBox="0 0 64 64">${ck[kk](ek).map(Ak).join("")}</svg>`
        }(kk, ek), this.shapes = Array.from(null !== (Ck = null === (Xk = this.element.firstElementChild) || void 0 === Xk ? void 0 : Xk.children) && void 0 !== Ck ? Ck : [])) : ek !== this.drawnGap && (this.drawnGap = ek, function(kk, ek, Ck) {
          const Xk = ck[ek](Ck);
          for (let Sk = 0; Sk < Xk.length; Sk++)
            for (const [ek, Ck] of Object.entries(Xk[Sk].attrs)) {
              const Xk = String(Ck);
              kk[Sk].getAttribute(ek) !== Xk && kk[Sk].setAttribute(ek, Xk)
            }
        }(this.shapes, kk, ek))
      }
      drawCone(kk, ek, Ck) {
        kk === this.drawnFamily && this.coneDrawn ? this.shownRadius += (ek - this.shownRadius) * (1 - Math.exp(-Ck / 80)) : this.shownRadius = ek, this.coneDrawn = !0, this.draw(kk, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(kk, ek) {
        if (!(ek > 0)) return 1;
        const Ck = kk * ik.b / 2;
        return Math.max(50 * Math.tan(Ck) / ek, 1)
      }
      offsetGap(kk) {
        const ek = 2 + ((0, Gk.e)(kk) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * ek) / 2)
      }
      setOwnsCrosshair(kk) {
        kk !== this.ownsCrosshair && (this.ownsCrosshair = kk, document.body.classList.toggle("FrontlineCustomCrosshair", kk))
      }
    }
    var Uk = Ck(1363),
      Rk = Ck.n(Uk),
      lk = Ck(43062),
      pk = Ck(7323),
      nk = Ck(1510),
      fk = Ck(1994),
      Zk = Ck(43072),
      ak = Ck(66610),
      qk = Ck(66247);
    const bk = "frontlineHudChanged",
      rk = "frontlineScoreboardChanged";
    class Mk {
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
      Rd(kk) {
        this.wire = kk, Yk.k.Xd(bk, kk, !0)
      }
      receiveScoreboard(kk) {
        const ek = "scoreboard" === kk[0] ? (0, qk.e)(kk[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: kk,
          endsAt: ek
        }, Yk.k.Xd(rk, this.scoreboard, !0)
      }
    }
    var jk = Ck(1402);
    const Lk = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function zk(kk) {
      let {
        className: ek,
        point: Ck
      } = kk;
      const [Xk, Sk, Tk, wk, ik, Gk] = Ck;
      return (0, jk.jsxs)("div", {
        className: Rk()(ek, `Owner-${Sk||"None"}`, `Leader-${wk||"None"}`, {
          Contested: ik,
          Here: Gk
        }),
        children: [(0, jk.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Xk
        }), (0, jk.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Tk}%`
          }
        })]
      })
    }
    const hk = (0, Sk.memo)((function(kk) {
        let {
          points: ek,
          markers: Ck
        } = kk;
        const {
          t: Xk
        } = (0, nk.D)();
        return ek ? (0, jk.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: ek.map((kk => {
            const [ek, , , , , , , Sk] = kk;
            return (0, jk.jsxs)("div", {
              ref: Ck.points.bindMarker(ek),
              className: "FrontlinePointMarker",
              children: [(0, jk.jsx)(zk, {
                className: "FrontlinePointMarkerTile",
                point: kk
              }), (0, jk.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Sk && (0, jk.jsx)("span", {
                  className: Rk()("FrontlinePointMarkerHomeTurf", `Team-${Sk}`),
                  children: Xk("frontlineHud:homeTurf", {
                    team: Xk(Lk[Sk])
                  })
                }), (0, jk.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, ek)
          }))
        }) : null
      })),
      Dk = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Ek = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function sk(kk) {
      let {
        hud: ek,
        crosshair: Ck,
        damage: Xk,
        markers: Sk
      } = kk;
      const Tk = (0, fk.i)(bk, ek.getWire()),
        wk = (0, fk.i)(rk, ek.getScoreboard());
      return (0, jk.jsxs)(jk.Fragment, {
        children: [(0, jk.jsx)(ak.c, {
          controller: Xk
        }), (0, jk.jsx)(hk, {
          points: "scoreboard" === wk.wire[0] ? wk.wire[6] : null,
          markers: Sk
        }), (0, jk.jsx)(tk, {
          view: wk
        }), (0, jk.jsx)("div", {
          className: "FrontlineReticle",
          ref: Ck.bindElement
        }), (0, jk.jsx)(lk.f, {
          children: (0, jk.jsx)(Ik, {
            wire: Tk
          })
        })]
      })
    }
    const Ik = (0, Sk.memo)((function(kk) {
        let {
          wire: ek
        } = kk;
        const {
          t: Ck
        } = (0, nk.D)();
        if ("capture" === ek[0]) {
          const [, kk, Xk, Sk, Tk, wk, ik] = ek, Gk = Math.round(Sk / 100 * 24);
          return (0, jk.jsxs)("div", {
            className: Rk()("FrontlinePlate", `Status-${Xk}`, `Leader-${Tk||"None"}`),
            children: [(0, jk.jsx)(mk, {}), (0, jk.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, jk.jsx)("span", {
                className: "FrontlineObjective",
                children: kk
              }), (0, jk.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, jk.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Ck("frontlineHud:objective", {
                    point: kk,
                    friendly: wk,
                    enemy: ik
                  })
                }), (0, jk.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Ck(Dk[Xk])
                })]
              }), (0, jk.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Sk).padStart(3, "0"), (0, jk.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, jk.jsx)(Hk, {
              segments: 24,
              lit: Gk
            })]
          })
        }
        if ("alert" === ek[0]) {
          const [, kk, Xk, Sk] = ek;
          return (0, jk.jsxs)("div", {
            className: Rk()("FrontlinePlate", "FrontlineAlert", `Tone-${Sk}`),
            children: [(0, jk.jsx)(mk, {}), (0, jk.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Ck(Ek[kk])
            }), (0, jk.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Xk
            })]
          })
        }
        return null
      })),
      tk = (0, Sk.memo)((function(kk) {
        let {
          view: ek
        } = kk;
        const {
          t: Ck
        } = (0, nk.D)(), Xk = (0, Sk.useRef)(null), Tk = function(kk, ek) {
          const [Ck, Xk] = (0, Sk.useState)(!1);
          return (0, Sk.useLayoutEffect)((() => {
            const ek = kk.current;
            if (!ek) return;
            const Ck = document.querySelector(pk.v),
              Sk = document.querySelector(`.${pk.x}`),
              Tk = () => {
                var kk;
                const Tk = ek.querySelector(".FrontlineTeamTrack"),
                  wk = (0, Vk.getRemInPx)(),
                  ik = ek.getBoundingClientRect().width - 2 * (null !== (kk = null === Tk || void 0 === Tk ? void 0 : Tk.getBoundingClientRect().width) && void 0 !== kk ? kk : 0),
                  Gk = window.innerWidth / 2,
                  Yk = Ck ? Ck.getBoundingClientRect().right : 0,
                  dk = Sk ? Sk.getBoundingClientRect().left : window.innerWidth,
                  uk = Math.min(Gk - Yk, dk - Gk) - pk.r - ik / 2,
                  Kk = uk < 6 * wk,
                  Qk = Kk ? (window.innerWidth - ik) / 2 - pk.r : uk;
                ek.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Qk,14*wk)))}px`), Xk(Kk)
              };
            Tk();
            const wk = new ResizeObserver(Tk);
            for (const kk of [ek, Ck, Sk]) kk && wk.observe(kk);
            return window.addEventListener("resize", Tk), () => {
              wk.disconnect(), window.removeEventListener("resize", Tk)
            }
          }), [kk, ek]), Ck
        }(Xk, "scoreboard" === ek.wire[0]);
        if ("scoreboard" !== ek.wire[0]) return null;
        const [, wk, ik, Gk, Yk, , dk] = ek.wire, uk = "Red" === wk ? "Blue" : "Red";
        return (0, jk.jsxs)("div", {
          className: Rk()("FrontlineScoreboardContainer", {
            Below: Tk
          }),
          children: [(0, jk.jsxs)("div", {
            ref: Xk,
            className: "FrontlineScoreboard",
            children: [(0, jk.jsx)(mk, {}), (0, jk.jsx)(Wk, {
              team: wk,
              tickets: ik,
              goal: Yk,
              side: "Friendly"
            }), (0, jk.jsx)("div", {
              className: "FrontlinePoints",
              children: dk.map((kk => (0, jk.jsx)(zk, {
                className: "FrontlinePoint",
                point: kk
              }, kk[0])))
            }), (0, jk.jsx)(Wk, {
              team: uk,
              tickets: Gk,
              goal: Yk,
              side: "Enemy"
            })]
          }), (0, jk.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, jk.jsx)(vk, {
              endsAt: ek.endsAt
            }), (0, jk.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Ck("frontlineHud:ticketGoal", {
                goal: Yk
              })
            })]
          })]
        })
      }));

    function Wk(kk) {
      let {
        team: ek,
        tickets: Ck,
        goal: Xk,
        side: Sk
      } = kk;
      const {
        t: Tk
      } = (0, nk.D)(), wk = String(Ck).padStart(3, "0"), ik = wk.search(/[1-9]/), Gk = -1 === ik ? wk : wk.slice(0, ik), Vk = Math.min(20, Math.floor(Ck / Xk * 20));
      return (0, jk.jsxs)("div", {
        className: Rk()("FrontlineTeamScore", Sk, `Team-${ek}`),
        children: [(0, jk.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, jk.jsx)("span", {
            className: "Lead",
            children: Gk
          }), -1 !== ik && wk.slice(ik)]
        }), (0, jk.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, jk.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Tk(Lk[ek])
          }), (0, jk.jsx)(Hk, {
            segments: 20,
            lit: Vk
          })]
        })]
      })
    }

    function Hk(kk) {
      let {
        segments: ek,
        lit: Ck
      } = kk;
      return (0, jk.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: ek
        }, ((kk, ek) => (0, jk.jsx)("i", {
          className: Rk()({
            Lit: ek < Ck
          })
        }, ek)))
      })
    }

    function vk(kk) {
      let {
        endsAt: ek
      } = kk;
      const Ck = (0, Zk.g)(ek);
      return (0, jk.jsx)("div", {
        className: Rk()("FrontlineClock", {
          Urgent: Ck <= 60
        }),
        children: (0, Zk.c)(Ck)
      })
    }

    function mk() {
      return (0, jk.jsxs)(jk.Fragment, {
        children: [(0, jk.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, jk.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Ok = Ck(66617);
    class gk {
      constructor(kk) {
        this.hud = kk, this.points = new Ok.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(kk, ek) {
        this.points.setRender(kk);
        const Ck = this.hud.getScoreboard().wire;
        if ("scoreboard" === Ck[0] && this.points.hasMarkers())
          for (const [Xk, , , , , , Sk] of Ck[6]) Sk && this.points.update(Xk, Sk[0], Sk[1] + 2.5, Sk[2], ek)
      }
    }
    var Nk = Ck(10293),
      Bk = Ck(1852);
    const Fk = "frontlineRoundEndChanged";
    class ke {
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
      Rd(kk) {
        const ek = "roundEnd" === kk[0] ? performance.now() + kk[5] : 0;
        this.view = {
          wire: kk,
          key: this.view.key + 1,
          endsAt: ek
        }, Yk.k.Xd(Fk, this.view, !0)
      }
    }
    var ee = Ck(4247);
    const Ce = (0, Sk.lazy)((() => (0, Bk.c)(Promise.all([Ck.e(326), Ck.e(293)]).then((() => Ck(68945))), (kk => kk.FrontlineMvpLineup)))),
      Xe = [4800, 4e3, 3200],
      Se = [1, 0, 2],
      oe = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Te = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function we(kk) {
      let {
        controller: ek
      } = kk;
      const Ck = (0, fk.i)(Fk, ek.getView()),
        Xk = (0, Zk.e)(Ck.endsAt);
      return "roundEnd" !== Ck.wire[0] || 1e3 * Xk < -2e3 ? null : (0, jk.jsx)(ie, {
        wire: Ck.wire,
        secondsLeft: Math.max(0, Math.ceil(Xk))
      }, Ck.key)
    }
    const ie = (0, Sk.memo)((function(kk) {
      let {
        wire: ek,
        secondsLeft: Ck
      } = kk;
      const {
        t: Tk
      } = (0, nk.D)();
      (0, Sk.useEffect)((() => (0, ee.e)()), []);
      const [, wk, ik, Gk, Vk, , Yk, dk] = ek, uk = (0, Sk.useMemo)((() => Se.filter((kk => kk < dk.length))), [dk]), Kk = (0, Sk.useMemo)((() => uk.map((kk => {
        const [, , , , , ek, Ck] = dk[kk];
        return {
          cosmetics: Xk.map(((kk, Ck) => [kk, ek[Ck]])),
          size: 0 === kk ? 1.15 : .85,
          heldGun: {
            name: Ck,
            aimed: 0 === kk
          },
          showAfterMs: Xe[kk]
        }
      }))), [dk, uk]);
      return (0, jk.jsxs)("div", {
        className: Rk()("FrontlineRoundEnd", `Result-${wk}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, jk.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, jk.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, jk.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, jk.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, jk.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Qk = Tk(oe[wk]), /\p{Script=Arabic}/u.test(Qk) ? [Qk] : (0, Nk.e)(Qk)).map(((kk, ek) => (0, jk.jsx)("span", {
              style: {
                "--letter": ek
              },
              children: kk
            }, ek)))]
          }), (0, jk.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [ik && "victory" === wk && (0, jk.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Tk("frontlineRoundEnd:comeback")
            }), (0, jk.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, jk.jsx)("b", {
                className: "Friendly",
                children: Gk
              }), " \u2013 ", (0, jk.jsx)("b", {
                className: "Enemy",
                children: Vk
              })]
            })]
          })]
        }), uk.length > 0 && (0, jk.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": uk.length
          },
          children: [(0, jk.jsx)(Sk.Suspense, {
            fallback: null,
            children: (0, jk.jsx)(Ce, {
              className: "FrontlineRoundEndLineup",
              players: Kk
            })
          }), uk.map((kk => (0, jk.jsx)(Ge, {
            mvp: dk[kk],
            place: kk
          }, kk)))]
        }), (0, jk.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Tk("frontlineRoundEnd:nextFront", {
            map: Yk,
            seconds: String(Ck)
          })
        })]
      });
      var Qk
    }));

    function Ge(kk) {
      let {
        mvp: ek,
        place: Ck
      } = kk;
      const {
        t: Xk
      } = (0, nk.D)(), [Sk, Tk, wk, ik, Gk] = ek, [Vk, Yk] = Xk(function(kk, ek) {
        return 1 === ek && "damage" !== kk ? `frontlineRoundEnd:${kk}One` : `frontlineRoundEnd:${kk}`
      }(wk, ik), {
        name: "\0",
        count: ik.toLocaleString()
      }).split("\0");
      return (0, jk.jsxs)("div", {
        className: Rk()("FrontlineMvpCard", `Place-${Ck+1}`, `Team-${Tk}`),
        style: {
          "--revealMs": `${Xe[Ck]}ms`
        },
        children: [(0, jk.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, jk.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, jk.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Xk(Te[Ck])
        }), (0, jk.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Vk, (0, jk.jsx)("span", {
            className: "FrontlineMvpName",
            children: Sk
          }), Yk]
        }), (0, jk.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Gk
        })]
      })
    }
    const Ve = function(kk, ek, Ck, Xk) {
      let {
        localPlayerId: ik
      } = Xk;
      const Gk = new Mk,
        Vk = new ke;
      let Yk = null,
        dk = null,
        uk = null,
        Kk = null,
        Qk = null,
        Jk = [!1, !1];
      const Pk = () => {
        var kk, ek;
        const [Ck, Xk] = Jk;
        null === (kk = dk) || void 0 === kk || kk.HZ(!Ck), null === (ek = uk) || void 0 === ek || ek.HZ(!Xk)
      };
      return {
        onCreate: kk => {
          Yk = kk, dk = new yk(kk, ik), uk = new wk.d(kk, ik), Kk = new gk(Gk), Pk(), Qk = (0, Tk.P)((0, Sk.createElement)(Sk.Fragment, null, (0, Sk.createElement)(sk, {
            hud: Gk,
            crosshair: dk,
            damage: uk,
            markers: Kk
          }), (0, Sk.createElement)(we, {
            controller: Vk
          })))
        },
        onClose: () => {
          var kk, ek, Ck, Xk;
          null === (kk = Qk) || void 0 === kk || kk(), null === (ek = dk) || void 0 === ek || ek.dispose(), dk = null, null === (Ck = uk) || void 0 === Ck || Ck.dispose(), uk = null, null === (Xk = Kk) || void 0 === Xk || Xk.points.dispose(), Kk = null, Yk = null
        },
        onAfterRender: (kk, ek) => {
          var Ck, Xk, Sk, Tk, wk;
          null === (Ck = dk) || void 0 === Ck || Ck.frame(kk, ek.tanHalfFovY), null === (Xk = uk) || void 0 === Xk || Xk.frame(ek.cameraHeading), null === (Sk = Kk) || void 0 === Sk || Sk.frame(ek, null !== (Tk = null === (wk = Yk) || void 0 === wk ? void 0 : wk.getPositionView(ik)) && void 0 !== Tk ? Tk : null)
        },
        onReceivedMessageFromServer: (kk, ek) => {
          "frontlineHud" === kk ? Gk.Rd(ek) : "frontlineScoreboard" === kk ? Gk.receiveScoreboard(ek) : "frontlineRoundEnd" === kk ? Vk.Rd(ek) : "frontlinePrefs" === kk && (Jk = ek, Pk())
        }
      }
    }
  },
  66610: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(1402);
    const Tk = (0, Xk.memo)((function(kk) {
      let {
        controller: ek
      } = kk;
      return (0, Sk.jsxs)("div", {
        className: "DamageFeedback",
        ref: ek.bindElement,
        children: [(0, Sk.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Sk.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Sk.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66602: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk
    });
    var Xk = Ck(4769),
      Sk = Ck(26);
    const Tk = "DamageFeedbackArcsShown",
      wk = "DamageFeedbackLowShown",
      ik = .45,
      Gk = .2;
    class Vk {
      constructor(kk, ek) {
        let {
          arcs: Ck = !0,
          edgeGlow: Xk = !0,
          lowHealthShade: Tk = !0,
          enabled: wk = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = kk, this.localPlayerId = ek, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.zT = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = kk => {
          var ek, Ck;
          this.clearHits(), this.root = kk, this.lowLayer = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackLow")) && void 0 !== ek ? ek : null, this.arcLayer = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackArcs")) && void 0 !== Ck ? Ck : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Ck,
          edgeGlow: Xk,
          lowHealthShade: Tk
        }, this.enabled = wk, this.token = Sk.k.subscribe("damagedByOtherPlayer", (kk => {
          let {
            direction: ek,
            MT: Ck
          } = kk;
          this.onHurt(ek, Ck)
        })), this.syncHealth(), this.showBodyClasses()
      }
      HZ(kk) {
        kk !== this.enabled && (this.enabled = kk, this.showBodyClasses(), kk || this.clearHits(), this.showRoot())
      }
      frame(kk) {
        this.syncHealth(), this.cameraHeading = kk;
        for (const ek of this.arcs) this.drawArcAngle(ek)
      }
      dispose() {
        Sk.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Tk, wk)
      }
      showBodyClasses() {
        document.body.classList.toggle(Tk, this.enabled && this.parts.arcs), document.body.classList.toggle(wk, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var kk;
        const ek = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Ck = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.watchingId) && void 0 !== kk ? kk : null;
        Ck !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Ck);
        const Sk = (0, Xk.i)(ek, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Tk = (0, Xk.i)(ek, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          wk = (0, Xk.i)(ek, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Sk, this.readHealth) && Object.is(Tk, this.readShield) && Object.is(wk, this.readMaxHealth)) return;
        if (this.readHealth = Sk, this.readShield = Tk, this.readMaxHealth = wk, null === Sk || void 0 === Sk || !wk) return this.lastHealthPool = null, this.maxHealth = null, this.zT = 1, this.dead = !1, void this.drawLow();
        const ik = Sk + (null !== Tk && void 0 !== Tk ? Tk : 0);
        if (null !== this.lastHealthPool && ik < this.lastHealthPool) {
          const kk = performance.now(),
            ek = (this.lastHealthPool - ik) / wk;
          this.lastDrop = kk - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ek,
            at: this.lastDrop.at
          } : {
            frac: ek,
            at: kk
          }
        }
        this.dead = Sk <= 0, this.dead && this.clearHits(), this.lastHealthPool = ik, this.maxHealth = wk, this.zT = Sk > 0 ? Sk / wk : 1, this.drawLow()
      }
      onHurt(kk, ek) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Ck = Math.min(1, this.takeDamageFrac(ek) / .3);
        null !== kk && this.parts.arcs && this.showArc(kk, Ck), this.parts.edgeGlow && this.flashEdge(null === kk ? null : kk - this.cameraHeading, .4 + .6 * Ck)
      }
      takeDamageFrac(kk) {
        if (void 0 !== kk && this.maxHealth) return kk / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ek
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ek
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const kk = dk((ik - this.zT) / .25),
          ek = dk((Gk - this.zT) / .15000000000000002),
          Ck = this.zT < ik;
        this.lowLayer.classList.toggle("Active", Ck), this.lowLayer.classList.toggle("Critical", this.zT < Gk), this.lowLayer.style.opacity = String(Ck ? .55 + .3 * kk + .15 * ek : 0)
      }
      showArc(kk, ek) {
        var Ck, Xk;
        if (!this.arcLayer) return;
        let Sk = this.arcs.find((ek => Yk(ek.direction, kk) < .6));
        if (!Sk) {
          const ek = document.createElement("div");
          ek.className = "DamageFeedbackArc", ek.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ek), Sk = {
            element: ek,
            direction: kk,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Sk)
        }
        Sk.direction = kk, this.drawArcAngle(Sk);
        const Tk = Sk.fade ? Number(getComputedStyle(Sk.element).opacity) : 0;
        null === (Ck = Sk.fade) || void 0 === Ck || Ck.cancel(), null === (Xk = Sk.pop) || void 0 === Xk || Xk.cancel(), Sk.element.style.opacity = "1";
        const wk = Sk.element.animate([{
          opacity: Tk
        }, {
          opacity: 1
        }], 144);
        Sk.fade = wk, Sk.pop = Sk.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ek
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const ik = Sk;
        wk.onfinish = () => {
          if (ik.fade !== wk) return;
          const kk = ik.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          kk.startTime = wk.startTime, ik.fade = kk, kk.onfinish = () => {
            ik.fade === kk && (ik.element.remove(), uk(this.arcs, ik))
          }
        }
      }
      drawArcAngle(kk) {
        const ek = kk.direction - this.cameraHeading;
        (null === kk.drawnAngle || Math.abs(ek - kk.drawnAngle) > .005) && (kk.drawnAngle = ek, kk.element.style.rotate = `${ek}rad`)
      }
      flashEdge(kk, ek) {
        var Ck, Xk, Sk;
        if (!this.root) return;
        let Tk = this.flashes.find((ek => null === ek.angle || null === kk ? ek.angle === kk : Yk(ek.angle, kk) < .5));
        if (!Tk) {
          const ek = document.createElement("div");
          ek.className = "DamageFeedbackFlash";
          const Ck = ek.appendChild(document.createElement("div"));
          Ck.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ek, this.arcLayer), Tk = {
            element: ek,
            glow: Ck,
            angle: kk,
            level: 0,
            animation: null
          }, this.flashes.push(Tk)
        }
        const wk = null === (Ck = Tk.animation) || void 0 === Ck || null === (Xk = Ck.effect) || void 0 === Xk ? void 0 : Xk.getComputedTiming().progress,
          ik = null === wk || void 0 === wk ? 0 : Tk.level * (1 - wk);
        Tk.level = Math.min(1, Math.max(ek, ik + .6 * ek)), Tk.angle = kk;
        const {
          x: Gk,
          y: Vk,
          rx: dk,
          ry: Kk
        } = function(kk, ek) {
          const Ck = window.innerWidth,
            Xk = window.innerHeight;
          if (null === kk) return {
            x: Ck / 2,
            y: Xk / 2,
            rx: 0,
            ry: 0
          };
          const Sk = Math.sin(kk),
            Tk = -Math.cos(kk),
            wk = Ck / 2 / Math.max(1e-6, Math.abs(Sk)),
            ik = Xk / 2 / Math.max(1e-6, Math.abs(Tk)),
            Gk = Math.min(wk, ik),
            Vk = Math.round(Ck / 2 + Sk * Gk),
            Yk = Math.round(Xk / 2 + Tk * Gk),
            dk = Xk / 100 * (.85 + .25 * ek),
            uk = wk <= ik,
            Kk = Math.round((uk ? 30 : 74) * dk),
            Qk = Math.round((uk ? 58 : 26) * dk);
          return {
            x: Vk,
            y: Yk,
            rx: Kk,
            ry: Qk
          }
        }(kk, Tk.level), {
          style: Qk
        } = Tk.glow;
        Tk.glow.classList.toggle("Everywhere", null === kk), Qk.setProperty("--glowX", `${Gk}px`), Qk.setProperty("--glowY", `${Vk}px`), Qk.setProperty("--glowRx", `${dk}px`), Qk.setProperty("--glowRy", `${Kk}px`), Tk.element.style.transformOrigin = `${Gk}px ${Vk}px`, null === (Sk = Tk.animation) || void 0 === Sk || Sk.cancel();
        const Jk = Tk.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Tk.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Tk.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Tk.level
        });
        Tk.animation = Jk;
        const Pk = Tk;
        Jk.onfinish = () => {
          Pk.animation === Jk && (Pk.element.remove(), uk(this.flashes, Pk))
        }
      }
      clearHits() {
        for (const Xk of this.arcs) {
          var kk, ek;
          null === (kk = Xk.fade) || void 0 === kk || kk.cancel(), Xk.fade = null, null === (ek = Xk.pop) || void 0 === ek || ek.cancel(), Xk.element.remove()
        }
        this.arcs.length = 0;
        for (const Xk of this.flashes) {
          var Ck;
          null === (Ck = Xk.animation) || void 0 === Ck || Ck.cancel(), Xk.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Yk(kk, ek) {
      return Math.abs(Math.atan2(Math.sin(kk - ek), Math.cos(kk - ek)))
    }

    function dk(kk) {
      return Math.max(0, Math.min(1, kk))
    }

    function uk(kk, ek) {
      const Ck = kk.indexOf(ek); - 1 !== Ck && kk.splice(Ck, 1)
    }
  },
  10293: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    const Xk = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Sk(kk) {
      return null === Xk ? Array.from(kk) : Array.from(Xk.segment(kk), (kk => {
        let {
          segment: ek
        } = kk;
        return ek
      }))
    }
  },
  66359: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => Tk
    });
    const Xk = new WeakMap;

    function Sk(kk) {
      let ek = Xk.get(kk);
      return ek || (ek = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, Xk.set(kk, ek)), ek
    }

    function Tk(kk, ek) {
      const Ck = Sk(kk);
      Ck.hidden !== ek && (Ck.hidden = ek, kk.hidden = ek)
    }

    function wk(kk, ek, Ck) {
      const Xk = Sk(kk);
      Xk.x === ek && Xk.y === Ck || (Xk.x = ek, Xk.y = Ck, kk.style.translate = `${ek}vw ${Ck}vh`)
    }
  },
  10709: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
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