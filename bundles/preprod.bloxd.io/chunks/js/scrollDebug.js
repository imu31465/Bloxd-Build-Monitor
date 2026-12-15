export const id = 71;
export const ids = [71];
export const modules = {
  7365: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      MAX_LINES: () => dD,
      MAX_SETTLE_MS: () => xD,
      SETTLE_MS: () => UD,
      ScrollDebugLog: () => SD,
      changeText: () => rD,
      elementText: () => BD,
      fullStateText: () => hD,
      startScrollDebug: () => fD,
      touchedText: () => LD
    });
    var kD = FD(18),
      sD = FD(1633);
    const UD = 300,
      xD = 2e3,
      dD = 40,
      uD = 2,
      pD = {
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
      zD = Object.keys(pD),
      jD = new Set(["scrollHeight", "innerHeight"]);

    function tD(DD, JD) {
      const FD = 10 ** JD;
      return Math.round(DD * FD) / FD
    }

    function eD() {
      const DD = window.visualViewport;
      return {
        vvOffsetTop: tD(DD.offsetTop, 1),
        vvOffsetLeft: tD(DD.offsetLeft, 1),
        vvPageTop: tD(DD.pageTop, 1),
        vvPageLeft: tD(DD.pageLeft, 1),
        vvHeight: tD(DD.height, 1),
        vvScale: tD(DD.scale, 3),
        scrollX: tD(window.scrollX, 1),
        scrollY: tD(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function yD(DD, JD) {
      return `${pD[DD]} ${JD}`
    }

    function hD(DD) {
      return zD.map((JD => yD(JD, String(DD[JD])))).join(", ")
    }

    function rD(DD, JD, FD, kD) {
      return zD.flatMap((sD => {
        const UD = DD[sD] !== JD[sD],
          xD = FD[sD] < Math.min(DD[sD], JD[sD]) || kD[sD] > Math.max(DD[sD], JD[sD]);
        if (!UD && !xD && !jD.has(sD)) return [];
        return [yD(sD, `${UD?`${DD[sD]} -> ${JD[sD]}`:String(JD[sD])}${xD?` (via ${FD[sD]}..${kD[sD]})`:""}`)]
      })).join(", ")
    }

    function GD(DD, JD, FD) {
      return Object.fromEntries(zD.map((kD => [kD, FD(DD[kD], JD[kD])])))
    }

    function BD(DD) {
      var JD;
      const FD = (null !== (JD = DD.getAttribute("class")) && void 0 !== JD ? JD : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${DD.tagName.toLowerCase()}${FD?`.${FD}`:""}`
    }

    function LD(DD, JD) {
      const FD = [];
      for (let kD = DD.parentElement; null !== kD && FD.length < uD; kD = kD.parentElement) {
        const DD = JD(kD);
        "auto" !== DD && FD.push(`${DD} on ${BD(kD)}`)
      }
      return `${BD(DD)} touch-action ${JD(DD)}${FD.length>0?` (${FD.join(", ")})`:""}`
    }
    class SD {
      constructor(DD) {
        this.deps = DD, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const DD = this.deps.now(),
            JD = DD - this.lastEventMs;
          if (JD < UD && DD - this.burstStartMs < xD) return void(this.timer = setTimeout(this.settle, UD - JD));
          this.timer = null;
          const FD = this.deps.read(),
            {
              last: kD,
              innerScrolled: sD,
              burstTouch: uD
            } = this,
            pD = GD(this.low, FD, Math.min),
            jD = GD(this.high, FD, Math.max);
          if (this.last = FD, this.low = FD, this.high = FD, this.innerScrolled = null, eD = pD, yD = jD, zD.every((DD => eD[DD] === yD[DD])) || !this.burstInGame || !this.deps.inGame()) return;
          var eD, yD;
          if (this.lines === dD) return this.capped = !0, void this.deps.log(`further changes unlogged: ${dD} lines logged`);
          this.lines++;
          const hD = null === uD ? "no touch yet" : `touch on ${uD.text}, ${Math.round(this.burstStartMs-uD.atMs)} ms before`,
            LD = null === sD ? "" : `; inner scroll ${BD(sD)} scrollTop ${tD(sD.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(DD-this.burstStartMs)} ms; ${hD}${LD}: ${rD(kD,FD,pD,jD)}`)
        }, this.last = DD.read(), this.low = this.last, this.high = this.last, DD.log(`start: ${hD(this.last)}`)
      }
      moved() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const JD = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== DD && (null === JD || !DD.contains(JD.target))) return;
        const FD = this.deps.now();
        this.lastEventMs = FD, null === this.timer && (this.burstStartMs = FD, this.burstInGame = this.deps.inGame(), this.burstTouch = JD, this.timer = setTimeout(this.settle, UD));
        const kD = this.deps.read();
        this.low = GD(this.low, kD, Math.min), this.high = GD(this.high, kD, Math.max), this.innerScrolled = null !== DD && void 0 !== DD ? DD : this.innerScrolled
      }
    }

    function fD() {
      let DD = null;
      const JD = new SD({
        read: eD,
        inGame: () => "inGame" === kD.e.get("gameState"),
        lastTouch: () => DD,
        log: DD => {
          (0, sD.h)("scroll", DD)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (JD => {
        if (JD.target instanceof Element) {
          const FD = LD(JD.target, (DD => getComputedStyle(DD).touchAction));
          DD = {
            target: JD.target,
            text: FD,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (DD => {
        JD.moved(DD.target instanceof Element ? DD.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const FD = () => {
        JD.moved()
      };
      window.addEventListener("resize", FD, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", FD, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", FD, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);