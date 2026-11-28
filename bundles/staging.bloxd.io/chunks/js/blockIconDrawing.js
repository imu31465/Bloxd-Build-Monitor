export const id = 2;
export const ids = [2];
export const modules = {
  37874: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      drawBlockIcon: () => it,
      drawBlockIconUrl: () => Rt,
      getDrawnBlockIcon: () => rt,
      resetBlockIconDrawingForTests: () => Tt
    });
    var dt = bt(37877);
    const qt = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Kt = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Wt = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Dt = 1e-6;

    function Qt(tt, jt, bt, dt) {
      let {
        origin: qt,
        across: Kt,
        down: Wt,
        texture: Qt,
        rect: [Ct, Jt, Vt, pt],
        shade: It
      } = dt;
      const Tt = Kt.x * Wt.y - Kt.y * Wt.x;
      if (Math.abs(Tt) < 1e-9) return;
      const nt = [qt.x, qt.x + Kt.x, qt.x + Wt.x, qt.x + Kt.x + Wt.x],
        ot = [qt.y, qt.y + Kt.y, qt.y + Wt.y, qt.y + Kt.y + Wt.y],
        rt = Math.max(0, Math.floor(Math.min(...nt))),
        it = Math.min(bt - 1, Math.ceil(Math.max(...nt))),
        Rt = Math.max(0, Math.floor(Math.min(...ot))),
        zt = Math.min(bt - 1, Math.ceil(Math.max(...ot)));
      for (let lt = Rt; lt <= zt; lt++)
        for (let dt = rt; dt <= it; dt++) {
          const nt = dt + .5 - qt.x,
            ot = lt + .5 - qt.y,
            rt = (nt * Wt.y - ot * Wt.x) / Tt,
            it = (Kt.x * ot - Kt.y * nt) / Tt;
          if (rt < -Dt || rt > 1 + Dt || it < -Dt || it > 1 + Dt) continue;
          const Rt = lt * bt + dt;
          jt[Rt] = 1;
          const zt = Ct + Math.min(Math.max(rt, 0), 1) * (Vt - Ct),
            Bt = Jt + Math.min(Math.max(it, 0), 1) * (pt - Jt),
            Yt = Math.min(Qt.width - 1, Math.floor(zt * Qt.width)),
            Nt = 4 * (Math.min(Qt.height - 1, Math.floor(Bt * Qt.height)) * Qt.width + Yt),
            vt = Qt.pixels[Nt + 3] / 255;
          if (0 === vt) continue;
          const Ot = 4 * Rt,
            St = tt[Ot + 3] / 255 * (1 - vt),
            Mt = vt + St;
          for (let jt = 0; jt < 3; jt++) tt[Ot + jt] = (Qt.pixels[Nt + jt] * It * vt + tt[Ot + jt] * St) / Mt;
          tt[Ot + 3] = 255 * Mt
        }
    }
    var Ct = bt(37885);
    const Jt = new Map,
      Vt = new Map,
      pt = new Map,
      It = new Map;

    function Tt() {
      Jt.clear(), Vt.clear(), pt.clear(), It.clear()
    }

    function nt(tt, jt, bt) {
      return `${jt}|${bt}|${tt}`
    }

    function ot(tt, jt, bt) {
      let dt = tt.get(jt);
      return void 0 === dt && (dt = bt().catch((bt => {
        throw tt.delete(jt), bt
      })), tt.set(jt, dt)), dt
    }

    function rt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Vt.get(nt(tt, jt, bt))
    }

    function it(tt, jt, bt, dt) {
      const qt = nt(tt, jt, bt);
      return ot(Jt, qt, (async () => {
        const Kt = await zt(dt(tt), jt, bt);
        return Vt.set(qt, Kt), Kt
      }))
    }

    function Rt(tt, jt, bt, dt) {
      return ot(pt, nt(tt, jt, bt), (async () => {
        var qt;
        const Kt = dt(tt);
        return null !== (qt = await (0, Ct.e)(Kt, jt, bt)) && void 0 !== qt ? qt : (await zt(Kt, jt, bt)).toDataURL()
      }))
    }
    async function zt(tt, jt, bt) {
      let {
        top: Dt,
        left: Ct,
        right: Jt,
        itemType: Vt
      } = tt;
      const [pt, It, Tt] = await Promise.all([lt(Dt), lt(Ct), lt(Jt)]), nt = function(tt, jt, bt, qt) {
        const Kt = (0, dt.f)(bt, qt),
          Wt = Kt * dt.c.across,
          Dt = Kt * dt.c.down,
          Ct = Kt * dt.c.up,
          Jt = Math.max(...jt.boxes.map((tt => tt[4]))),
          Vt = bt / 2,
          pt = Dt + (bt - Dt - Dt - Jt * Ct) / 2,
          It = (tt, jt, bt) => ({
            x: Vt + (tt - bt) * Wt,
            y: pt - Dt + (tt + bt) * Dt + (Jt - jt) * Ct
          }),
          Tt = (tt, bt, dt, qt, Kt, Wt) => ({
            origin: tt,
            across: {
              x: bt.x - tt.x,
              y: bt.y - tt.y
            },
            down: {
              x: dt.x - tt.x,
              y: dt.y - tt.y
            },
            texture: qt,
            rect: jt.cropFaces ? Kt : [0, 0, 1, 1],
            shade: Wt
          }),
          nt = new Uint8ClampedArray(bt * bt * 4),
          ot = new Uint8Array(bt * bt),
          rt = dt.e;
        for (const [dt, it, Rt, zt, lt, Bt] of jt.boxes) {
          const jt = Tt(It(zt, lt, Bt), It(zt, lt, Rt), It(zt, it, Bt), tt.right, [1 - Bt, 1 - lt, 1 - Rt, 1 - it], rt.right),
            qt = Tt(It(dt, lt, Bt), It(zt, lt, Bt), It(dt, it, Bt), tt.left, [dt, 1 - lt, zt, 1 - it], rt.left),
            Kt = Tt(It(dt, lt, Rt), It(zt, lt, Rt), It(dt, lt, Bt), tt.top, [dt, Rt, zt, Bt], rt.top);
          for (const tt of [jt, qt, Kt]) Qt(nt, ot, bt, tt)
        }
        return (0, dt.j)(nt, bt, qt, (tt => 1 === ot[tt])), nt
      }({
        top: pt,
        left: It,
        right: Tt
      }, function(tt) {
        return "SlabBlock" === tt ? Kt : "StairsBlock" === tt ? Wt : qt
      }(Vt), jt, bt), ot = document.createElement("canvas");
      ot.width = jt, ot.height = jt;
      const rt = ot.getContext("2d");
      if (!rt) throw new Error("Failed to get 2D context");
      return rt.putImageData(new ImageData(nt, jt, jt), 0, 0), ot
    }

    function lt(tt) {
      return ot(It, tt, (async () => {
        const jt = await (0, Ct.o)(tt),
          bt = document.createElement("canvas");
        bt.width = jt.width, bt.height = jt.height;
        const dt = bt.getContext("2d");
        if (!dt) throw new Error("Failed to get 2D context");
        return dt.drawImage(jt, 0, 0), {
          width: jt.width,
          height: jt.height,
          pixels: dt.getImageData(0, 0, jt.width, jt.height).data
        }
      }))
    }
  },
  37885: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => St,
      g: () => Mt,
      k: () => lt,
      o: () => Rt,
      r: () => Bt
    });
    var dt = bt(269),
      qt = bt(75);
    const Kt = new(bt(37888).d)(new URL(bt.p + bt.u(3), bt.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Wt = bt(1775),
      Dt = bt(2299);
    const Qt = 1e4,
      Ct = 3e4;
    let Jt = null,
      Vt = null,
      pt = null,
      It = !1,
      Tt = 0;
    const nt = new Map;
    let ot = null;
    const rt = new Map,
      it = new Map;

    function Rt(tt) {
      const jt = new Promise(((jt, bt) => {
        const dt = new Image;
        dt.crossOrigin = "anonymous", dt.fetchPriority = "high", dt.onload = () => {
          jt(dt)
        }, dt.onerror = () => {
          bt(new Error(`A block icon's texture did not load: ${tt.slice(0,100)}`))
        }, dt.src = tt
      }));
      return (0, Dt.g)(jt)
    }

    function zt(tt) {
      var jt, bt;
      It || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${tt}`), It = !0, null === (jt = Jt) || void 0 === jt || jt.terminate(), Jt = null, Vt = null, rt.clear(), it.clear();
      for (const dt of nt.values()) dt(null);
      nt.clear(), null === (bt = ot) || void 0 === bt || bt()
    }

    function lt() {
      return null !== Vt
    }

    function Bt() {
      return pt ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === dt.e.ios_icon_worker_v1 && (0, qt.isWebKit)()) return;
        try {
          Jt = await async function() {
            return await Kt.ready(), Kt.start()
          }()
        } catch (Dt) {
          return void zt(`did not start (${String(Dt)})`)
        }
        let tt = () => {};
        const jt = new Promise((jt => {
          tt = jt
        }));
        Jt.onmessage = jt => {
          let {
            data: bt
          } = jt;
          if ("started" === bt.type) Vt = Jt, tt();
          else if ("failed" === bt.type) zt(`failed a draw (${bt.message})`);
          else {
            var dt, qt;
            null === (dt = nt.get(bt.id)) || void 0 === dt || dt(bt.url), nt.delete(bt.id), null === (qt = ot) || void 0 === qt || qt()
          }
        }, Jt.onerror = jt => {
          jt.preventDefault(), zt(`stopped (${jt.message||"its script did not load or run"})`), tt()
        };
        const bt = `did not start in ${Ct/1e3} s`;
        await (0, Wt.h)(jt, Ct, bt).catch((() => {
          zt(bt)
        }))
      }(), pt
    }

    function Yt() {
      if (null !== ot || 0 === nt.size) return;
      const tt = new Promise((tt => {
          ot = tt
        })),
        jt = `did not answer in ${Qt/1e3} s`;
      (0, Wt.h)(tt, Qt, jt).then((() => {
        ot = null, Yt()
      }), (() => {
        ot = null, zt(jt)
      }))
    }

    function Nt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      tt.postMessage(jt, bt)
    }

    function vt(tt, jt, bt, dt) {
      let qt = jt.get(bt);
      return void 0 === qt && (qt = dt().then((async jt => {
        let {
          image: bt,
          request: dt
        } = jt;
        try {
          const jt = await createImageBitmap(bt);
          Nt(tt, dt(jt), [jt])
        } catch (qt) {
          zt(`could not take an image (${String(qt)})`)
        }
      })), qt.catch((() => {
        jt.get(bt) === qt && jt.delete(bt)
      })), jt.set(bt, qt)), qt
    }
    async function Ot(tt, jt) {
      Bt();
      const bt = Vt;
      if (null === bt) return null;
      if (await tt(bt), Vt !== bt) return null;
      const dt = ++Tt;
      return new Promise((tt => {
        nt.set(dt, tt), Nt(bt, jt(dt)), Yt()
      }))
    }

    function St(tt, jt, bt) {
      return Ot((jt => Promise.all([tt.top, tt.left, tt.right].map((tt => function(tt, jt) {
        return vt(tt, rt, jt, (async () => ({
          image: await Rt(jt),
          request: tt => ({
            type: "texture",
            url: jt,
            bitmap: tt
          })
        })))
      }(jt, tt))))), (dt => ({
        type: "draw",
        id: dt,
        ...tt,
        size: jt,
        outlineWidth: bt
      })))
    }

    function Mt(tt, jt, bt, dt) {
      return Ot((bt => function(tt, jt, bt) {
        return vt(tt, it, jt, (async () => {
          const {
            texture: tt,
            ...dt
          } = await bt();
          return {
            image: await Rt(tt),
            request: tt => ({
              type: "model",
              name: jt,
              bitmap: tt,
              geometry: dt
            })
          }
        }))
      }(bt, tt, jt)), (jt => ({
        type: "drawModel",
        id: jt,
        name: tt,
        size: bt,
        outlineWidth: dt
      })))
    }
  },
  37877: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      e: () => Qt,
      f: () => Wt,
      j: () => pt,
      m: () => Ct
    });
    const dt = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      qt = .6,
      Kt = {
        width: 2 * dt.across,
        height: 2 * dt.down + dt.up
      };

    function Wt(tt, jt) {
      const bt = jt > 0 ? jt + 1 : 0,
        Wt = tt * qt - jt / dt.across;
      return Math.max(0, Math.min(Wt, (tt - 2 * bt) / Kt.height))
    }
    const Dt = [15, 15, 15],
      Qt = {
        top: 1,
        left: .85,
        right: .7
      };

    function Ct(tt, jt, bt, dt) {
      const {
        vertices: qt,
        uvs: Dt,
        indices: Qt,
        shades: Ct
      } = tt, Jt = function(tt, jt) {
        const bt = Wt(tt, jt),
          dt = Kt.width * bt,
          qt = Kt.height * bt;
        return {
          left: (tt - dt) / 2,
          top: (tt - qt) / 2,
          width: dt,
          height: qt
        }
      }(bt, dt), Vt = new Float32Array(qt.length);
      for (let Kt = 0; Kt < qt.length; Kt += 3) Vt[Kt] = Jt.left + qt[Kt] * Jt.width, Vt[Kt + 1] = Jt.top + qt[Kt + 1] * Jt.height, Vt[Kt + 2] = qt[Kt + 2];
      const It = new Float32Array(bt * bt).fill(-1 / 0),
        Tt = new Uint8ClampedArray(bt * bt * 4),
        nt = 255 * tt.alphaCutoff;
      for (let Kt = 0; Kt < Qt.length; Kt += 3) {
        const [tt, dt, qt] = [Qt[Kt], Qt[Kt + 1], Qt[Kt + 2]], [Wt, Jt, pt] = [3 * tt, 3 * dt, 3 * qt], [ot, rt, it, Rt, zt, lt] = [Vt[Wt], Vt[Wt + 1], Vt[Jt], Vt[Jt + 1], Vt[pt], Vt[pt + 1]], Bt = (it - ot) * (lt - rt) - (zt - ot) * (Rt - rt);
        if (Math.abs(Bt) < 1e-9) continue;
        const Yt = Ct[Kt / 3],
          [Nt, vt, Ot, St, Mt, Ht] = [Dt[2 * tt], Dt[2 * tt + 1], Dt[2 * dt], Dt[2 * dt + 1], Dt[2 * qt], Dt[2 * qt + 1]],
          ct = Math.max(0, Math.floor(Math.min(ot, it, zt))),
          st = Math.min(bt - 1, Math.ceil(Math.max(ot, it, zt))),
          mt = Math.max(0, Math.floor(Math.min(rt, Rt, lt))),
          et = Math.min(bt - 1, Math.ceil(Math.max(rt, Rt, lt)));
        for (let Kt = mt; Kt <= et; Kt++)
          for (let tt = ct; tt <= st; tt++) {
            const [dt, qt] = [tt + .5, Kt + .5], Dt = ((dt - ot) * (lt - rt) - (zt - ot) * (qt - rt)) / Bt, Qt = ((it - ot) * (qt - rt) - (dt - ot) * (Rt - rt)) / Bt, Ct = 1 - Dt - Qt;
            if (Ct < 0 || Dt < 0 || Qt < 0) continue;
            const ct = Ct * Vt[Wt + 2] + Dt * Vt[Jt + 2] + Qt * Vt[pt + 2],
              st = Kt * bt + tt;
            if (ct <= It[st]) continue;
            const mt = Math.max(0, Math.min(jt.width - 1, Math.floor((Ct * Nt + Dt * Ot + Qt * Mt) * jt.width))),
              et = 4 * (Math.max(0, Math.min(jt.height - 1, Math.floor((Ct * vt + Dt * St + Qt * Ht) * jt.height))) * jt.width + mt);
            jt.pixels[et + 3] < nt || (It[st] = ct, Tt[4 * st] = jt.pixels[et] * Yt, Tt[4 * st + 1] = jt.pixels[et + 1] * Yt, Tt[4 * st + 2] = jt.pixels[et + 2] * Yt, Tt[4 * st + 3] = 255)
          }
      }
      return pt(Tt, bt, dt), Tt
    }
    let Jt = NaN,
      Vt = new Int32Array(0);

    function pt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jt => 0 !== tt[4 * jt + 3];
      const qt = new Uint8Array(jt * jt);
      for (let Dt = 0; Dt < jt * jt; Dt++) qt[Dt] = dt(Dt) ? 1 : 0;
      const Kt = (tt, bt) => tt >= 0 && bt >= 0 && tt < jt && bt < jt && 0 === qt[bt * jt + tt],
        Wt = new Float32Array(jt * jt).fill(1 / 0),
        Qt = function(tt) {
          if (tt !== Jt) {
            const jt = Math.ceil(tt + 1),
              bt = [];
            for (let dt = -jt; dt <= jt; dt++)
              for (let qt = -jt; qt <= jt; qt++) {
                const jt = qt * qt + dt * dt;
                jt > 0 && jt < (tt + 1) ** 2 && bt.push(qt, dt, jt)
              }
            Jt = tt, Vt = Int32Array.from(bt)
          }
          return Vt
        }(bt);
      for (let Dt = 0; Dt < jt; Dt++)
        for (let tt = 0; tt < jt; tt++) {
          if (1 === qt[Dt * jt + tt] && (Kt(tt - 1, Dt) || Kt(tt + 1, Dt) || Kt(tt, Dt - 1) || Kt(tt, Dt + 1)))
            for (let bt = 0; bt < Qt.length; bt += 3) {
              const dt = tt + Qt[bt],
                qt = Dt + Qt[bt + 1];
              if (dt >= 0 && qt >= 0 && dt < jt && qt < jt) {
                const tt = qt * jt + dt;
                Wt[tt] = Math.min(Wt[tt], Qt[bt + 2])
              }
            }
        }
      for (let Ct = 0; Ct < jt * jt; Ct++) 1 !== qt[Ct] && Wt[Ct] !== 1 / 0 && (tt.set(Dt, 4 * Ct), tt[4 * Ct + 3] = Math.round(255 * Math.min(1, bt + 1 - Math.sqrt(Wt[Ct]))))
    }
  },
  37888: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    const dt = {
      wait: function(tt) {
        return new Promise((jt => {
          setTimeout(jt, tt)
        }))
      },
      stallMs: 2e4
    };
    class qt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dt;
        this.url = tt, this.options = jt, this.timing = bt, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((jt => (this.fetchAbort === tt && (this.fetchAbort = null), jt)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(tt) {
        for (let jt = 0;; jt++) {
          const bt = new URL(this.url);
          if (jt > 0 && bt.searchParams.set("cache-bust", `${Date.now()}-${jt}`), await this.fetchWhole(bt, tt)) return this.scriptUrl = bt, !0;
          if (jt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, jt) {
        const bt = new AbortController;
        let dt;
        const qt = () => {
            clearTimeout(dt), dt = setTimeout((() => {
              bt.abort()
            }), this.timing.stallMs)
          },
          Kt = () => {
            bt.abort()
          };
        jt.addEventListener("abort", Kt, {
          once: !0
        }), qt();
        try {
          var Wt;
          const jt = await fetch(tt, {
            signal: bt.signal
          });
          if (!jt.ok) return !1;
          const dt = null === (Wt = jt.body) || void 0 === Wt ? void 0 : Wt.getReader();
          if (!dt) return !1;
          for (;;) {
            const {
              done: tt
            } = await dt.read();
            if (tt) return !0;
            qt()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dt), jt.removeEventListener("abort", Kt)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);