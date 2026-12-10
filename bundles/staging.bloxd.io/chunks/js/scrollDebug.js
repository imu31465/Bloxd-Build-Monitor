export const id = 67;
export const ids = [67];
export const modules = {
  7048: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      MAX_LINES: () => KN,
      MAX_SETTLE_MS: () => uN,
      SETTLE_MS: () => VN,
      ScrollDebugLog: () => YN,
      changeText: () => TN,
      elementText: () => RN,
      fullStateText: () => jN,
      startScrollDebug: () => gN,
      touchedText: () => XN
    });
    var tN = eN(21),
      ON = eN(2892);
    const VN = 300,
      uN = 2e3,
      KN = 40,
      HN = 2,
      FN = {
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
      fN = Object.keys(FN),
      rN = new Set(["scrollHeight", "innerHeight"]);

    function dN(NN, nN) {
      const eN = 10 ** nN;
      return Math.round(NN * eN) / eN
    }

    function LN() {
      const NN = window.visualViewport;
      return {
        vvOffsetTop: dN(NN.offsetTop, 1),
        vvOffsetLeft: dN(NN.offsetLeft, 1),
        vvPageTop: dN(NN.pageTop, 1),
        vvPageLeft: dN(NN.pageLeft, 1),
        vvHeight: dN(NN.height, 1),
        vvScale: dN(NN.scale, 3),
        scrollX: dN(window.scrollX, 1),
        scrollY: dN(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function BN(NN, nN) {
      return `${FN[NN]} ${nN}`
    }

    function jN(NN) {
      return fN.map((nN => BN(nN, String(NN[nN])))).join(", ")
    }

    function TN(NN, nN, eN, tN) {
      return fN.flatMap((ON => {
        const VN = NN[ON] !== nN[ON],
          uN = eN[ON] < Math.min(NN[ON], nN[ON]) || tN[ON] > Math.max(NN[ON], nN[ON]);
        if (!VN && !uN && !rN.has(ON)) return [];
        return [BN(ON, `${VN?`${NN[ON]} -> ${nN[ON]}`:String(nN[ON])}${uN?` (via ${eN[ON]}..${tN[ON]})`:""}`)]
      })).join(", ")
    }

    function hN(NN, nN, eN) {
      return Object.fromEntries(fN.map((tN => [tN, eN(NN[tN], nN[tN])])))
    }

    function RN(NN) {
      var nN;
      const eN = (null !== (nN = NN.getAttribute("class")) && void 0 !== nN ? nN : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${NN.tagName.toLowerCase()}${eN?`.${eN}`:""}`
    }

    function XN(NN, nN) {
      const eN = [];
      for (let tN = NN.parentElement; null !== tN && eN.length < HN; tN = tN.parentElement) {
        const NN = nN(tN);
        "auto" !== NN && eN.push(`${NN} on ${RN(tN)}`)
      }
      return `${RN(NN)} touch-action ${nN(NN)}${eN.length>0?` (${eN.join(", ")})`:""}`
    }
    class YN {
      constructor(NN) {
        this.deps = NN, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const NN = this.deps.now(),
            nN = NN - this.lastEventMs;
          if (nN < VN && NN - this.burstStartMs < uN) return void(this.timer = setTimeout(this.settle, VN - nN));
          this.timer = null;
          const eN = this.deps.read(),
            {
              last: tN,
              innerScrolled: ON,
              burstTouch: HN
            } = this,
            FN = hN(this.low, eN, Math.min),
            rN = hN(this.high, eN, Math.max);
          if (this.last = eN, this.low = eN, this.high = eN, this.innerScrolled = null, LN = FN, BN = rN, fN.every((NN => LN[NN] === BN[NN])) || !this.burstInGame || !this.deps.inGame()) return;
          var LN, BN;
          if (this.lines === KN) return this.capped = !0, void this.deps.log(`further changes unlogged: ${KN} lines logged`);
          this.lines++;
          const jN = null === HN ? "no touch yet" : `touch on ${HN.text}, ${Math.round(this.burstStartMs-HN.atMs)} ms before`,
            XN = null === ON ? "" : `; inner scroll ${RN(ON)} scrollTop ${dN(ON.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(NN-this.burstStartMs)} ms; ${jN}${XN}: ${TN(tN,eN,FN,rN)}`)
        }, this.last = NN.read(), this.low = this.last, this.high = this.last, NN.log(`start: ${jN(this.last)}`)
      }
      moved() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const nN = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== NN && (null === nN || !NN.contains(nN.target))) return;
        const eN = this.deps.now();
        this.lastEventMs = eN, null === this.timer && (this.burstStartMs = eN, this.burstInGame = this.deps.inGame(), this.burstTouch = nN, this.timer = setTimeout(this.settle, VN));
        const tN = this.deps.read();
        this.low = hN(this.low, tN, Math.min), this.high = hN(this.high, tN, Math.max), this.innerScrolled = null !== NN && void 0 !== NN ? NN : this.innerScrolled
      }
    }

    function gN() {
      let NN = null;
      const nN = new YN({
        read: LN,
        inGame: () => "inGame" === tN.d.get("gameState"),
        lastTouch: () => NN,
        log: NN => {
          (0, ON.l)("scroll", NN)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (nN => {
        if (nN.target instanceof Element) {
          const eN = XN(nN.target, (NN => getComputedStyle(NN).touchAction));
          NN = {
            target: nN.target,
            text: eN,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (NN => {
        nN.moved(NN.target instanceof Element ? NN.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const eN = () => {
        nN.moved()
      };
      window.addEventListener("resize", eN, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", eN, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", eN, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);