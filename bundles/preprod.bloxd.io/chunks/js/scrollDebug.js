export const id = 64;
export const ids = [64];
export const modules = {
  6093: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      MAX_LINES: () => SV,
      MAX_SETTLE_MS: () => IV,
      SETTLE_MS: () => fV,
      ScrollDebugLog: () => YV,
      changeText: () => wV,
      elementText: () => eV,
      fullStateText: () => TV,
      startScrollDebug: () => UV,
      touchedText: () => sV
    });
    var tV = PV(24),
      pV = PV(4265);
    const fV = 300,
      IV = 2e3,
      SV = 40,
      gV = 2,
      jV = {
        vvOffsetTop: "vv offsetTop",
        vvOffsetLeft: "vv offsetLeft",
        vvPageTop: "vv pageTop",
        vvPageLeft: "vv pageLeft",
        vvHeight: "vv height",
        vvScale: "vv scale",
        scrollX: "scrollX",
        scrollY: "scrollY",
        scrollHeight: "scrollHeight",
        innerHeight: "innerHeight"
      },
      ZV = Object.keys(jV),
      cV = new Set(["scrollHeight", "innerHeight"]);

    function bV(VV, XV) {
      const PV = 10 ** XV;
      return Math.round(VV * PV) / PV
    }

    function kV() {
      const VV = window.visualViewport;
      return {
        vvOffsetTop: bV(VV.offsetTop, 1),
        vvOffsetLeft: bV(VV.offsetLeft, 1),
        vvPageTop: bV(VV.pageTop, 1),
        vvPageLeft: bV(VV.pageLeft, 1),
        vvHeight: bV(VV.height, 1),
        vvScale: bV(VV.scale, 3),
        scrollX: bV(window.scrollX, 1),
        scrollY: bV(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function LV(VV, XV) {
      return `${jV[VV]} ${XV}`
    }

    function TV(VV) {
      return ZV.map((XV => LV(XV, String(VV[XV])))).join(", ")
    }

    function wV(VV, XV, PV, tV) {
      return ZV.flatMap((pV => {
        const fV = VV[pV] !== XV[pV],
          IV = PV[pV] < Math.min(VV[pV], XV[pV]) || tV[pV] > Math.max(VV[pV], XV[pV]);
        if (!fV && !IV && !cV.has(pV)) return [];
        return [LV(pV, `${fV?`${VV[pV]} -> ${XV[pV]}`:String(XV[pV])}${IV?` (via ${PV[pV]}..${tV[pV]})`:""}`)]
      })).join(", ")
    }

    function nV(VV, XV, PV) {
      return Object.fromEntries(ZV.map((tV => [tV, PV(VV[tV], XV[tV])])))
    }

    function eV(VV) {
      var XV;
      const PV = (null !== (XV = VV.getAttribute("class")) && void 0 !== XV ? XV : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${VV.tagName.toLowerCase()}${PV?`.${PV}`:""}`
    }

    function sV(VV, XV) {
      const PV = [];
      for (let tV = VV.parentElement; null !== tV && PV.length < gV; tV = tV.parentElement) {
        const VV = XV(tV);
        "auto" !== VV && PV.push(`${VV} on ${eV(tV)}`)
      }
      return `${eV(VV)} touch-action ${XV(VV)}${PV.length>0?` (${PV.join(", ")})`:""}`
    }
    class YV {
      constructor(VV) {
        this.deps = VV, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const VV = this.deps.now(),
            XV = VV - this.lastEventMs;
          if (XV < fV && VV - this.burstStartMs < IV) return void(this.timer = setTimeout(this.settle, fV - XV));
          this.timer = null;
          const PV = this.deps.read(),
            {
              last: tV,
              innerScrolled: pV,
              burstTouch: gV
            } = this,
            jV = nV(this.low, PV, Math.min),
            cV = nV(this.high, PV, Math.max);
          if (this.last = PV, this.low = PV, this.high = PV, this.innerScrolled = null, kV = jV, LV = cV, ZV.every((VV => kV[VV] === LV[VV])) || !this.burstInGame || !this.deps.inGame()) return;
          var kV, LV;
          if (this.lines === SV) return this.capped = !0, void this.deps.log(`further changes unlogged: ${SV} lines logged`);
          this.lines++;
          const TV = null === gV ? "no touch yet" : `touch on ${gV.text}, ${Math.round(this.burstStartMs-gV.atMs)} ms before`,
            sV = null === pV ? "" : `; inner scroll ${eV(pV)} scrollTop ${bV(pV.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(VV-this.burstStartMs)} ms; ${TV}${sV}: ${wV(tV,PV,jV,cV)}`)
        }, this.last = VV.read(), this.low = this.last, this.high = this.last, VV.log(`start: ${TV(this.last)}`)
      }
      moved() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const XV = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== VV && (null === XV || !VV.contains(XV.target))) return;
        const PV = this.deps.now();
        this.lastEventMs = PV, null === this.timer && (this.burstStartMs = PV, this.burstInGame = this.deps.inGame(), this.burstTouch = XV, this.timer = setTimeout(this.settle, fV));
        const tV = this.deps.read();
        this.low = nV(this.low, tV, Math.min), this.high = nV(this.high, tV, Math.max), this.innerScrolled = null !== VV && void 0 !== VV ? VV : this.innerScrolled
      }
    }

    function UV() {
      let VV = null;
      const XV = new YV({
        read: kV,
        inGame: () => "inGame" === tV.b.get("gameState"),
        lastTouch: () => VV,
        log: VV => {
          (0, pV.i)("scroll", VV)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (XV => {
        if (XV.target instanceof Element) {
          const PV = sV(XV.target, (VV => getComputedStyle(VV).touchAction));
          VV = {
            target: XV.target,
            text: PV,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (VV => {
        XV.moved(VV.target instanceof Element ? VV.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const PV = () => {
        XV.moved()
      };
      window.addEventListener("resize", PV, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", PV, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", PV, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);