export const id = 67;
export const ids = [67];
export const modules = {
  6703: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      MAX_LINES: () => GP,
      MAX_SETTLE_MS: () => SP,
      SETTLE_MS: () => sP,
      ScrollDebugLog: () => ZP,
      changeText: () => pP,
      elementText: () => LP,
      fullStateText: () => zP,
      startScrollDebug: () => nP,
      touchedText: () => HP
    });
    var AP = RP(16),
      fP = RP(4492);
    const sP = 300,
      SP = 2e3,
      GP = 40,
      lP = 2,
      wP = {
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
      IP = Object.keys(wP),
      gP = new Set(["scrollHeight", "innerHeight"]);

    function jP(PP, JP) {
      const RP = 10 ** JP;
      return Math.round(PP * RP) / RP
    }

    function vP() {
      const PP = window.visualViewport;
      return {
        vvOffsetTop: jP(PP.offsetTop, 1),
        vvOffsetLeft: jP(PP.offsetLeft, 1),
        vvPageTop: jP(PP.pageTop, 1),
        vvPageLeft: jP(PP.pageLeft, 1),
        vvHeight: jP(PP.height, 1),
        vvScale: jP(PP.scale, 3),
        scrollX: jP(window.scrollX, 1),
        scrollY: jP(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function yP(PP, JP) {
      return `${wP[PP]} ${JP}`
    }

    function zP(PP) {
      return IP.map((JP => yP(JP, String(PP[JP])))).join(", ")
    }

    function pP(PP, JP, RP, AP) {
      return IP.flatMap((fP => {
        const sP = PP[fP] !== JP[fP],
          SP = RP[fP] < Math.min(PP[fP], JP[fP]) || AP[fP] > Math.max(PP[fP], JP[fP]);
        if (!sP && !SP && !gP.has(fP)) return [];
        return [yP(fP, `${sP?`${PP[fP]} -> ${JP[fP]}`:String(JP[fP])}${SP?` (via ${RP[fP]}..${AP[fP]})`:""}`)]
      })).join(", ")
    }

    function xP(PP, JP, RP) {
      return Object.fromEntries(IP.map((AP => [AP, RP(PP[AP], JP[AP])])))
    }

    function LP(PP) {
      var JP;
      const RP = (null !== (JP = PP.getAttribute("class")) && void 0 !== JP ? JP : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${PP.tagName.toLowerCase()}${RP?`.${RP}`:""}`
    }

    function HP(PP, JP) {
      const RP = [];
      for (let AP = PP.parentElement; null !== AP && RP.length < lP; AP = AP.parentElement) {
        const PP = JP(AP);
        "auto" !== PP && RP.push(`${PP} on ${LP(AP)}`)
      }
      return `${LP(PP)} touch-action ${JP(PP)}${RP.length>0?` (${RP.join(", ")})`:""}`
    }
    class ZP {
      constructor(PP) {
        this.deps = PP, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const PP = this.deps.now(),
            JP = PP - this.lastEventMs;
          if (JP < sP && PP - this.burstStartMs < SP) return void(this.timer = setTimeout(this.settle, sP - JP));
          this.timer = null;
          const RP = this.deps.read(),
            {
              last: AP,
              innerScrolled: fP,
              burstTouch: lP
            } = this,
            wP = xP(this.low, RP, Math.min),
            gP = xP(this.high, RP, Math.max);
          if (this.last = RP, this.low = RP, this.high = RP, this.innerScrolled = null, vP = wP, yP = gP, IP.every((PP => vP[PP] === yP[PP])) || !this.burstInGame || !this.deps.inGame()) return;
          var vP, yP;
          if (this.lines === GP) return this.capped = !0, void this.deps.log(`further changes unlogged: ${GP} lines logged`);
          this.lines++;
          const zP = null === lP ? "no touch yet" : `touch on ${lP.text}, ${Math.round(this.burstStartMs-lP.atMs)} ms before`,
            HP = null === fP ? "" : `; inner scroll ${LP(fP)} scrollTop ${jP(fP.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(PP-this.burstStartMs)} ms; ${zP}${HP}: ${pP(AP,RP,wP,gP)}`)
        }, this.last = PP.read(), this.low = this.last, this.high = this.last, PP.log(`start: ${zP(this.last)}`)
      }
      moved() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const JP = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== PP && (null === JP || !PP.contains(JP.target))) return;
        const RP = this.deps.now();
        this.lastEventMs = RP, null === this.timer && (this.burstStartMs = RP, this.burstInGame = this.deps.inGame(), this.burstTouch = JP, this.timer = setTimeout(this.settle, sP));
        const AP = this.deps.read();
        this.low = xP(this.low, AP, Math.min), this.high = xP(this.high, AP, Math.max), this.innerScrolled = null !== PP && void 0 !== PP ? PP : this.innerScrolled
      }
    }

    function nP() {
      let PP = null;
      const JP = new ZP({
        read: vP,
        inGame: () => "inGame" === AP.e.get("gameState"),
        lastTouch: () => PP,
        log: PP => {
          (0, fP.e)("scroll", PP)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (JP => {
        if (JP.target instanceof Element) {
          const RP = HP(JP.target, (PP => getComputedStyle(PP).touchAction));
          PP = {
            target: JP.target,
            text: RP,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (PP => {
        JP.moved(PP.target instanceof Element ? PP.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const RP = () => {
        JP.moved()
      };
      window.addEventListener("resize", RP, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", RP, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", RP, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);