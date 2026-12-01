export const id = 19;
export const ids = [19, 33];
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
  38899: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    const pr = [{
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

    function sr(rr, Lr, tr) {
      const sr = Math.abs(rr - Lr),
        Kr = Date.now() - tr;
      for (const Cr of pr)
        if (rr < Cr.maxDist) return sr >= Cr.hardUpdateDist || Kr > Cr.timeBetweenSoftChecks && sr >= Cr.softUpdateDist;
      return !1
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
  41681: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    const pr = 1e3;

    function sr(rr, Lr) {
      const tr = performance.now() + rr;
      return 0 !== Lr && Math.abs(tr - Lr) < pr ? Lr : tr
    }
  },
  41949: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr
    });
    var pr = tr(38899),
      sr = tr(1317),
      Kr = tr(1389),
      Cr = tr(40768),
      br = tr(40825);
    class kr {
      constructor(rr, Lr) {
        var tr;
        this.classes = rr, this.distanceKey = Lr, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.oB = !1, this.vx = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.vx), null === (tr = window.visualViewport) || void 0 === tr || tr.addEventListener("resize", this.vx)
      }
      bindMarker(rr) {
        const Lr = this.refs.get(rr);
        if (Lr) return Lr;
        const tr = Lr => {
          var pr;
          null === (pr = this.markers.get(rr)) || void 0 === pr || pr.stopObserving(), this.markers.delete(rr), Lr && !this.oB ? (this.markers.set(rr, this.mount(Lr)), this.refs.set(rr, tr)) : this.refs.delete(rr)
        };
        return this.refs.set(rr, tr), tr
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(rr) {
        this.render = rr
      }
      update(rr, Lr, tr, pr, sr) {
        const Kr = this.markers.get(rr);
        Kr && (Kr.target ??= [0, 0, 0], Kr.target[0] = Lr, Kr.target[1] = tr, Kr.target[2] = pr, this.place(Kr), this.qK(Kr, sr && Math.hypot(Lr - sr[0], tr - sr[1], pr - sr[2])))
      }
      dispose() {
        var rr;
        this.oB = !0, window.removeEventListener("resize", this.vx), null === (rr = window.visualViewport) || void 0 === rr || rr.removeEventListener("resize", this.vx);
        for (const Lr of this.markers.values()) Lr.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(rr) {
        const {
          render: Lr,
          viewport: tr
        } = this;
        if (!Lr || !rr.target) return;
        const pr = (50 - Lr.screenBandPct.y) / 100 * tr.height,
          sr = {
            x: rr.halfSize.width + 8,
            top: rr.halfSize.height + 8,
            bottom: rr.halfSize.height + rr.labelsBelow + pr
          },
          Kr = Lr.projectWorldPosToViewport(rr.target),
          kr = null !== Kr && void 0 !== Kr ? Kr : Lr.projectWorldPosToScreenPos(rr.target),
          Sr = (0, br.e)({
            x: kr.x,
            y: kr.y,
            text: Kr
          }, sr, tr);
        (0, Cr.b)(rr.root, Math.round(100 * Sr.x) / 100, Math.round(100 * Sr.y) / 100)
      }
      qK(rr, Lr) {
        if (null === Lr) return void(null !== rr.metres && (rr.metres = null, rr.distance.textContent = ""));
        const tr = Date.now();
        (null === rr.metres || (0, pr.c)(Lr, rr.metres, rr.metresShownAt)) && (rr.metres = Math.round(Lr), rr.metresShownAt = tr, rr.distance.textContent = (0, sr.v)(Kr.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(rr.metres)
        }))
      }
      mount(rr) {
        const Lr = {
            root: rr,
            distance: rr.querySelector(`.${this.classes.distance}`),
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
          tr = rr.querySelector(`.${this.classes.labels}`),
          pr = new ResizeObserver((() => {
            Lr.halfSize = {
              width: Math.max(rr.offsetWidth, tr.offsetWidth) / 2,
              height: rr.offsetHeight / 2
            }, Lr.labelsBelow = tr.offsetTop + tr.offsetHeight - rr.offsetHeight, this.place(Lr)
          }));
        return pr.observe(rr, {
          box: "border-box"
        }), pr.observe(tr, {
          box: "border-box"
        }), Lr.stopObserving = () => {
          pr.disconnect()
        }, Lr
      }
    }
  },
  41932: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => RL
    });
    const pr = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var sr = tr(72),
      Kr = tr(3672),
      Cr = tr(41937),
      br = tr(39212),
      kr = tr(38874),
      Sr = tr(1995),
      Rr = tr(33);
    const Nr = {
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
    const yr = 32;

    function qr(rr, Lr, tr, pr) {
      return {
        tag: "line",
        attrs: {
          x1: rr,
          y1: Lr,
          x2: tr,
          y2: pr,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Br(rr) {
      return {
        tag: "circle",
        attrs: {
          cx: yr,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yr,
          r: rr,
          class: "Fill"
        }
      }
    }

    function ar(rr, Lr) {
      return {
        tag: "path",
        attrs: {
          d: rr,
          "stroke-width": Lr
        }
      }
    }

    function er(rr, Lr, tr) {
      return {
        tag: "circle",
        attrs: {
          cx: yr,
          cy: yr,
          r: rr,
          "stroke-width": Lr,
          class: tr
        }
      }
    }

    function Zr(rr, Lr, tr) {
      return {
        tag: "text",
        attrs: {
          x: rr,
          y: Lr,
          class: "Fill Label"
        },
        text: tr
      }
    }
    const vr = {
      pistol: rr => [qr(yr, yr - rr - 5, yr, yr - rr), qr(yr - rr - 5, yr, yr - rr, yr), qr(yr + rr, yr, yr + rr + 5, yr), Br(1.4)],
      rifle: rr => [qr(yr, yr - rr - 8, yr, yr - rr), qr(yr, yr + rr, yr, yr + rr + 8), qr(yr - rr - 8, yr, yr - rr, yr), qr(yr + rr, yr, yr + rr + 8, yr), Br(1)],
      smg: rr => {
        const Lr = Math.PI / 2,
          tr = [];
        for (let Cr = 0; Cr < 4; Cr++) tr.push((sr = Cr * Lr + .35, Kr = (Cr + 1) * Lr - .35, ar(`M${yr+(pr=6+rr)*Math.cos(sr)} ${yr+pr*Math.sin(sr)} A${pr} ${pr} 0 0 1 ${yr+pr*Math.cos(Kr)} ${yr+pr*Math.sin(Kr)}`, 2)));
        var pr, sr, Kr;
        return [...tr, Br(1.4)]
      },
      shotgun: rr => [er(rr, 3, "Ring Outline"), er(rr, 1.5, "Ring")],
      marksman: rr => [ar(`M${26-rr/2} ${39+rr/2} L32 33 L${38+rr/2} ${39+rr/2}`, 2), qr(14 - rr, yr, 24 - rr, yr, 1.5), qr(40 + rr, yr, 50 + rr, yr, 1.5), qr(14 - rr, 30, 14 - rr, 34, 1.5), qr(50 + rr, 30, 50 + rr, 34, 1.5)],
      machineGun: rr => {
        const Lr = 10 + rr,
          tr = [];
        for (const [pr, sr] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) tr.push(ar(`M${yr+pr*Lr} ${yr+sr*(Lr-5)} L${yr+pr*Lr} ${yr+sr*Lr} L${yr+pr*(Lr-5)} ${yr+sr*Lr}`, 2));
        return [...tr, qr(yr, 28, yr, 36, 1.5), qr(28, yr, 36, yr, 1.5)]
      },
      launcher: () => [qr(14, 30, 50, 30, 1.5), qr(yr, 24, yr, 52, 1.5), qr(28, 38, 36, 38, 1.5), qr(29, 44, 35, 44, 1.5), qr(30, 50, 34, 50, 1.5), Zr(38, 40, "100"), Zr(37, 46, "200"), Br(1.4, 30)],
      melee: () => [ar("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Br(1.2)],
      throwable: () => [Br(1.6)]
    };

    function wr(rr) {
      let {
        tag: Lr,
        attrs: tr,
        text: pr
      } = rr, sr = `<${Lr}`;
      for (const [Kr, Cr] of Object.entries(tr)) sr += ` ${Kr}="${Cr}"`;
      return void 0 === pr ? `${sr}/>` : `${sr}>${pr}</${Lr}>`
    }
    class xr {
      constructor(rr, Lr) {
        this.api = rr, this.localPlayerId = Lr, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = rr => {
          this.element = rr, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, rr && !this.enabled && (rr.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Sr.getRemInPx)()))
        }, this.tokens = [Rr.l.subscribe("aimingOverlay", (rr => {
          this.sniperOverlay = "sniper" === rr
        })), Rr.l.subscribe("mouseState", (rr => {
          let {
            isDown: Lr
          } = rr;
          this.mouseDown = Lr
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      UH(rr) {
        rr !== this.enabled && (this.enabled = rr, this.drawnVisible = null, rr || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(rr, Lr) {
        var tr, pr;
        if (!this.enabled) return;
        const {
          api: sr
        } = this, Kr = sr.isAlive(this.localPlayerId) && null !== (tr = null === (pr = sr.csr(this.localPlayerId)) || void 0 === pr ? void 0 : pr.name) && void 0 !== tr ? tr : null, Cr = (br = Kr) && Nr[br] || null;
        var br;
        if (this.setOwnsCrosshair(null !== Cr), !this.element) return;
        const kr = sr.getHeldGunInaccuracy(),
          Sr = null !== kr,
          Rr = null !== Cr && !this.sniperOverlay && sr.isCrosshairShown();
        if (Rr !== this.drawnVisible && (this.drawnVisible = Rr, this.element.style.display = Rr ? "block" : "none"), !Rr) return;
        const yr = Sr ? function(rr) {
            return "launcher" === rr || "melee" === rr || "throwable" === rr ? "none" : "shotgun" === rr ? "cone" : "offset"
          }(Cr) : "none",
          qr = null !== kr && void 0 !== kr ? kr : 0;
        "cone" === yr ? this.drawCone(Cr, this.coneRadiusVh(qr, Lr) * this.gapPerVh, rr) : (this.coneDrawn = !1, this.draw(Cr, "none" === yr ? 2 : this.offsetGap(qr)));
        const Br = !Sr && this.mouseDown;
        Br !== this.drawnPressed && (this.drawnPressed = Br, this.element.classList.toggle("Pressed", Br))
      }
      dispose() {
        for (const rr of this.tokens) Rr.l.unsubscribe(rr);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(rr, Lr) {
        var tr, pr;
        rr !== this.drawnFamily ? (this.drawnFamily = rr, this.drawnGap = Lr, this.element.innerHTML = function(rr, Lr) {
          return `<svg viewBox="0 0 64 64">${vr[rr](Lr).map(wr).join("")}</svg>`
        }(rr, Lr), this.shapes = Array.from(null !== (tr = null === (pr = this.element.firstElementChild) || void 0 === pr ? void 0 : pr.children) && void 0 !== tr ? tr : [])) : Lr !== this.drawnGap && (this.drawnGap = Lr, function(rr, Lr, tr) {
          const pr = vr[Lr](tr);
          for (let sr = 0; sr < pr.length; sr++)
            for (const [Lr, tr] of Object.entries(pr[sr].attrs)) {
              const pr = String(tr);
              rr[sr].getAttribute(Lr) !== pr && rr[sr].setAttribute(Lr, pr)
            }
        }(this.shapes, rr, Lr))
      }
      drawCone(rr, Lr, tr) {
        rr === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Lr - this.shownRadius) * (1 - Math.exp(-tr / 80)) : this.shownRadius = Lr, this.coneDrawn = !0, this.draw(rr, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(rr, Lr) {
        if (!(Lr > 0)) return 1;
        const tr = rr * br.i / 2;
        return Math.max(50 * Math.tan(tr) / Lr, 1)
      }
      offsetGap(rr) {
        const Lr = 2 + ((0, kr.h)(rr) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Lr) / 2)
      }
      setOwnsCrosshair(rr) {
        rr !== this.ownsCrosshair && (this.ownsCrosshair = rr, document.body.classList.toggle("FrontlineCustomCrosshair", rr))
      }
    }
    var jr = tr(1218),
      gr = tr.n(jr),
      cr = tr(38839),
      lr = tr(36100),
      fr = tr(2441),
      ur = tr(1317),
      Hr = tr(1669),
      Er = tr(38865),
      Yr = tr(41940),
      Fr = tr(41681);
    const ir = "frontlineHudChanged",
      nr = "frontlineScoreboardChanged";
    class Dr {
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
      WN(rr) {
        this.wire = rr, Rr.l.qN(ir, rr, !0)
      }
      receiveScoreboard(rr) {
        const Lr = "scoreboard" === rr[0] ? (0, Fr.c)(rr[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: rr,
          endsAt: Lr
        }, Rr.l.qN(nr, this.scoreboard, !0)
      }
    }
    var Tr = tr(1423);
    const Jr = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Wr(rr) {
      let {
        className: Lr,
        point: tr
      } = rr;
      const [pr, sr, Kr, Cr, br, kr] = tr;
      return (0, Tr.jsxs)("div", {
        className: gr()(Lr, `Owner-${sr||"None"}`, `Leader-${Cr||"None"}`, {
          Contested: br,
          Here: kr
        }),
        children: [(0, Tr.jsx)("span", {
          className: "FrontlinePointLetter",
          children: pr
        }), (0, Tr.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Kr}%`
          }
        })]
      })
    }
    const Pr = (0, sr.memo)((function(rr) {
        let {
          points: Lr,
          markers: tr
        } = rr;
        const {
          t: pr
        } = (0, ur.z)();
        return Lr ? (0, Tr.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Lr.map((rr => {
            const [Lr, , , , , , , sr] = rr;
            return (0, Tr.jsxs)("div", {
              ref: tr.points.bindMarker(Lr),
              className: "FrontlinePointMarker",
              children: [(0, Tr.jsx)(Wr, {
                className: "FrontlinePointMarkerTile",
                point: rr
              }), (0, Tr.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [sr && (0, Tr.jsx)("span", {
                  className: gr()("FrontlinePointMarkerHomeTurf", `Team-${sr}`),
                  children: pr("frontlineHud:homeTurf", {
                    team: pr(Jr[sr])
                  })
                }), (0, Tr.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Lr)
          }))
        }) : null
      })),
      or = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Or = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Ar(rr) {
      let {
        hud: Lr,
        crosshair: tr,
        damage: pr,
        markers: sr
      } = rr;
      const Kr = (0, Hr.g)(ir, Lr.getWire()),
        Cr = (0, Hr.g)(nr, Lr.getScoreboard());
      return (0, Tr.jsxs)(Tr.Fragment, {
        children: [(0, Tr.jsx)(Yr.b, {
          controller: pr
        }), (0, Tr.jsx)(Pr, {
          points: "scoreboard" === Cr.wire[0] ? Cr.wire[6] : null,
          markers: sr
        }), (0, Tr.jsx)(Ir, {
          view: Cr
        }), (0, Tr.jsx)("div", {
          className: "FrontlineReticle",
          ref: tr.bindElement
        }), (0, Tr.jsx)(cr.g, {
          children: (0, Tr.jsx)(dr, {
            wire: Kr
          })
        })]
      })
    }
    const dr = (0, sr.memo)((function(rr) {
        let {
          wire: Lr
        } = rr;
        const {
          t: tr
        } = (0, ur.z)();
        if ("capture" === Lr[0]) {
          const [, rr, pr, sr, Kr, Cr, br] = Lr, kr = Math.round(sr / 100 * 24);
          return (0, Tr.jsxs)("div", {
            className: gr()("FrontlinePlate", `Status-${pr}`, `Leader-${Kr||"None"}`),
            children: [(0, Tr.jsx)(mr, {}), (0, Tr.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Tr.jsx)("span", {
                className: "FrontlineObjective",
                children: rr
              }), (0, Tr.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Tr.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: tr("frontlineHud:objective", {
                    point: rr,
                    friendly: Cr,
                    enemy: br
                  })
                }), (0, Tr.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: tr(or[pr])
                })]
              }), (0, Tr.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(sr).padStart(3, "0"), (0, Tr.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Tr.jsx)(Mr, {
              segments: 24,
              lit: kr
            })]
          })
        }
        if ("alert" === Lr[0]) {
          const [, rr, pr, sr] = Lr;
          return (0, Tr.jsxs)("div", {
            className: gr()("FrontlinePlate", "FrontlineAlert", `Tone-${sr}`),
            children: [(0, Tr.jsx)(mr, {}), (0, Tr.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: tr(Or[rr])
            }), (0, Tr.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: pr
            })]
          })
        }
        return null
      })),
      Ir = (0, sr.memo)((function(rr) {
        let {
          view: Lr
        } = rr;
        const {
          t: tr
        } = (0, ur.z)(), pr = (0, sr.useRef)(null), Kr = function(rr, Lr) {
          const [tr, pr] = (0, sr.useState)(!1);
          return (0, sr.useLayoutEffect)((() => {
            const Lr = rr.current;
            if (!Lr) return;
            const tr = document.querySelector(`.${lr.g}`),
              sr = document.querySelector(`.${lr.i}`),
              Kr = () => {
                var rr;
                const Kr = Lr.querySelector(".FrontlineTeamTrack"),
                  Cr = (0, Sr.getRemInPx)(),
                  br = Lr.getBoundingClientRect().width - 2 * (null !== (rr = null === Kr || void 0 === Kr ? void 0 : Kr.getBoundingClientRect().width) && void 0 !== rr ? rr : 0),
                  kr = window.innerWidth / 2,
                  Rr = tr ? tr.getBoundingClientRect().right : 0,
                  Nr = sr ? sr.getBoundingClientRect().left : window.innerWidth,
                  yr = Math.min(kr - Rr, Nr - kr) - lr.e - br / 2,
                  qr = yr < 6 * Cr,
                  Br = qr ? (window.innerWidth - br) / 2 - lr.e : yr;
                Lr.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Br,14*Cr)))}px`), pr(qr)
              };
            Kr();
            const Cr = new ResizeObserver(Kr);
            for (const rr of [Lr, tr, sr]) rr && Cr.observe(rr);
            return window.addEventListener("resize", Kr), () => {
              Cr.disconnect(), window.removeEventListener("resize", Kr)
            }
          }), [rr, Lr]), tr
        }(pr, "scoreboard" === Lr.wire[0]), [Cr, br] = (0, sr.useState)(null);
        if ((0, fr.f)(Cr, {
            placement: Kr
          }), "scoreboard" !== Lr.wire[0]) return null;
        const [, kr, Rr, Nr, yr, , qr] = Lr.wire, Br = "Red" === kr ? "Blue" : "Red";
        return (0, Tr.jsxs)("div", {
          ref: br,
          className: gr()("FrontlineScoreboardContainer", {
            Below: Kr
          }),
          children: [(0, Tr.jsxs)("div", {
            ref: pr,
            className: "FrontlineScoreboard",
            children: [(0, Tr.jsx)(mr, {}), (0, Tr.jsx)(Xr, {
              team: kr,
              tickets: Rr,
              goal: yr,
              side: "Friendly"
            }), (0, Tr.jsx)("div", {
              className: "FrontlinePoints",
              children: qr.map((rr => (0, Tr.jsx)(Wr, {
                className: "FrontlinePoint",
                point: rr
              }, rr[0])))
            }), (0, Tr.jsx)(Xr, {
              team: Br,
              tickets: Nr,
              goal: yr,
              side: "Enemy"
            })]
          }), (0, Tr.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Tr.jsx)(hr, {
              endsAt: Lr.endsAt
            }), (0, Tr.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: tr("frontlineHud:ticketGoal", {
                goal: yr
              })
            })]
          })]
        })
      }));

    function Xr(rr) {
      let {
        team: Lr,
        tickets: tr,
        goal: pr,
        side: sr
      } = rr;
      const {
        t: Kr
      } = (0, ur.z)(), Cr = String(tr).padStart(3, "0"), br = Cr.search(/[1-9]/), kr = -1 === br ? Cr : Cr.slice(0, br), Sr = Math.min(20, Math.floor(tr / pr * 20));
      return (0, Tr.jsxs)("div", {
        className: gr()("FrontlineTeamScore", sr, `Team-${Lr}`),
        children: [(0, Tr.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Tr.jsx)("span", {
            className: "Lead",
            children: kr
          }), -1 !== br && Cr.slice(br)]
        }), (0, Tr.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Tr.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Kr(Jr[Lr])
          }), (0, Tr.jsx)(Mr, {
            segments: 20,
            lit: Sr
          })]
        })]
      })
    }

    function Mr(rr) {
      let {
        segments: Lr,
        lit: tr
      } = rr;
      return (0, Tr.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Lr
        }, ((rr, Lr) => (0, Tr.jsx)("i", {
          className: gr()({
            Lit: Lr < tr
          })
        }, Lr)))
      })
    }

    function hr(rr) {
      let {
        endsAt: Lr
      } = rr;
      const tr = (0, Er.h)(Lr);
      return (0, Tr.jsx)("div", {
        className: gr()("FrontlineClock", {
          Urgent: tr <= 60
        }),
        children: (0, Er.b)(tr)
      })
    }

    function mr() {
      return (0, Tr.jsxs)(Tr.Fragment, {
        children: [(0, Tr.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Tr.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Gr = tr(41949);
    class Qr {
      constructor(rr) {
        this.hud = rr, this.points = new Gr.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(rr, Lr) {
        this.points.setRender(rr);
        const tr = this.hud.getScoreboard().wire;
        if ("scoreboard" === tr[0] && this.points.hasMarkers())
          for (const [pr, , , , , , sr] of tr[6]) sr && this.points.update(pr, sr[0], sr[1] + 2.5, sr[2], Lr)
      }
    }
    var Vr = tr(7705),
      zr = tr(3966);
    const Ur = "frontlineRoundEndChanged";
    class rL {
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
      WN(rr) {
        const Lr = "roundEnd" === rr[0] ? performance.now() + rr[5] : 0;
        this.view = {
          wire: rr,
          key: this.view.key + 1,
          endsAt: Lr
        }, Rr.l.qN(Ur, this.view, !0)
      }
    }
    var LL = tr(3362);
    const tL = (0, sr.lazy)((() => (0, zr.b)(Promise.all([tr.e(281), tr.e(242)]).then((() => tr(55026))), (rr => rr.FrontlineMvpLineup)))),
      pL = [4800, 4e3, 3200],
      sL = [1, 0, 2],
      KL = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      CL = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function bL(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Hr.g)(Ur, Lr.getView()),
        pr = (0, Er.e)(tr.endsAt);
      return "roundEnd" !== tr.wire[0] || 1e3 * pr < -2e3 ? null : (0, Tr.jsx)(kL, {
        wire: tr.wire,
        secondsLeft: Math.max(0, Math.ceil(pr))
      }, tr.key)
    }
    const kL = (0, sr.memo)((function(rr) {
      let {
        wire: Lr,
        secondsLeft: tr
      } = rr;
      const {
        t: Kr
      } = (0, ur.z)();
      (0, sr.useEffect)((() => (0, LL.h)()), []);
      const [, Cr, br, kr, Sr, , Rr, Nr] = Lr, yr = (0, sr.useMemo)((() => sL.filter((rr => rr < Nr.length))), [Nr]), qr = (0, sr.useMemo)((() => yr.map((rr => {
        const [, , , , , Lr, tr] = Nr[rr];
        return {
          cosmetics: pr.map(((rr, tr) => [rr, Lr[tr]])),
          size: 0 === rr ? 1.15 : .85,
          heldGun: {
            name: tr,
            aimed: 0 === rr
          },
          showAfterMs: pL[rr]
        }
      }))), [Nr, yr]);
      return (0, Tr.jsxs)("div", {
        className: gr()("FrontlineRoundEnd", `Result-${Cr}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Tr.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Tr.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Tr.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Tr.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Tr.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Br = Kr(KL[Cr]), /\p{Script=Arabic}/u.test(Br) ? [Br] : (0, Vr.e)(Br)).map(((rr, Lr) => (0, Tr.jsx)("span", {
              style: {
                "--letter": Lr
              },
              children: rr
            }, Lr)))]
          }), (0, Tr.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [br && "victory" === Cr && (0, Tr.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Kr("frontlineRoundEnd:comeback")
            }), (0, Tr.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Tr.jsx)("b", {
                className: "Friendly",
                children: kr
              }), " \u2013 ", (0, Tr.jsx)("b", {
                className: "Enemy",
                children: Sr
              })]
            })]
          })]
        }), yr.length > 0 && (0, Tr.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": yr.length
          },
          children: [(0, Tr.jsx)(sr.Suspense, {
            fallback: null,
            children: (0, Tr.jsx)(tL, {
              className: "FrontlineRoundEndLineup",
              players: qr
            })
          }), yr.map((rr => (0, Tr.jsx)(SL, {
            mvp: Nr[rr],
            place: rr
          }, rr)))]
        }), (0, Tr.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Kr("frontlineRoundEnd:nextFront", {
            map: Rr,
            seconds: String(tr)
          })
        })]
      });
      var Br
    }));

    function SL(rr) {
      let {
        mvp: Lr,
        place: tr
      } = rr;
      const {
        t: pr
      } = (0, ur.z)(), [sr, Kr, Cr, br, kr] = Lr, [Sr, Rr] = pr(function(rr, Lr) {
        return 1 === Lr && "damage" !== rr ? `frontlineRoundEnd:${rr}One` : `frontlineRoundEnd:${rr}`
      }(Cr, br), {
        name: "\0",
        count: br.toLocaleString()
      }).split("\0");
      return (0, Tr.jsxs)("div", {
        className: gr()("FrontlineMvpCard", `Place-${tr+1}`, `Team-${Kr}`),
        style: {
          "--revealMs": `${pL[tr]}ms`
        },
        children: [(0, Tr.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Tr.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Tr.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: pr(CL[tr])
        }), (0, Tr.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Sr, (0, Tr.jsx)("span", {
            className: "FrontlineMvpName",
            children: sr
          }), Rr]
        }), (0, Tr.jsx)("div", {
          className: "FrontlineMvpKit",
          children: kr
        })]
      })
    }
    const RL = function(rr, Lr, tr, pr) {
      let {
        localPlayerId: br
      } = pr;
      const kr = new Dr,
        Sr = new rL;
      let Rr = null,
        Nr = null,
        yr = null,
        qr = null,
        Br = null,
        ar = [!1, !1];
      const er = () => {
        var rr, Lr;
        const [tr, pr] = ar;
        null === (rr = Nr) || void 0 === rr || rr.UH(!tr), null === (Lr = yr) || void 0 === Lr || Lr.UH(!pr)
      };
      return {
        onCreate: rr => {
          Rr = rr, Nr = new xr(rr, br), yr = new Cr.d(rr, br), qr = new Qr(kr), er(), Br = (0, Kr.P)((0, sr.createElement)(sr.Fragment, null, (0, sr.createElement)(Ar, {
            hud: kr,
            crosshair: Nr,
            damage: yr,
            markers: qr
          }), (0, sr.createElement)(bL, {
            controller: Sr
          })))
        },
        onClose: () => {
          var rr, Lr, tr, pr;
          null === (rr = Br) || void 0 === rr || rr(), null === (Lr = Nr) || void 0 === Lr || Lr.dispose(), Nr = null, null === (tr = yr) || void 0 === tr || tr.dispose(), yr = null, null === (pr = qr) || void 0 === pr || pr.points.dispose(), qr = null, Rr = null
        },
        onAfterRender: (rr, Lr) => {
          var tr, pr, sr, Kr, Cr;
          null === (tr = Nr) || void 0 === tr || tr.frame(rr, Lr.tanHalfFovY), null === (pr = yr) || void 0 === pr || pr.frame(Lr.cameraHeading), null === (sr = qr) || void 0 === sr || sr.frame(Lr, null !== (Kr = null === (Cr = Rr) || void 0 === Cr ? void 0 : Cr.getPositionView(br)) && void 0 !== Kr ? Kr : null)
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          "frontlineHud" === rr ? kr.WN(Lr) : "frontlineScoreboard" === rr ? kr.receiveScoreboard(Lr) : "frontlineRoundEnd" === rr ? Sr.WN(Lr) : "frontlinePrefs" === rr && (ar = Lr, er())
        }
      }
    }
  },
  41940: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(72),
      sr = tr(1423);
    const Kr = (0, pr.memo)((function(rr) {
      let {
        controller: Lr
      } = rr;
      return (0, sr.jsxs)("div", {
        className: "DamageFeedback",
        ref: Lr.bindElement,
        children: [(0, sr.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sr.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sr.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41937: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(33);
    const sr = "DamageFeedbackArcsShown",
      Kr = .45,
      Cr = .2;
    class br {
      constructor(rr, Lr) {
        let {
          arcs: tr = !0,
          edgeGlow: sr = !0,
          lowHealthShade: Kr = !0,
          enabled: Cr = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = rr, this.localPlayerId = Lr, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Xs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = rr => {
          var Lr, tr;
          this.clearHits(), this.root = rr, this.lowLayer = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".DamageFeedbackLow")) && void 0 !== Lr ? Lr : null, this.arcLayer = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".DamageFeedbackArcs")) && void 0 !== tr ? tr : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: tr,
          edgeGlow: sr,
          lowHealthShade: Kr
        }, this.enabled = Cr, this.token = pr.l.subscribe("damagedByOtherPlayer", (rr => {
          let {
            direction: Lr,
            ds: tr
          } = rr;
          this.onHurt(Lr, tr)
        })), this.syncHealth(), this.showCustomDamage()
      }
      UH(rr) {
        rr !== this.enabled && (this.enabled = rr, this.showCustomDamage(), rr || this.clearHits(), this.showRoot())
      }
      frame(rr) {
        this.syncHealth(), this.cameraHeading = rr;
        for (const Lr of this.arcs) this.drawArcAngle(Lr)
      }
      dispose() {
        pr.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sr)
      }
      showCustomDamage() {
        document.body.classList.toggle(sr, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const rr = this.api.getClientOption(this.localPlayerId, "_health"),
          Lr = this.api.getClientOption(this.localPlayerId, "_shield"),
          tr = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(rr, this.readHealth) && Object.is(Lr, this.readShield) && Object.is(tr, this.readMaxHealth)) return;
        if (this.readHealth = rr, this.readShield = Lr, this.readMaxHealth = tr, null === rr || void 0 === rr || !tr) return this.lastHealthPool = null, this.maxHealth = null, this.Xs = 1, this.dead = !1, void this.drawLow();
        const pr = rr + (null !== Lr && void 0 !== Lr ? Lr : 0);
        if (null !== this.lastHealthPool && pr < this.lastHealthPool) {
          const rr = performance.now(),
            Lr = (this.lastHealthPool - pr) / tr;
          this.lastDrop = rr - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Lr,
            at: this.lastDrop.at
          } : {
            frac: Lr,
            at: rr
          }
        }
        this.dead = rr <= 0, this.dead && this.clearHits(), this.lastHealthPool = pr, this.maxHealth = tr, this.Xs = rr > 0 ? rr / tr : 1, this.drawLow()
      }
      onHurt(rr, Lr) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const tr = Math.min(1, this.takeDamageFrac(Lr) / .3);
        null !== rr && this.parts.arcs && this.showArc(rr, tr), this.parts.edgeGlow && this.flashEdge(null === rr ? null : rr - this.cameraHeading, .4 + .6 * tr)
      }
      takeDamageFrac(rr) {
        if (void 0 !== rr && this.maxHealth) return rr / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Lr
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Lr
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const rr = Sr((Kr - this.Xs) / .25),
          Lr = Sr((Cr - this.Xs) / .15000000000000002),
          tr = this.Xs < Kr;
        this.lowLayer.classList.toggle("Active", tr), this.lowLayer.classList.toggle("Critical", this.Xs < Cr), this.lowLayer.style.opacity = String(tr ? .55 + .3 * rr + .15 * Lr : 0)
      }
      showArc(rr, Lr) {
        var tr, pr;
        if (!this.arcLayer) return;
        let sr = this.arcs.find((Lr => kr(Lr.direction, rr) < .6));
        if (!sr) {
          const Lr = document.createElement("div");
          Lr.className = "DamageFeedbackArc", Lr.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Lr), sr = {
            element: Lr,
            direction: rr,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sr)
        }
        sr.direction = rr, this.drawArcAngle(sr);
        const Kr = sr.fade ? Number(getComputedStyle(sr.element).opacity) : 0;
        null === (tr = sr.fade) || void 0 === tr || tr.cancel(), null === (pr = sr.pop) || void 0 === pr || pr.cancel(), sr.element.style.opacity = "1";
        const Cr = sr.element.animate([{
          opacity: Kr
        }, {
          opacity: 1
        }], 144);
        sr.fade = Cr, sr.pop = sr.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Lr
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const br = sr;
        Cr.onfinish = () => {
          if (br.fade !== Cr) return;
          const rr = br.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          rr.startTime = Cr.startTime, br.fade = rr, rr.onfinish = () => {
            br.fade === rr && (br.element.remove(), Rr(this.arcs, br))
          }
        }
      }
      drawArcAngle(rr) {
        const Lr = rr.direction - this.cameraHeading;
        (null === rr.drawnAngle || Math.abs(Lr - rr.drawnAngle) > .005) && (rr.drawnAngle = Lr, rr.element.style.rotate = `${Lr}rad`)
      }
      flashEdge(rr, Lr) {
        var tr, pr, sr;
        if (!this.root) return;
        let Kr = this.flashes.find((Lr => null === Lr.angle || null === rr ? Lr.angle === rr : kr(Lr.angle, rr) < .5));
        if (!Kr) {
          const Lr = document.createElement("div");
          Lr.className = "DamageFeedbackFlash";
          const tr = Lr.appendChild(document.createElement("div"));
          tr.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Lr, this.arcLayer), Kr = {
            element: Lr,
            glow: tr,
            angle: rr,
            level: 0,
            animation: null
          }, this.flashes.push(Kr)
        }
        const Cr = null === (tr = Kr.animation) || void 0 === tr || null === (pr = tr.effect) || void 0 === pr ? void 0 : pr.getComputedTiming().progress,
          br = null === Cr || void 0 === Cr ? 0 : Kr.level * (1 - Cr);
        Kr.level = Math.min(1, Math.max(Lr, br + .6 * Lr)), Kr.angle = rr;
        const {
          x: Sr,
          y: Nr,
          rx: yr,
          ry: qr
        } = function(rr, Lr) {
          const tr = window.innerWidth,
            pr = window.innerHeight;
          if (null === rr) return {
            x: tr / 2,
            y: pr / 2,
            rx: 0,
            ry: 0
          };
          const sr = Math.sin(rr),
            Kr = -Math.cos(rr),
            Cr = tr / 2 / Math.max(1e-6, Math.abs(sr)),
            br = pr / 2 / Math.max(1e-6, Math.abs(Kr)),
            kr = Math.min(Cr, br),
            Sr = Math.round(tr / 2 + sr * kr),
            Rr = Math.round(pr / 2 + Kr * kr),
            Nr = pr / 100 * (.85 + .25 * Lr),
            yr = Cr <= br,
            qr = Math.round((yr ? 30 : 74) * Nr),
            Br = Math.round((yr ? 58 : 26) * Nr);
          return {
            x: Sr,
            y: Rr,
            rx: qr,
            ry: Br
          }
        }(rr, Kr.level), {
          style: Br
        } = Kr.glow;
        Kr.glow.classList.toggle("Everywhere", null === rr), Br.setProperty("--glowX", `${Sr}px`), Br.setProperty("--glowY", `${Nr}px`), Br.setProperty("--glowRx", `${yr}px`), Br.setProperty("--glowRy", `${qr}px`), Kr.element.style.transformOrigin = `${Sr}px ${Nr}px`, null === (sr = Kr.animation) || void 0 === sr || sr.cancel();
        const ar = Kr.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Kr.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Kr.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Kr.level
        });
        Kr.animation = ar;
        const er = Kr;
        ar.onfinish = () => {
          er.animation === ar && (er.element.remove(), Rr(this.flashes, er))
        }
      }
      clearHits() {
        for (const pr of this.arcs) {
          var rr, Lr;
          null === (rr = pr.fade) || void 0 === rr || rr.cancel(), pr.fade = null, null === (Lr = pr.pop) || void 0 === Lr || Lr.cancel(), pr.element.remove()
        }
        this.arcs.length = 0;
        for (const pr of this.flashes) {
          var tr;
          null === (tr = pr.animation) || void 0 === tr || tr.cancel(), pr.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function kr(rr, Lr) {
      return Math.abs(Math.atan2(Math.sin(rr - Lr), Math.cos(rr - Lr)))
    }

    function Sr(rr) {
      return Math.max(0, Math.min(1, rr))
    }

    function Rr(rr, Lr) {
      const tr = rr.indexOf(Lr); - 1 !== tr && rr.splice(tr, 1)
    }
  },
  7705: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    const pr = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function sr(rr) {
      return null === pr ? Array.from(rr) : Array.from(pr.segment(rr), (rr => {
        let {
          segment: Lr
        } = rr;
        return Lr
      }))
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
  39251: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    const pr = {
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
for (const rr in modules) Object.freeze(modules[rr]);