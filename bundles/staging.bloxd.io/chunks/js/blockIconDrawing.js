export const id = 2;
export const ids = [2];
export const modules = {
  38649: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      drawBlockIcon: () => wr,
      drawBlockIconUrl: () => xr,
      getDrawnBlockIcon: () => vr,
      resetBlockIconDrawingForTests: () => ar
    });
    var pr = tr(38653);
    const sr = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Kr = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Cr = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const br = 1e-6;

    function kr(rr, Lr, tr, pr) {
      let {
        origin: sr,
        across: Kr,
        down: Cr,
        texture: kr,
        rect: [Sr, Rr, Nr, yr],
        shade: qr
      } = pr;
      const Br = Kr.x * Cr.y - Kr.y * Cr.x;
      if (Math.abs(Br) < 1e-9) return;
      const ar = [sr.x, sr.x + Kr.x, sr.x + Cr.x, sr.x + Kr.x + Cr.x],
        er = [sr.y, sr.y + Kr.y, sr.y + Cr.y, sr.y + Kr.y + Cr.y],
        Zr = Math.max(0, Math.floor(Math.min(...ar))),
        vr = Math.min(tr - 1, Math.ceil(Math.max(...ar))),
        wr = Math.max(0, Math.floor(Math.min(...er))),
        xr = Math.min(tr - 1, Math.ceil(Math.max(...er)));
      for (let jr = wr; jr <= xr; jr++)
        for (let pr = Zr; pr <= vr; pr++) {
          const ar = pr + .5 - sr.x,
            er = jr + .5 - sr.y,
            Zr = (ar * Cr.y - er * Cr.x) / Br,
            vr = (Kr.x * er - Kr.y * ar) / Br;
          if (Zr < -br || Zr > 1 + br || vr < -br || vr > 1 + br) continue;
          const wr = jr * tr + pr;
          Lr[wr] = 1;
          const xr = Sr + Math.min(Math.max(Zr, 0), 1) * (Nr - Sr),
            gr = Rr + Math.min(Math.max(vr, 0), 1) * (yr - Rr),
            cr = Math.min(kr.width - 1, Math.floor(xr * kr.width)),
            lr = 4 * (Math.min(kr.height - 1, Math.floor(gr * kr.height)) * kr.width + cr),
            fr = kr.pixels[lr + 3] / 255;
          if (0 === fr) continue;
          const ur = 4 * wr,
            Hr = rr[ur + 3] / 255 * (1 - fr),
            Er = fr + Hr;
          for (let Lr = 0; Lr < 3; Lr++) rr[ur + Lr] = (kr.pixels[lr + Lr] * qr * fr + rr[ur + Lr] * Hr) / Er;
          rr[ur + 3] = 255 * Er
        }
    }
    var Sr = tr(38659),
      Rr = tr(35794);
    const Nr = new Map,
      yr = new Map,
      qr = new Map,
      Br = new Map;

    function ar() {
      Nr.clear(), yr.clear(), qr.clear(), Br.clear()
    }

    function er(rr, Lr, tr) {
      return `${Lr}|${tr}|${rr}`
    }

    function Zr(rr, Lr, tr) {
      let pr = rr.get(Lr);
      return void 0 === pr && (pr = tr().catch((tr => {
        throw rr.delete(Lr), tr
      })), rr.set(Lr, pr)), pr
    }

    function vr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return yr.get(er(rr, Lr, tr))
    }

    function wr(rr, Lr, tr, pr) {
      const sr = er(rr, Lr, tr);
      return Zr(Nr, sr, (async () => {
        const Kr = await jr(pr(rr), Lr, tr);
        return yr.set(sr, Kr), Kr
      }))
    }

    function xr(rr, Lr, tr, pr) {
      return Zr(qr, er(rr, Lr, tr), (async () => {
        const sr = pr(rr),
          Kr = await (0, Sr.b)(sr, Lr, tr);
        if (null !== Kr) return Kr;
        const Cr = await jr(sr, Lr, tr);
        return (0, Rr.m)("encodeMs", (() => Cr.toDataURL()))
      }))
    }
    async function jr(rr, Lr, tr) {
      let {
        top: br,
        left: Sr,
        right: Nr,
        itemType: yr
      } = rr;
      const [qr, Br, ar] = await Promise.all([gr(br), gr(Sr), gr(Nr)]);
      return (0, Rr.h)(!1), (0, Rr.m)("rasterMs", (() => {
        const rr = function(rr, Lr, tr, sr) {
            const Kr = (0, pr.g)(tr, sr),
              Cr = Kr * pr.e.across,
              br = Kr * pr.e.down,
              Sr = Kr * pr.e.up,
              Rr = Math.max(...Lr.boxes.map((rr => rr[4]))),
              Nr = tr / 2,
              yr = br + (tr - br - br - Rr * Sr) / 2,
              qr = (rr, Lr, tr) => ({
                x: Nr + (rr - tr) * Cr,
                y: yr - br + (rr + tr) * br + (Rr - Lr) * Sr
              }),
              Br = (rr, tr, pr, sr, Kr, Cr) => ({
                origin: rr,
                across: {
                  x: tr.x - rr.x,
                  y: tr.y - rr.y
                },
                down: {
                  x: pr.x - rr.x,
                  y: pr.y - rr.y
                },
                texture: sr,
                rect: Lr.cropFaces ? Kr : [0, 0, 1, 1],
                shade: Cr
              }),
              ar = new Uint8ClampedArray(tr * tr * 4),
              er = new Uint8Array(tr * tr),
              Zr = pr.f;
            for (const [pr, vr, wr, xr, jr, gr] of Lr.boxes) {
              const Lr = Br(qr(xr, jr, gr), qr(xr, jr, wr), qr(xr, vr, gr), rr.right, [1 - gr, 1 - jr, 1 - wr, 1 - vr], Zr.right),
                sr = Br(qr(pr, jr, gr), qr(xr, jr, gr), qr(pr, vr, gr), rr.left, [pr, 1 - jr, xr, 1 - vr], Zr.left),
                Kr = Br(qr(pr, jr, wr), qr(xr, jr, wr), qr(pr, jr, gr), rr.top, [pr, wr, xr, gr], Zr.top);
              for (const rr of [Lr, sr, Kr]) kr(ar, er, tr, rr)
            }
            return (0, pr.h)(ar, tr, sr, (rr => 1 === er[rr])), ar
          }({
            top: qr,
            left: Br,
            right: ar
          }, function(rr) {
            return "SlabBlock" === rr ? Kr : "StairsBlock" === rr ? Cr : sr
          }(yr), Lr, tr),
          br = document.createElement("canvas");
        br.width = Lr, br.height = Lr;
        const Sr = br.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Sr) throw new Error("Failed to get 2D context");
        return Sr.putImageData(new ImageData(rr, Lr, Lr), 0, 0), br
      }))
    }

    function gr(rr) {
      return Zr(Br, rr, (async () => {
        const Lr = await (0, Sr.l)(rr);
        return (0, Rr.m)("textureMs", (() => {
          const rr = document.createElement("canvas");
          rr.width = Lr.width, rr.height = Lr.height;
          const tr = rr.getContext("2d", {
            willReadFrequently: !0
          });
          if (!tr) throw new Error("Failed to get 2D context");
          return tr.drawImage(Lr, 0, 0), {
            width: Lr.width,
            height: Lr.height,
            pixels: tr.getImageData(0, 0, Lr.width, Lr.height).data
          }
        }))
      }))
    }
  },
  35794: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br,
      d: () => qr,
      e: () => Rr,
      f: () => Nr,
      h: () => kr,
      i: () => Sr,
      m: () => br
    });
    var pr = tr(4217),
      sr = tr(33);
    const Kr = {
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

    function Cr() {
      return (0, pr.t)("frame")
    }

    function br(rr, Lr) {
      if (!Cr()) return Lr();
      const tr = performance.now();
      try {
        return Lr()
      } finally {
        const Lr = performance.now() - tr;
        Kr[rr] += Lr, Kr.maxMs = Math.max(Kr.maxMs, Lr)
      }
    }

    function kr(rr) {
      Cr() && (rr ? Kr.modelPageDraws++ : Kr.pageDraws++)
    }

    function Sr() {
      Cr() && Kr.workerDraws++
    }

    function Rr() {
      Cr() && Kr.workerAskedMs < 0 && (Kr.workerAskedMs = performance.now())
    }

    function Nr() {
      Cr() && Kr.workerStartedMs < 0 && (Kr.workerStartedMs = performance.now())
    }
    let yr = null;

    function qr() {
      return yr
    }

    function Br() {
      return {
        ...Kr
      }
    }
    sr.l.subscribe("gameJoined", (() => {
      Cr() && (Kr.maxMs = 0, yr = {
        atJoin: Br(),
        joinedMs: performance.now()
      })
    }))
  },
  38659: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Er,
      f: () => Yr,
      i: () => gr,
      l: () => xr,
      n: () => cr
    });
    var pr = tr(289),
      sr = tr(107);
    const Kr = new(tr(38263).e)(new URL(tr.p + tr.u(3), tr.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Cr = tr(1894),
      br = tr(2523),
      kr = tr(35794);
    const Sr = 1e4,
      Rr = 3e4;
    let Nr = null,
      yr = null,
      qr = null,
      Br = !1,
      ar = 0;
    const er = new Map;
    let Zr = null;
    const vr = new Map,
      wr = new Map;

    function xr(rr) {
      const Lr = new Promise(((Lr, tr) => {
        const pr = new Image;
        pr.crossOrigin = "anonymous", pr.fetchPriority = "high", pr.onload = () => {
          Lr(pr)
        }, pr.onerror = () => {
          tr(new Error(`A block icon's texture did not load: ${rr.slice(0,100)}`))
        }, pr.src = rr
      }));
      return (0, br.d)(Lr)
    }

    function jr(rr) {
      var Lr, tr;
      Br || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${rr}`), Br = !0, null === (Lr = Nr) || void 0 === Lr || Lr.terminate(), Nr = null, yr = null, vr.clear(), wr.clear();
      for (const pr of er.values()) pr(null);
      er.clear(), null === (tr = Zr) || void 0 === tr || tr()
    }

    function gr() {
      return null !== yr
    }

    function cr() {
      return (0, kr.e)(), qr ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === pr.e.ios_icon_worker_v1 && (0, sr.isWebKit)()) return;
        try {
          Nr = await async function() {
            return await Kr.ready(), Kr.start()
          }()
        } catch (br) {
          return void jr(`did not start (${String(br)})`)
        }
        let rr = () => {};
        const Lr = new Promise((Lr => {
          rr = Lr
        }));
        Nr.onmessage = Lr => {
          let {
            data: tr
          } = Lr;
          if ("started" === tr.type) yr = Nr, (0, kr.f)(), rr();
          else if ("failed" === tr.type) jr(`failed a draw (${tr.message})`);
          else {
            var pr;
            const rr = er.get(tr.id);
            rr && ((0, kr.i)(), rr(tr.url), er.delete(tr.id)), null === (pr = Zr) || void 0 === pr || pr()
          }
        }, Nr.onerror = Lr => {
          Lr.preventDefault(), jr(`stopped (${Lr.message||"its script did not load or run"})`), rr()
        };
        const tr = `did not start in ${Rr/1e3} s`;
        await (0, Cr.h)(Lr, Rr, tr).catch((() => {
          jr(tr)
        }))
      }(), qr
    }

    function lr() {
      if (null !== Zr || 0 === er.size) return;
      const rr = new Promise((rr => {
          Zr = rr
        })),
        Lr = `did not answer in ${Sr/1e3} s`;
      (0, Cr.h)(rr, Sr, Lr).then((() => {
        Zr = null, lr()
      }), (() => {
        Zr = null, jr(Lr)
      }))
    }

    function fr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      rr.postMessage(Lr, tr)
    }

    function ur(rr, Lr, tr, pr) {
      let sr = Lr.get(tr);
      return void 0 === sr && (sr = pr().then((async Lr => {
        let {
          image: tr,
          request: pr
        } = Lr;
        try {
          const Lr = await createImageBitmap(tr);
          fr(rr, pr(Lr), [Lr])
        } catch (sr) {
          jr(`could not take an image (${String(sr)})`)
        }
      })), sr.catch((() => {
        Lr.get(tr) === sr && Lr.delete(tr)
      })), Lr.set(tr, sr)), sr
    }
    async function Hr(rr, Lr) {
      cr();
      const tr = yr;
      if (null === tr) return null;
      if (await rr(tr), yr !== tr) return null;
      const pr = ++ar;
      return new Promise((rr => {
        er.set(pr, rr), fr(tr, Lr(pr)), lr()
      }))
    }

    function Er(rr, Lr, tr) {
      return Hr((Lr => Promise.all([rr.top, rr.left, rr.right].map((rr => function(rr, Lr) {
        return ur(rr, vr, Lr, (async () => ({
          image: await xr(Lr),
          request: rr => ({
            type: "texture",
            url: Lr,
            bitmap: rr
          })
        })))
      }(Lr, rr))))), (pr => ({
        type: "draw",
        id: pr,
        ...rr,
        size: Lr,
        outlineWidth: tr
      })))
    }

    function Yr(rr, Lr, tr, pr) {
      return Hr((tr => function(rr, Lr, tr) {
        return ur(rr, wr, Lr, (async () => {
          const {
            texture: rr,
            ...pr
          } = await tr();
          return {
            image: await xr(rr),
            request: rr => ({
              type: "model",
              name: Lr,
              bitmap: rr,
              geometry: pr
            })
          }
        }))
      }(tr, rr, Lr)), (Lr => ({
        type: "drawModel",
        id: Lr,
        name: rr,
        size: tr,
        outlineWidth: pr
      })))
    }
  },
  38653: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      f: () => kr,
      g: () => Cr,
      h: () => yr,
      i: () => Sr
    });
    const pr = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      sr = .6,
      Kr = {
        width: 2 * pr.across,
        height: 2 * pr.down + pr.up
      };

    function Cr(rr, Lr) {
      const tr = Lr > 0 ? Lr + 1 : 0,
        Cr = rr * sr - Lr / pr.across;
      return Math.max(0, Math.min(Cr, (rr - 2 * tr) / Kr.height))
    }
    const br = [15, 15, 15],
      kr = {
        top: 1,
        left: .85,
        right: .7
      };

    function Sr(rr, Lr, tr, pr) {
      const {
        vertices: sr,
        uvs: br,
        indices: kr,
        shades: Sr
      } = rr, Rr = function(rr, Lr) {
        const tr = Cr(rr, Lr),
          pr = Kr.width * tr,
          sr = Kr.height * tr;
        return {
          left: (rr - pr) / 2,
          top: (rr - sr) / 2,
          width: pr,
          height: sr
        }
      }(tr, pr), Nr = new Float32Array(sr.length);
      for (let Kr = 0; Kr < sr.length; Kr += 3) Nr[Kr] = Rr.left + sr[Kr] * Rr.width, Nr[Kr + 1] = Rr.top + sr[Kr + 1] * Rr.height, Nr[Kr + 2] = sr[Kr + 2];
      const qr = new Float32Array(tr * tr).fill(-1 / 0),
        Br = new Uint8ClampedArray(tr * tr * 4),
        ar = 255 * rr.alphaCutoff;
      for (let Kr = 0; Kr < kr.length; Kr += 3) {
        const [rr, pr, sr] = [kr[Kr], kr[Kr + 1], kr[Kr + 2]], [Cr, Rr, yr] = [3 * rr, 3 * pr, 3 * sr], [er, Zr, vr, wr, xr, jr] = [Nr[Cr], Nr[Cr + 1], Nr[Rr], Nr[Rr + 1], Nr[yr], Nr[yr + 1]], gr = (vr - er) * (jr - Zr) - (xr - er) * (wr - Zr);
        if (Math.abs(gr) < 1e-9) continue;
        const cr = Sr[Kr / 3],
          [lr, fr, ur, Hr, Er, Yr] = [br[2 * rr], br[2 * rr + 1], br[2 * pr], br[2 * pr + 1], br[2 * sr], br[2 * sr + 1]],
          Fr = Math.max(0, Math.floor(Math.min(er, vr, xr))),
          ir = Math.min(tr - 1, Math.ceil(Math.max(er, vr, xr))),
          nr = Math.max(0, Math.floor(Math.min(Zr, wr, jr))),
          Dr = Math.min(tr - 1, Math.ceil(Math.max(Zr, wr, jr)));
        for (let Kr = nr; Kr <= Dr; Kr++)
          for (let rr = Fr; rr <= ir; rr++) {
            const [pr, sr] = [rr + .5, Kr + .5], br = ((pr - er) * (jr - Zr) - (xr - er) * (sr - Zr)) / gr, kr = ((vr - er) * (sr - Zr) - (pr - er) * (wr - Zr)) / gr, Sr = 1 - br - kr;
            if (Sr < 0 || br < 0 || kr < 0) continue;
            const Fr = Sr * Nr[Cr + 2] + br * Nr[Rr + 2] + kr * Nr[yr + 2],
              ir = Kr * tr + rr;
            if (Fr <= qr[ir]) continue;
            const nr = Math.max(0, Math.min(Lr.width - 1, Math.floor((Sr * lr + br * ur + kr * Er) * Lr.width))),
              Dr = 4 * (Math.max(0, Math.min(Lr.height - 1, Math.floor((Sr * fr + br * Hr + kr * Yr) * Lr.height))) * Lr.width + nr);
            Lr.pixels[Dr + 3] < ar || (qr[ir] = Fr, Br[4 * ir] = Lr.pixels[Dr] * cr, Br[4 * ir + 1] = Lr.pixels[Dr + 1] * cr, Br[4 * ir + 2] = Lr.pixels[Dr + 2] * cr, Br[4 * ir + 3] = 255)
          }
      }
      return yr(Br, tr, pr), Br
    }
    let Rr = NaN,
      Nr = new Int32Array(0);

    function yr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lr => 0 !== rr[4 * Lr + 3];
      const sr = new Uint8Array(Lr * Lr);
      for (let br = 0; br < Lr * Lr; br++) sr[br] = pr(br) ? 1 : 0;
      const Kr = (rr, tr) => rr >= 0 && tr >= 0 && rr < Lr && tr < Lr && 0 === sr[tr * Lr + rr],
        Cr = new Float32Array(Lr * Lr).fill(1 / 0),
        kr = function(rr) {
          if (rr !== Rr) {
            const Lr = Math.ceil(rr + 1),
              tr = [];
            for (let pr = -Lr; pr <= Lr; pr++)
              for (let sr = -Lr; sr <= Lr; sr++) {
                const Lr = sr * sr + pr * pr;
                Lr > 0 && Lr < (rr + 1) ** 2 && tr.push(sr, pr, Lr)
              }
            Rr = rr, Nr = Int32Array.from(tr)
          }
          return Nr
        }(tr);
      for (let br = 0; br < Lr; br++)
        for (let rr = 0; rr < Lr; rr++) {
          if (1 === sr[br * Lr + rr] && (Kr(rr - 1, br) || Kr(rr + 1, br) || Kr(rr, br - 1) || Kr(rr, br + 1)))
            for (let tr = 0; tr < kr.length; tr += 3) {
              const pr = rr + kr[tr],
                sr = br + kr[tr + 1];
              if (pr >= 0 && sr >= 0 && pr < Lr && sr < Lr) {
                const rr = sr * Lr + pr;
                Cr[rr] = Math.min(Cr[rr], kr[tr + 2])
              }
            }
        }
      for (let Sr = 0; Sr < Lr * Lr; Sr++) 1 !== sr[Sr] && Cr[Sr] !== 1 / 0 && (rr.set(br, 4 * Sr), rr[4 * Sr + 3] = Math.round(255 * Math.min(1, tr + 1 - Math.sqrt(Cr[Sr]))))
    }
  },
  38263: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    const pr = {
      wait: function(rr) {
        return new Promise((Lr => {
          setTimeout(Lr, rr)
        }))
      },
      stallMs: 2e4
    };
    class sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pr;
        this.url = rr, this.options = Lr, this.timing = tr, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
      }
      ready() {
        if (null === this.fetched) {
          const rr = new AbortController;
          this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Lr => (this.fetchAbort === rr && (this.fetchAbort = null), Lr)))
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
      async fetchWithRetries(rr) {
        for (let Lr = 0;; Lr++) {
          const tr = new URL(this.url);
          if (Lr > 0 && tr.searchParams.set("cache-bust", `${Date.now()}-${Lr}`), await this.fetchWhole(tr, rr)) return this.scriptUrl = tr, !0;
          if (Lr >= 3 || rr.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lr), rr.aborted) return !1
        }
      }
      async fetchWhole(rr, Lr) {
        const tr = new AbortController;
        let pr;
        const sr = () => {
            clearTimeout(pr), pr = setTimeout((() => {
              tr.abort()
            }), this.timing.stallMs)
          },
          Kr = () => {
            tr.abort()
          };
        Lr.addEventListener("abort", Kr, {
          once: !0
        }), sr();
        try {
          var Cr;
          const Lr = await fetch(rr, {
            signal: tr.signal
          });
          if (!Lr.ok) return !1;
          const pr = null === (Cr = Lr.body) || void 0 === Cr ? void 0 : Cr.getReader();
          if (!pr) return !1;
          for (;;) {
            const {
              done: rr
            } = await pr.read();
            if (rr) return !0;
            sr()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pr), Lr.removeEventListener("abort", Kr)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);