export const id = 64;
export const ids = [64];
export const modules = {
  5949: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      MAX_LINES: () => br,
      MAX_SETTLE_MS: () => Cr,
      SETTLE_MS: () => Kr,
      ScrollDebugLog: () => xr,
      changeText: () => er,
      elementText: () => vr,
      fullStateText: () => ar,
      startScrollDebug: () => jr,
      touchedText: () => wr
    });
    var pr = tr(26),
      sr = tr(4217);
    const Kr = 300,
      Cr = 2e3,
      br = 40,
      kr = 2,
      Sr = {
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
      Rr = Object.keys(Sr),
      Nr = new Set(["scrollHeight", "innerHeight"]);

    function yr(rr, Lr) {
      const tr = 10 ** Lr;
      return Math.round(rr * tr) / tr
    }

    function qr() {
      const rr = window.visualViewport;
      return {
        vvOffsetTop: yr(rr.offsetTop, 1),
        vvOffsetLeft: yr(rr.offsetLeft, 1),
        vvPageTop: yr(rr.pageTop, 1),
        vvPageLeft: yr(rr.pageLeft, 1),
        vvHeight: yr(rr.height, 1),
        vvScale: yr(rr.scale, 3),
        scrollX: yr(window.scrollX, 1),
        scrollY: yr(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Br(rr, Lr) {
      return `${Sr[rr]} ${Lr}`
    }

    function ar(rr) {
      return Rr.map((Lr => Br(Lr, String(rr[Lr])))).join(", ")
    }

    function er(rr, Lr, tr, pr) {
      return Rr.flatMap((sr => {
        const Kr = rr[sr] !== Lr[sr],
          Cr = tr[sr] < Math.min(rr[sr], Lr[sr]) || pr[sr] > Math.max(rr[sr], Lr[sr]);
        if (!Kr && !Cr && !Nr.has(sr)) return [];
        return [Br(sr, `${Kr?`${rr[sr]} -> ${Lr[sr]}`:String(Lr[sr])}${Cr?` (via ${tr[sr]}..${pr[sr]})`:""}`)]
      })).join(", ")
    }

    function Zr(rr, Lr, tr) {
      return Object.fromEntries(Rr.map((pr => [pr, tr(rr[pr], Lr[pr])])))
    }

    function vr(rr) {
      var Lr;
      const tr = (null !== (Lr = rr.getAttribute("class")) && void 0 !== Lr ? Lr : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${rr.tagName.toLowerCase()}${tr?`.${tr}`:""}`
    }

    function wr(rr, Lr) {
      const tr = [];
      for (let pr = rr.parentElement; null !== pr && tr.length < kr; pr = pr.parentElement) {
        const rr = Lr(pr);
        "auto" !== rr && tr.push(`${rr} on ${vr(pr)}`)
      }
      return `${vr(rr)} touch-action ${Lr(rr)}${tr.length>0?` (${tr.join(", ")})`:""}`
    }
    class xr {
      constructor(rr) {
        this.deps = rr, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const rr = this.deps.now(),
            Lr = rr - this.lastEventMs;
          if (Lr < Kr && rr - this.burstStartMs < Cr) return void(this.timer = setTimeout(this.settle, Kr - Lr));
          this.timer = null;
          const tr = this.deps.read(),
            {
              last: pr,
              innerScrolled: sr,
              burstTouch: kr
            } = this,
            Sr = Zr(this.low, tr, Math.min),
            Nr = Zr(this.high, tr, Math.max);
          if (this.last = tr, this.low = tr, this.high = tr, this.innerScrolled = null, qr = Sr, Br = Nr, Rr.every((rr => qr[rr] === Br[rr])) || !this.burstInGame || !this.deps.inGame()) return;
          var qr, Br;
          if (this.lines === br) return this.capped = !0, void this.deps.log(`further changes unlogged: ${br} lines logged`);
          this.lines++;
          const ar = null === kr ? "no touch yet" : `touch on ${kr.text}, ${Math.round(this.burstStartMs-kr.atMs)} ms before`,
            wr = null === sr ? "" : `; inner scroll ${vr(sr)} scrollTop ${yr(sr.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(rr-this.burstStartMs)} ms; ${ar}${wr}: ${er(pr,tr,Sr,Nr)}`)
        }, this.last = rr.read(), this.low = this.last, this.high = this.last, rr.log(`start: ${ar(this.last)}`)
      }
      moved() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Lr = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== rr && (null === Lr || !rr.contains(Lr.target))) return;
        const tr = this.deps.now();
        this.lastEventMs = tr, null === this.timer && (this.burstStartMs = tr, this.burstInGame = this.deps.inGame(), this.burstTouch = Lr, this.timer = setTimeout(this.settle, Kr));
        const pr = this.deps.read();
        this.low = Zr(this.low, pr, Math.min), this.high = Zr(this.high, pr, Math.max), this.innerScrolled = null !== rr && void 0 !== rr ? rr : this.innerScrolled
      }
    }

    function jr() {
      let rr = null;
      const Lr = new xr({
        read: qr,
        inGame: () => "inGame" === pr.d.get("gameState"),
        lastTouch: () => rr,
        log: rr => {
          (0, sr.o)("scroll", rr)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Lr => {
        if (Lr.target instanceof Element) {
          const tr = wr(Lr.target, (rr => getComputedStyle(rr).touchAction));
          rr = {
            target: Lr.target,
            text: tr,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (rr => {
        Lr.moved(rr.target instanceof Element ? rr.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const tr = () => {
        Lr.moved()
      };
      window.addEventListener("resize", tr, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", tr, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", tr, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);