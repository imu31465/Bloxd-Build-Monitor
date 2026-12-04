export const id = 67;
export const ids = [67];
export const modules = {
  6468: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      MAX_LINES: () => Xs,
      MAX_SETTLE_MS: () => Ys,
      SETTLE_MS: () => Gs,
      ScrollDebugLog: () => us,
      changeText: () => Fs,
      elementText: () => Os,
      fullStateText: () => Vs,
      startScrollDebug: () => gs,
      touchedText: () => ps
    });
    var fs = xs(16),
      Bs = xs(4348);
    const Gs = 300,
      Ys = 2e3,
      Xs = 40,
      rs = 2,
      Es = {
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
      qs = Object.keys(Es),
      Ns = new Set(["scrollHeight", "innerHeight"]);

    function Ks(ss, ds) {
      const xs = 10 ** ds;
      return Math.round(ss * xs) / xs
    }

    function ws() {
      const ss = window.visualViewport;
      return {
        vvOffsetTop: Ks(ss.offsetTop, 1),
        vvOffsetLeft: Ks(ss.offsetLeft, 1),
        vvPageTop: Ks(ss.pageTop, 1),
        vvPageLeft: Ks(ss.pageLeft, 1),
        vvHeight: Ks(ss.height, 1),
        vvScale: Ks(ss.scale, 3),
        scrollX: Ks(window.scrollX, 1),
        scrollY: Ks(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Ls(ss, ds) {
      return `${Es[ss]} ${ds}`
    }

    function Vs(ss) {
      return qs.map((ds => Ls(ds, String(ss[ds])))).join(", ")
    }

    function Fs(ss, ds, xs, fs) {
      return qs.flatMap((Bs => {
        const Gs = ss[Bs] !== ds[Bs],
          Ys = xs[Bs] < Math.min(ss[Bs], ds[Bs]) || fs[Bs] > Math.max(ss[Bs], ds[Bs]);
        if (!Gs && !Ys && !Ns.has(Bs)) return [];
        return [Ls(Bs, `${Gs?`${ss[Bs]} -> ${ds[Bs]}`:String(ds[Bs])}${Ys?` (via ${xs[Bs]}..${fs[Bs]})`:""}`)]
      })).join(", ")
    }

    function is(ss, ds, xs) {
      return Object.fromEntries(qs.map((fs => [fs, xs(ss[fs], ds[fs])])))
    }

    function Os(ss) {
      var ds;
      const xs = (null !== (ds = ss.getAttribute("class")) && void 0 !== ds ? ds : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ss.tagName.toLowerCase()}${xs?`.${xs}`:""}`
    }

    function ps(ss, ds) {
      const xs = [];
      for (let fs = ss.parentElement; null !== fs && xs.length < rs; fs = fs.parentElement) {
        const ss = ds(fs);
        "auto" !== ss && xs.push(`${ss} on ${Os(fs)}`)
      }
      return `${Os(ss)} touch-action ${ds(ss)}${xs.length>0?` (${xs.join(", ")})`:""}`
    }
    class us {
      constructor(ss) {
        this.deps = ss, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ss = this.deps.now(),
            ds = ss - this.lastEventMs;
          if (ds < Gs && ss - this.burstStartMs < Ys) return void(this.timer = setTimeout(this.settle, Gs - ds));
          this.timer = null;
          const xs = this.deps.read(),
            {
              last: fs,
              innerScrolled: Bs,
              burstTouch: rs
            } = this,
            Es = is(this.low, xs, Math.min),
            Ns = is(this.high, xs, Math.max);
          if (this.last = xs, this.low = xs, this.high = xs, this.innerScrolled = null, ws = Es, Ls = Ns, qs.every((ss => ws[ss] === Ls[ss])) || !this.burstInGame || !this.deps.inGame()) return;
          var ws, Ls;
          if (this.lines === Xs) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Xs} lines logged`);
          this.lines++;
          const Vs = null === rs ? "no touch yet" : `touch on ${rs.text}, ${Math.round(this.burstStartMs-rs.atMs)} ms before`,
            ps = null === Bs ? "" : `; inner scroll ${Os(Bs)} scrollTop ${Ks(Bs.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ss-this.burstStartMs)} ms; ${Vs}${ps}: ${Fs(fs,xs,Es,Ns)}`)
        }, this.last = ss.read(), this.low = this.last, this.high = this.last, ss.log(`start: ${Vs(this.last)}`)
      }
      moved() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const ds = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ss && (null === ds || !ss.contains(ds.target))) return;
        const xs = this.deps.now();
        this.lastEventMs = xs, null === this.timer && (this.burstStartMs = xs, this.burstInGame = this.deps.inGame(), this.burstTouch = ds, this.timer = setTimeout(this.settle, Gs));
        const fs = this.deps.read();
        this.low = is(this.low, fs, Math.min), this.high = is(this.high, fs, Math.max), this.innerScrolled = null !== ss && void 0 !== ss ? ss : this.innerScrolled
      }
    }

    function gs() {
      let ss = null;
      const ds = new us({
        read: ws,
        inGame: () => "inGame" === fs.c.get("gameState"),
        lastTouch: () => ss,
        log: ss => {
          (0, Bs.k)("scroll", ss)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (ds => {
        if (ds.target instanceof Element) {
          const xs = ps(ds.target, (ss => getComputedStyle(ss).touchAction));
          ss = {
            target: ds.target,
            text: xs,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ss => {
        ds.moved(ss.target instanceof Element ? ss.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const xs = () => {
        ds.moved()
      };
      window.addEventListener("resize", xs, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", xs, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", xs, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);