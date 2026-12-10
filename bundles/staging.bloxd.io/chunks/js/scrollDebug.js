export const id = 68;
export const ids = [68];
export const modules = {
  6830: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      MAX_LINES: () => Ef,
      MAX_SETTLE_MS: () => nf,
      SETTLE_MS: () => Lf,
      ScrollDebugLog: () => rf,
      changeText: () => Cf,
      elementText: () => Uf,
      fullStateText: () => of,
      startScrollDebug: () => Tf,
      touchedText: () => Jf
    });
    var bf = If(22),
      ef = If(2847);
    const Lf = 300,
      nf = 2e3,
      Ef = 40,
      af = 2,
      df = {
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
      sf = Object.keys(df),
      Df = new Set(["scrollHeight", "innerHeight"]);

    function zf(ff, tf) {
      const If = 10 ** tf;
      return Math.round(ff * If) / If
    }

    function uf() {
      const ff = window.visualViewport;
      return {
        vvOffsetTop: zf(ff.offsetTop, 1),
        vvOffsetLeft: zf(ff.offsetLeft, 1),
        vvPageTop: zf(ff.pageTop, 1),
        vvPageLeft: zf(ff.pageLeft, 1),
        vvHeight: zf(ff.height, 1),
        vvScale: zf(ff.scale, 3),
        scrollX: zf(window.scrollX, 1),
        scrollY: zf(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Xf(ff, tf) {
      return `${df[ff]} ${tf}`
    }

    function of(ff) {
      return sf.map((tf => Xf(tf, String(ff[tf])))).join(", ")
    }

    function Cf(ff, tf, If, bf) {
      return sf.flatMap((ef => {
        const Lf = ff[ef] !== tf[ef],
          nf = If[ef] < Math.min(ff[ef], tf[ef]) || bf[ef] > Math.max(ff[ef], tf[ef]);
        if (!Lf && !nf && !Df.has(ef)) return [];
        return [Xf(ef, `${Lf?`${ff[ef]} -> ${tf[ef]}`:String(tf[ef])}${nf?` (via ${If[ef]}..${bf[ef]})`:""}`)]
      })).join(", ")
    }

    function wf(ff, tf, If) {
      return Object.fromEntries(sf.map((bf => [bf, If(ff[bf], tf[bf])])))
    }

    function Uf(ff) {
      var tf;
      const If = (null !== (tf = ff.getAttribute("class")) && void 0 !== tf ? tf : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ff.tagName.toLowerCase()}${If?`.${If}`:""}`
    }

    function Jf(ff, tf) {
      const If = [];
      for (let bf = ff.parentElement; null !== bf && If.length < af; bf = bf.parentElement) {
        const ff = tf(bf);
        "auto" !== ff && If.push(`${ff} on ${Uf(bf)}`)
      }
      return `${Uf(ff)} touch-action ${tf(ff)}${If.length>0?` (${If.join(", ")})`:""}`
    }
    class rf {
      constructor(ff) {
        this.deps = ff, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ff = this.deps.now(),
            tf = ff - this.lastEventMs;
          if (tf < Lf && ff - this.burstStartMs < nf) return void(this.timer = setTimeout(this.settle, Lf - tf));
          this.timer = null;
          const If = this.deps.read(),
            {
              last: bf,
              innerScrolled: ef,
              burstTouch: af
            } = this,
            df = wf(this.low, If, Math.min),
            Df = wf(this.high, If, Math.max);
          if (this.last = If, this.low = If, this.high = If, this.innerScrolled = null, uf = df, Xf = Df, sf.every((ff => uf[ff] === Xf[ff])) || !this.burstInGame || !this.deps.inGame()) return;
          var uf, Xf;
          if (this.lines === Ef) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Ef} lines logged`);
          this.lines++;
          const of = null === af ? "no touch yet" : `touch on ${af.text}, ${Math.round(this.burstStartMs-af.atMs)} ms before`, Jf = null === ef ? "" : `; inner scroll ${Uf(ef)} scrollTop ${zf(ef.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ff-this.burstStartMs)} ms; ${of}${Jf}: ${Cf(bf,If,df,Df)}`)
        }, this.last = ff.read(), this.low = this.last, this.high = this.last, ff.log(`start: ${of(this.last)}`)
      }
      moved() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const tf = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ff && (null === tf || !ff.contains(tf.target))) return;
        const If = this.deps.now();
        this.lastEventMs = If, null === this.timer && (this.burstStartMs = If, this.burstInGame = this.deps.inGame(), this.burstTouch = tf, this.timer = setTimeout(this.settle, Lf));
        const bf = this.deps.read();
        this.low = wf(this.low, bf, Math.min), this.high = wf(this.high, bf, Math.max), this.innerScrolled = null !== ff && void 0 !== ff ? ff : this.innerScrolled
      }
    }

    function Tf() {
      let ff = null;
      const tf = new rf({
        read: uf,
        inGame: () => "inGame" === bf.c.get("gameState"),
        lastTouch: () => ff,
        log: ff => {
          (0, ef.i)("scroll", ff)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (tf => {
        if (tf.target instanceof Element) {
          const If = Jf(tf.target, (ff => getComputedStyle(ff).touchAction));
          ff = {
            target: tf.target,
            text: If,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ff => {
        tf.moved(ff.target instanceof Element ? ff.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const If = () => {
        tf.moved()
      };
      window.addEventListener("resize", If, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", If, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", If, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);