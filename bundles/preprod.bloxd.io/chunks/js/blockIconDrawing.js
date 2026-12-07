export const id = 2;
export const ids = [2];
export const modules = {
  39838: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      drawBlockIcon: () => lb,
      drawBlockIconUrl: () => Nb,
      getDrawnBlockIcon: () => ab,
      resetBlockIconDrawingForTests: () => Tb
    });
    var Yb = Qb(39840);
    const Vb = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Hb = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Sb = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const rb = 1e-6;

    function fb(bb, Lb, Qb, Yb) {
      let {
        origin: Vb,
        across: Hb,
        down: Sb,
        texture: fb,
        rect: [mb, Ab, Fb, wb],
        shade: Xb
      } = Yb;
      const Gb = Hb.x * Sb.y - Hb.y * Sb.x;
      if (Math.abs(Gb) < 1e-9) return;
      const Tb = [Vb.x, Vb.x + Hb.x, Vb.x + Sb.x, Vb.x + Hb.x + Sb.x],
        kb = [Vb.y, Vb.y + Hb.y, Vb.y + Sb.y, Vb.y + Hb.y + Sb.y],
        ib = Math.max(0, Math.floor(Math.min(...Tb))),
        ab = Math.min(Qb - 1, Math.ceil(Math.max(...Tb))),
        lb = Math.max(0, Math.floor(Math.min(...kb))),
        Nb = Math.min(Qb - 1, Math.ceil(Math.max(...kb)));
      for (let sb = lb; sb <= Nb; sb++)
        for (let Yb = ib; Yb <= ab; Yb++) {
          const Tb = Yb + .5 - Vb.x,
            kb = sb + .5 - Vb.y,
            ib = (Tb * Sb.y - kb * Sb.x) / Gb,
            ab = (Hb.x * kb - Hb.y * Tb) / Gb;
          if (ib < -rb || ib > 1 + rb || ab < -rb || ab > 1 + rb) continue;
          const lb = sb * Qb + Yb;
          Lb[lb] = 1;
          const Nb = mb + Math.min(Math.max(ib, 0), 1) * (Fb - mb),
            xb = Ab + Math.min(Math.max(ab, 0), 1) * (wb - Ab),
            zb = Math.min(fb.width - 1, Math.floor(Nb * fb.width)),
            Pb = 4 * (Math.min(fb.height - 1, Math.floor(xb * fb.height)) * fb.width + zb),
            gb = fb.pixels[Pb + 3] / 255;
          if (0 === gb) continue;
          const Jb = 4 * lb,
            eb = bb[Jb + 3] / 255 * (1 - gb),
            Kb = gb + eb;
          for (let Lb = 0; Lb < 3; Lb++) bb[Jb + Lb] = (fb.pixels[Pb + Lb] * Xb * gb + bb[Jb + Lb] * eb) / Kb;
          bb[Jb + 3] = 255 * Kb
        }
    }
    var mb = Qb(39845),
      Ab = Qb(36620);
    const Fb = new Map,
      wb = new Map,
      Xb = new Map,
      Gb = new Map;

    function Tb() {
      Fb.clear(), wb.clear(), Xb.clear(), Gb.clear()
    }

    function kb(bb, Lb, Qb) {
      return `${Lb}|${Qb}|${bb}`
    }

    function ib(bb, Lb, Qb) {
      let Yb = bb.get(Lb);
      return void 0 === Yb && (Yb = Qb().catch((Qb => {
        throw bb.delete(Lb), Qb
      })), bb.set(Lb, Yb)), Yb
    }

    function ab(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return wb.get(kb(bb, Lb, Qb))
    }

    function lb(bb, Lb, Qb, Yb) {
      const Vb = kb(bb, Lb, Qb);
      return ib(Fb, Vb, (async () => {
        const Hb = await sb(Yb(bb), Lb, Qb);
        return wb.set(Vb, Hb), Hb
      }))
    }

    function Nb(bb, Lb, Qb, Yb) {
      return ib(Xb, kb(bb, Lb, Qb), (async () => {
        const Vb = Yb(bb),
          Hb = await (0, mb.d)(Vb, Lb, Qb);
        if (null !== Hb) return Hb;
        const Sb = await sb(Vb, Lb, Qb);
        return (0, Ab.s)("encodeMs", (() => Sb.toDataURL()))
      }))
    }
    async function sb(bb, Lb, Qb) {
      let {
        top: rb,
        left: mb,
        right: Fb,
        itemType: wb
      } = bb;
      const [Xb, Gb, Tb] = await Promise.all([xb(rb), xb(mb), xb(Fb)]);
      return (0, Ab.m)(!1), (0, Ab.s)("rasterMs", (() => {
        const bb = function(bb, Lb, Qb, Vb) {
            const Hb = (0, Yb.m)(Qb, Vb),
              Sb = Hb * Yb.e.across,
              rb = Hb * Yb.e.down,
              mb = Hb * Yb.e.up,
              Ab = Math.max(...Lb.boxes.map((bb => bb[4]))),
              Fb = Qb / 2,
              wb = rb + (Qb - rb - rb - Ab * mb) / 2,
              Xb = (bb, Lb, Qb) => ({
                x: Fb + (bb - Qb) * Sb,
                y: wb - rb + (bb + Qb) * rb + (Ab - Lb) * mb
              }),
              Gb = (bb, Qb, Yb, Vb, Hb, Sb) => ({
                origin: bb,
                across: {
                  x: Qb.x - bb.x,
                  y: Qb.y - bb.y
                },
                down: {
                  x: Yb.x - bb.x,
                  y: Yb.y - bb.y
                },
                texture: Vb,
                rect: Lb.cropFaces ? Hb : [0, 0, 1, 1],
                shade: Sb
              }),
              Tb = new Uint8ClampedArray(Qb * Qb * 4),
              kb = new Uint8Array(Qb * Qb),
              ib = Yb.i;
            for (const [Yb, ab, lb, Nb, sb, xb] of Lb.boxes) {
              const Lb = Gb(Xb(Nb, sb, xb), Xb(Nb, sb, lb), Xb(Nb, ab, xb), bb.right, [1 - xb, 1 - sb, 1 - lb, 1 - ab], ib.right),
                Vb = Gb(Xb(Yb, sb, xb), Xb(Nb, sb, xb), Xb(Yb, ab, xb), bb.left, [Yb, 1 - sb, Nb, 1 - ab], ib.left),
                Hb = Gb(Xb(Yb, sb, lb), Xb(Nb, sb, lb), Xb(Yb, sb, xb), bb.top, [Yb, lb, Nb, xb], ib.top);
              for (const bb of [Lb, Vb, Hb]) fb(Tb, kb, Qb, bb)
            }
            return (0, Yb.n)(Tb, Qb, Vb, (bb => 1 === kb[bb])), Tb
          }({
            top: Xb,
            left: Gb,
            right: Tb
          }, function(bb) {
            return "SlabBlock" === bb ? Hb : "StairsBlock" === bb ? Sb : Vb
          }(wb), Lb, Qb),
          rb = document.createElement("canvas");
        rb.width = Lb, rb.height = Lb;
        const mb = rb.getContext("2d", {
          willReadFrequently: !0
        });
        if (!mb) throw new Error("Failed to get 2D context");
        return mb.putImageData(new ImageData(bb, Lb, Lb), 0, 0), rb
      }))
    }

    function xb(bb) {
      return ib(Gb, bb, (async () => {
        const Lb = await (0, mb.k)(bb);
        return (0, Ab.s)("textureMs", (() => {
          const bb = document.createElement("canvas");
          bb.width = Lb.width, bb.height = Lb.height;
          const Qb = bb.getContext("2d", {
            willReadFrequently: !0
          });
          if (!Qb) throw new Error("Failed to get 2D context");
          return Qb.drawImage(Lb, 0, 0), {
            width: Lb.width,
            height: Lb.height,
            pixels: Qb.getImageData(0, 0, Lb.width, Lb.height).data
          }
        }))
      }))
    }
  },
  36620: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb,
      g: () => Xb,
      j: () => Ab,
      k: () => Fb,
      m: () => fb,
      p: () => mb,
      s: () => rb
    });
    var Yb = Qb(4419),
      Vb = Qb(30);
    const Hb = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function Sb() {
      return (0, Yb.p)("frame")
    }

    function rb(bb, Lb) {
      if (!Sb()) return Lb();
      const Qb = performance.now();
      try {
        return Lb()
      } finally {
        const Lb = performance.now() - Qb;
        Hb[bb] += Lb, Hb.maxMs = Math.max(Hb.maxMs, Lb)
      }
    }

    function fb(bb) {
      Sb() && (bb ? Hb.modelPageDraws++ : Hb.pageDraws++)
    }

    function mb() {
      Sb() && Hb.workerDraws++
    }

    function Ab() {
      Sb() && Hb.workerAskedMs < 0 && (Hb.workerAskedMs = performance.now())
    }

    function Fb() {
      Sb() && Hb.workerStartedMs < 0 && (Hb.workerStartedMs = performance.now())
    }
    let wb = null;

    function Xb() {
      return wb
    }

    function Gb() {
      return {
        ...Hb
      }
    }
    Vb.i.subscribe("gameJoined", (() => {
      Sb() && (Hb.maxMs = 0, wb = {
        atJoin: Gb(),
        joinedMs: performance.now()
      })
    }))
  },
  39845: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Kb,
      f: () => pb,
      j: () => xb,
      k: () => Nb,
      l: () => zb
    });
    var Yb = Qb(967),
      Vb = Qb(111);
    const Hb = new(Qb(39168).e)(new URL(Qb.p + Qb.u(3), Qb.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Sb = Qb(1231),
      rb = Qb(2729),
      fb = Qb(36620);
    const mb = 1e4,
      Ab = 3e4;
    let Fb = null,
      wb = null,
      Xb = null,
      Gb = !1,
      Tb = 0;
    const kb = new Map;
    let ib = null;
    const ab = new Map,
      lb = new Map;

    function Nb(bb) {
      const Lb = new Promise(((Lb, Qb) => {
        const Yb = new Image;
        Yb.crossOrigin = "anonymous", Yb.fetchPriority = "high", Yb.onload = () => {
          Lb(Yb)
        }, Yb.onerror = () => {
          Qb(new Error(`A block icon's texture did not load: ${bb.slice(0,100)}`))
        }, Yb.src = bb
      }));
      return (0, rb.e)(Lb)
    }

    function sb(bb) {
      var Lb, Qb;
      Gb || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${bb}`), Gb = !0, null === (Lb = Fb) || void 0 === Lb || Lb.terminate(), Fb = null, wb = null, ab.clear(), lb.clear();
      for (const Yb of kb.values()) Yb(null);
      kb.clear(), null === (Qb = ib) || void 0 === Qb || Qb()
    }

    function xb() {
      return null !== wb
    }

    function zb() {
      return (0, fb.j)(), Xb ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Yb.c.ios_icon_worker_v1 && (0, Vb.isWebKit)()) return;
        try {
          Fb = await async function() {
            return await Hb.ready(), Hb.start()
          }()
        } catch (rb) {
          return void sb(`did not start (${String(rb)})`)
        }
        let bb = () => {};
        const Lb = new Promise((Lb => {
          bb = Lb
        }));
        Fb.onmessage = Lb => {
          let {
            data: Qb
          } = Lb;
          if ("started" === Qb.type) wb = Fb, (0, fb.k)(), bb();
          else if ("failed" === Qb.type) sb(`failed a draw (${Qb.message})`);
          else {
            var Yb;
            const bb = kb.get(Qb.id);
            bb && ((0, fb.p)(), bb(Qb.url), kb.delete(Qb.id)), null === (Yb = ib) || void 0 === Yb || Yb()
          }
        }, Fb.onerror = Lb => {
          Lb.preventDefault(), sb(`stopped (${Lb.message||"its script did not load or run"})`), bb()
        };
        const Qb = `did not start in ${Ab/1e3} s`;
        await (0, Sb.m)(Lb, Ab, Qb).catch((() => {
          sb(Qb)
        }))
      }(), Xb
    }

    function Pb() {
      if (null !== ib || 0 === kb.size) return;
      const bb = new Promise((bb => {
          ib = bb
        })),
        Lb = `did not answer in ${mb/1e3} s`;
      (0, Sb.m)(bb, mb, Lb).then((() => {
        ib = null, Pb()
      }), (() => {
        ib = null, sb(Lb)
      }))
    }

    function gb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      bb.postMessage(Lb, Qb)
    }

    function Jb(bb, Lb, Qb, Yb) {
      let Vb = Lb.get(Qb);
      return void 0 === Vb && (Vb = Yb().then((async Lb => {
        let {
          image: Qb,
          request: Yb
        } = Lb;
        try {
          const Lb = await createImageBitmap(Qb);
          gb(bb, Yb(Lb), [Lb])
        } catch (Vb) {
          sb(`could not take an image (${String(Vb)})`)
        }
      })), Vb.catch((() => {
        Lb.get(Qb) === Vb && Lb.delete(Qb)
      })), Lb.set(Qb, Vb)), Vb
    }
    async function eb(bb, Lb) {
      zb();
      const Qb = wb;
      if (null === Qb) return null;
      if (await bb(Qb), wb !== Qb) return null;
      const Yb = ++Tb;
      return new Promise((bb => {
        kb.set(Yb, bb), gb(Qb, Lb(Yb)), Pb()
      }))
    }

    function Kb(bb, Lb, Qb) {
      return eb((Lb => Promise.all([bb.top, bb.left, bb.right].map((bb => function(bb, Lb) {
        return Jb(bb, ab, Lb, (async () => ({
          image: await Nb(Lb),
          request: bb => ({
            type: "texture",
            url: Lb,
            bitmap: bb
          })
        })))
      }(Lb, bb))))), (Yb => ({
        type: "draw",
        id: Yb,
        ...bb,
        size: Lb,
        outlineWidth: Qb
      })))
    }

    function pb(bb, Lb, Qb, Yb) {
      return eb((Qb => function(bb, Lb, Qb) {
        return Jb(bb, lb, Lb, (async () => {
          const {
            texture: bb,
            ...Yb
          } = await Qb();
          return {
            image: await Nb(bb),
            request: bb => ({
              type: "model",
              name: Lb,
              bitmap: bb,
              geometry: Yb
            })
          }
        }))
      }(Qb, bb, Lb)), (Lb => ({
        type: "drawModel",
        id: Lb,
        name: bb,
        size: Qb,
        outlineWidth: Yb
      })))
    }
  },
  39840: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      i: () => fb,
      m: () => Sb,
      n: () => wb,
      p: () => mb
    });
    const Yb = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Vb = .6,
      Hb = {
        width: 2 * Yb.across,
        height: 2 * Yb.down + Yb.up
      };

    function Sb(bb, Lb) {
      const Qb = Lb > 0 ? Lb + 1 : 0,
        Sb = bb * Vb - Lb / Yb.across;
      return Math.max(0, Math.min(Sb, (bb - 2 * Qb) / Hb.height))
    }
    const rb = [15, 15, 15],
      fb = {
        top: 1,
        left: .85,
        right: .7
      };

    function mb(bb, Lb, Qb, Yb) {
      const {
        vertices: Vb,
        uvs: rb,
        indices: fb,
        shades: mb
      } = bb, Ab = function(bb, Lb) {
        const Qb = Sb(bb, Lb),
          Yb = Hb.width * Qb,
          Vb = Hb.height * Qb;
        return {
          left: (bb - Yb) / 2,
          top: (bb - Vb) / 2,
          width: Yb,
          height: Vb
        }
      }(Qb, Yb), Fb = new Float32Array(Vb.length);
      for (let Hb = 0; Hb < Vb.length; Hb += 3) Fb[Hb] = Ab.left + Vb[Hb] * Ab.width, Fb[Hb + 1] = Ab.top + Vb[Hb + 1] * Ab.height, Fb[Hb + 2] = Vb[Hb + 2];
      const Xb = new Float32Array(Qb * Qb).fill(-1 / 0),
        Gb = new Uint8ClampedArray(Qb * Qb * 4),
        Tb = 255 * bb.alphaCutoff;
      for (let Hb = 0; Hb < fb.length; Hb += 3) {
        const [bb, Yb, Vb] = [fb[Hb], fb[Hb + 1], fb[Hb + 2]], [Sb, Ab, wb] = [3 * bb, 3 * Yb, 3 * Vb], [kb, ib, ab, lb, Nb, sb] = [Fb[Sb], Fb[Sb + 1], Fb[Ab], Fb[Ab + 1], Fb[wb], Fb[wb + 1]], xb = (ab - kb) * (sb - ib) - (Nb - kb) * (lb - ib);
        if (Math.abs(xb) < 1e-9) continue;
        const zb = mb[Hb / 3],
          [Pb, gb, Jb, eb, Kb, pb] = [rb[2 * bb], rb[2 * bb + 1], rb[2 * Yb], rb[2 * Yb + 1], rb[2 * Vb], rb[2 * Vb + 1]],
          Mb = Math.max(0, Math.floor(Math.min(kb, ab, Nb))),
          ob = Math.min(Qb - 1, Math.ceil(Math.max(kb, ab, Nb))),
          jb = Math.max(0, Math.floor(Math.min(ib, lb, sb))),
          Ib = Math.min(Qb - 1, Math.ceil(Math.max(ib, lb, sb)));
        for (let Hb = jb; Hb <= Ib; Hb++)
          for (let bb = Mb; bb <= ob; bb++) {
            const [Yb, Vb] = [bb + .5, Hb + .5], rb = ((Yb - kb) * (sb - ib) - (Nb - kb) * (Vb - ib)) / xb, fb = ((ab - kb) * (Vb - ib) - (Yb - kb) * (lb - ib)) / xb, mb = 1 - rb - fb;
            if (mb < 0 || rb < 0 || fb < 0) continue;
            const Mb = mb * Fb[Sb + 2] + rb * Fb[Ab + 2] + fb * Fb[wb + 2],
              ob = Hb * Qb + bb;
            if (Mb <= Xb[ob]) continue;
            const jb = Math.max(0, Math.min(Lb.width - 1, Math.floor((mb * Pb + rb * Jb + fb * Kb) * Lb.width))),
              Ib = 4 * (Math.max(0, Math.min(Lb.height - 1, Math.floor((mb * gb + rb * eb + fb * pb) * Lb.height))) * Lb.width + jb);
            Lb.pixels[Ib + 3] < Tb || (Xb[ob] = Mb, Gb[4 * ob] = Lb.pixels[Ib] * zb, Gb[4 * ob + 1] = Lb.pixels[Ib + 1] * zb, Gb[4 * ob + 2] = Lb.pixels[Ib + 2] * zb, Gb[4 * ob + 3] = 255)
          }
      }
      return wb(Gb, Qb, Yb), Gb
    }
    let Ab = NaN,
      Fb = new Int32Array(0);

    function wb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lb => 0 !== bb[4 * Lb + 3];
      const Vb = new Uint8Array(Lb * Lb);
      for (let rb = 0; rb < Lb * Lb; rb++) Vb[rb] = Yb(rb) ? 1 : 0;
      const Hb = (bb, Qb) => bb >= 0 && Qb >= 0 && bb < Lb && Qb < Lb && 0 === Vb[Qb * Lb + bb],
        Sb = new Float32Array(Lb * Lb).fill(1 / 0),
        fb = function(bb) {
          if (bb !== Ab) {
            const Lb = Math.ceil(bb + 1),
              Qb = [];
            for (let Yb = -Lb; Yb <= Lb; Yb++)
              for (let Vb = -Lb; Vb <= Lb; Vb++) {
                const Lb = Vb * Vb + Yb * Yb;
                Lb > 0 && Lb < (bb + 1) ** 2 && Qb.push(Vb, Yb, Lb)
              }
            Ab = bb, Fb = Int32Array.from(Qb)
          }
          return Fb
        }(Qb);
      for (let rb = 0; rb < Lb; rb++)
        for (let bb = 0; bb < Lb; bb++) {
          if (1 === Vb[rb * Lb + bb] && (Hb(bb - 1, rb) || Hb(bb + 1, rb) || Hb(bb, rb - 1) || Hb(bb, rb + 1)))
            for (let Qb = 0; Qb < fb.length; Qb += 3) {
              const Yb = bb + fb[Qb],
                Vb = rb + fb[Qb + 1];
              if (Yb >= 0 && Vb >= 0 && Yb < Lb && Vb < Lb) {
                const bb = Vb * Lb + Yb;
                Sb[bb] = Math.min(Sb[bb], fb[Qb + 2])
              }
            }
        }
      for (let mb = 0; mb < Lb * Lb; mb++) 1 !== Vb[mb] && Sb[mb] !== 1 / 0 && (bb.set(rb, 4 * mb), bb[4 * mb + 3] = Math.round(255 * Math.min(1, Qb + 1 - Math.sqrt(Sb[mb]))))
    }
  },
  39168: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    const Yb = {
      wait: function(bb) {
        return new Promise((Lb => {
          setTimeout(Lb, bb)
        }))
      },
      stallMs: 2e4
    };
    class Vb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb;
        this.url = bb, this.options = Lb, this.timing = Qb, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = bb
      }
      ready() {
        if (null === this.fetched) {
          const bb = new AbortController;
          this.fetchAbort = bb, this.fetched = this.fetchWithRetries(bb.signal).then((Lb => (this.fetchAbort === bb && (this.fetchAbort = null), Lb)))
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
      async fetchWithRetries(bb) {
        for (let Lb = 0;; Lb++) {
          const Qb = new URL(this.url);
          if (Lb > 0 && Qb.searchParams.set("cache-bust", `${Date.now()}-${Lb}`), await this.fetchWhole(Qb, bb)) return this.scriptUrl = Qb, !0;
          if (Lb >= 3 || bb.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lb), bb.aborted) return !1
        }
      }
      async fetchWhole(bb, Lb) {
        const Qb = new AbortController;
        let Yb;
        const Vb = () => {
            clearTimeout(Yb), Yb = setTimeout((() => {
              Qb.abort()
            }), this.timing.stallMs)
          },
          Hb = () => {
            Qb.abort()
          };
        Lb.addEventListener("abort", Hb, {
          once: !0
        }), Vb();
        try {
          var Sb;
          const Lb = await fetch(bb, {
            signal: Qb.signal
          });
          if (!Lb.ok) return !1;
          const Yb = null === (Sb = Lb.body) || void 0 === Sb ? void 0 : Sb.getReader();
          if (!Yb) return !1;
          for (;;) {
            const {
              done: bb
            } = await Yb.read();
            if (bb) return !0;
            Vb()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Yb), Lb.removeEventListener("abort", Hb)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);