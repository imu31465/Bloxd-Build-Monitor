export const id = 68;
export const ids = [68];
export const modules = {
  7259: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      MAX_LINES: () => Dp,
      MAX_SETTLE_MS: () => Op,
      SETTLE_MS: () => zp,
      ScrollDebugLog: () => Vp,
      changeText: () => ip,
      elementText: () => rp,
      fullStateText: () => Cp,
      startScrollDebug: () => vp,
      touchedText: () => dp
    });
    var Zp = gp(18),
      Tp = gp(1735);
    const zp = 300,
      Op = 2e3,
      Dp = 40,
      ap = 2,
      Bp = {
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
      Ip = Object.keys(Bp),
      lp = new Set(["scrollHeight", "innerHeight"]);

    function bp(pp, op) {
      const gp = 10 ** op;
      return Math.round(pp * gp) / gp
    }

    function jp() {
      const pp = window.visualViewport;
      return {
        vvOffsetTop: bp(pp.offsetTop, 1),
        vvOffsetLeft: bp(pp.offsetLeft, 1),
        vvPageTop: bp(pp.pageTop, 1),
        vvPageLeft: bp(pp.pageLeft, 1),
        vvHeight: bp(pp.height, 1),
        vvScale: bp(pp.scale, 3),
        scrollX: bp(window.scrollX, 1),
        scrollY: bp(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function qp(pp, op) {
      return `${Bp[pp]} ${op}`
    }

    function Cp(pp) {
      return Ip.map((op => qp(op, String(pp[op])))).join(", ")
    }

    function ip(pp, op, gp, Zp) {
      return Ip.flatMap((Tp => {
        const zp = pp[Tp] !== op[Tp],
          Op = gp[Tp] < Math.min(pp[Tp], op[Tp]) || Zp[Tp] > Math.max(pp[Tp], op[Tp]);
        if (!zp && !Op && !lp.has(Tp)) return [];
        return [qp(Tp, `${zp?`${pp[Tp]} -> ${op[Tp]}`:String(op[Tp])}${Op?` (via ${gp[Tp]}..${Zp[Tp]})`:""}`)]
      })).join(", ")
    }

    function Up(pp, op, gp) {
      return Object.fromEntries(Ip.map((Zp => [Zp, gp(pp[Zp], op[Zp])])))
    }

    function rp(pp) {
      var op;
      const gp = (null !== (op = pp.getAttribute("class")) && void 0 !== op ? op : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${pp.tagName.toLowerCase()}${gp?`.${gp}`:""}`
    }

    function dp(pp, op) {
      const gp = [];
      for (let Zp = pp.parentElement; null !== Zp && gp.length < ap; Zp = Zp.parentElement) {
        const pp = op(Zp);
        "auto" !== pp && gp.push(`${pp} on ${rp(Zp)}`)
      }
      return `${rp(pp)} touch-action ${op(pp)}${gp.length>0?` (${gp.join(", ")})`:""}`
    }
    class Vp {
      constructor(pp) {
        this.deps = pp, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const pp = this.deps.now(),
            op = pp - this.lastEventMs;
          if (op < zp && pp - this.burstStartMs < Op) return void(this.timer = setTimeout(this.settle, zp - op));
          this.timer = null;
          const gp = this.deps.read(),
            {
              last: Zp,
              innerScrolled: Tp,
              burstTouch: ap
            } = this,
            Bp = Up(this.low, gp, Math.min),
            lp = Up(this.high, gp, Math.max);
          if (this.last = gp, this.low = gp, this.high = gp, this.innerScrolled = null, jp = Bp, qp = lp, Ip.every((pp => jp[pp] === qp[pp])) || !this.burstInGame || !this.deps.inGame()) return;
          var jp, qp;
          if (this.lines === Dp) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Dp} lines logged`);
          this.lines++;
          const Cp = null === ap ? "no touch yet" : `touch on ${ap.text}, ${Math.round(this.burstStartMs-ap.atMs)} ms before`,
            dp = null === Tp ? "" : `; inner scroll ${rp(Tp)} scrollTop ${bp(Tp.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(pp-this.burstStartMs)} ms; ${Cp}${dp}: ${ip(Zp,gp,Bp,lp)}`)
        }, this.last = pp.read(), this.low = this.last, this.high = this.last, pp.log(`start: ${Cp(this.last)}`)
      }
      moved() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const op = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== pp && (null === op || !pp.contains(op.target))) return;
        const gp = this.deps.now();
        this.lastEventMs = gp, null === this.timer && (this.burstStartMs = gp, this.burstInGame = this.deps.inGame(), this.burstTouch = op, this.timer = setTimeout(this.settle, zp));
        const Zp = this.deps.read();
        this.low = Up(this.low, Zp, Math.min), this.high = Up(this.high, Zp, Math.max), this.innerScrolled = null !== pp && void 0 !== pp ? pp : this.innerScrolled
      }
    }

    function vp() {
      let pp = null;
      const op = new Vp({
        read: jp,
        inGame: () => "inGame" === Zp.b.get("gameState"),
        lastTouch: () => pp,
        log: pp => {
          (0, Tp.l)("scroll", pp)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (op => {
        if (op.target instanceof Element) {
          const gp = dp(op.target, (pp => getComputedStyle(pp).touchAction));
          pp = {
            target: op.target,
            text: gp,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (pp => {
        op.moved(pp.target instanceof Element ? pp.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const gp = () => {
        op.moved()
      };
      window.addEventListener("resize", gp, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", gp, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", gp, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);