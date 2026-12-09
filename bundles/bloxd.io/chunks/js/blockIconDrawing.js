export const id = 2;
export const ids = [2];
export const modules = {
  40066: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      drawBlockIcon: () => pe,
      drawBlockIconUrl: () => ce,
      getDrawnBlockIcon: () => me,
      resetBlockIconDrawingForTests: () => fe
    });
    var le = je(40070);
    const Me = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      ae = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Re = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const ne = 1e-6;

    function Ye(ee, Qe, je, le) {
      let {
        origin: Me,
        across: ae,
        down: Re,
        texture: Ye,
        rect: [re, oe, Ke, ie],
        shade: Ae
      } = le;
      const we = ae.x * Re.y - ae.y * Re.x;
      if (Math.abs(we) < 1e-9) return;
      const fe = [Me.x, Me.x + ae.x, Me.x + Re.x, Me.x + ae.x + Re.x],
        Ne = [Me.y, Me.y + ae.y, Me.y + Re.y, Me.y + ae.y + Re.y],
        Pe = Math.max(0, Math.floor(Math.min(...fe))),
        me = Math.min(je - 1, Math.ceil(Math.max(...fe))),
        pe = Math.max(0, Math.floor(Math.min(...Ne))),
        ce = Math.min(je - 1, Math.ceil(Math.max(...Ne)));
      for (let ve = pe; ve <= ce; ve++)
        for (let le = Pe; le <= me; le++) {
          const fe = le + .5 - Me.x,
            Ne = ve + .5 - Me.y,
            Pe = (fe * Re.y - Ne * Re.x) / we,
            me = (ae.x * Ne - ae.y * fe) / we;
          if (Pe < -ne || Pe > 1 + ne || me < -ne || me > 1 + ne) continue;
          const pe = ve * je + le;
          Qe[pe] = 1;
          const ce = re + Math.min(Math.max(Pe, 0), 1) * (Ke - re),
            Se = oe + Math.min(Math.max(me, 0), 1) * (ie - oe),
            he = Math.min(Ye.width - 1, Math.floor(ce * Ye.width)),
            Ge = 4 * (Math.min(Ye.height - 1, Math.floor(Se * Ye.height)) * Ye.width + he),
            Fe = Ye.pixels[Ge + 3] / 255;
          if (0 === Fe) continue;
          const ge = 4 * pe,
            te = ee[ge + 3] / 255 * (1 - Fe),
            Be = Fe + te;
          for (let Qe = 0; Qe < 3; Qe++) ee[ge + Qe] = (Ye.pixels[Ge + Qe] * Ae * Fe + ee[ge + Qe] * te) / Be;
          ee[ge + 3] = 255 * Be
        }
    }
    var re = je(40078),
      oe = je(36941);
    const Ke = new Map,
      ie = new Map,
      Ae = new Map,
      we = new Map;

    function fe() {
      Ke.clear(), ie.clear(), Ae.clear(), we.clear()
    }

    function Ne(ee, Qe, je) {
      return `${Qe}|${je}|${ee}`
    }

    function Pe(ee, Qe, je) {
      let le = ee.get(Qe);
      return void 0 === le && (le = je().catch((je => {
        throw ee.delete(Qe), je
      })), ee.set(Qe, le)), le
    }

    function me(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return ie.get(Ne(ee, Qe, je))
    }

    function pe(ee, Qe, je, le) {
      const Me = Ne(ee, Qe, je);
      return Pe(Ke, Me, (async () => {
        const ae = await ve(le(ee), Qe, je);
        return ie.set(Me, ae), ae
      }))
    }

    function ce(ee, Qe, je, le) {
      return Pe(Ae, Ne(ee, Qe, je), (async () => {
        const Me = le(ee),
          ae = await (0, re.e)(Me, Qe, je);
        if (null !== ae) return ae;
        const Re = await ve(Me, Qe, je);
        return (0, oe.u)("encodeMs", (() => Re.toDataURL()))
      }))
    }
    async function ve(ee, Qe, je) {
      let {
        top: ne,
        left: re,
        right: Ke,
        itemType: ie
      } = ee;
      const [Ae, we, fe] = await Promise.all([Se(ne), Se(re), Se(Ke)]);
      return (0, oe.n)(!1), (0, oe.u)("rasterMs", (() => {
        const ee = function(ee, Qe, je, Me) {
            const ae = (0, le.h)(je, Me),
              Re = ae * le.c.across,
              ne = ae * le.c.down,
              re = ae * le.c.up,
              oe = Math.max(...Qe.boxes.map((ee => ee[4]))),
              Ke = je / 2,
              ie = ne + (je - ne - ne - oe * re) / 2,
              Ae = (ee, Qe, je) => ({
                x: Ke + (ee - je) * Re,
                y: ie - ne + (ee + je) * ne + (oe - Qe) * re
              }),
              we = (ee, je, le, Me, ae, Re) => ({
                origin: ee,
                across: {
                  x: je.x - ee.x,
                  y: je.y - ee.y
                },
                down: {
                  x: le.x - ee.x,
                  y: le.y - ee.y
                },
                texture: Me,
                rect: Qe.cropFaces ? ae : [0, 0, 1, 1],
                shade: Re
              }),
              fe = new Uint8ClampedArray(je * je * 4),
              Ne = new Uint8Array(je * je),
              Pe = le.d;
            for (const [le, me, pe, ce, ve, Se] of Qe.boxes) {
              const Qe = we(Ae(ce, ve, Se), Ae(ce, ve, pe), Ae(ce, me, Se), ee.right, [1 - Se, 1 - ve, 1 - pe, 1 - me], Pe.right),
                Me = we(Ae(le, ve, Se), Ae(ce, ve, Se), Ae(le, me, Se), ee.left, [le, 1 - ve, ce, 1 - me], Pe.left),
                ae = we(Ae(le, ve, pe), Ae(ce, ve, pe), Ae(le, ve, Se), ee.top, [le, pe, ce, Se], Pe.top);
              for (const ee of [Qe, Me, ae]) Ye(fe, Ne, je, ee)
            }
            return (0, le.j)(fe, je, Me, (ee => 1 === Ne[ee])), fe
          }({
            top: Ae,
            left: we,
            right: fe
          }, function(ee) {
            return "SlabBlock" === ee ? ae : "StairsBlock" === ee ? Re : Me
          }(ie), Qe, je),
          ne = document.createElement("canvas");
        ne.width = Qe, ne.height = Qe;
        const re = ne.getContext("2d", {
          willReadFrequently: !0
        });
        if (!re) throw new Error("Failed to get 2D context");
        return re.putImageData(new ImageData(ee, Qe, Qe), 0, 0), ne
      }))
    }

    function Se(ee) {
      return Pe(we, ee, (async () => {
        const Qe = await (0, re.k)(ee);
        return (0, oe.u)("textureMs", (() => {
          const ee = document.createElement("canvas");
          ee.width = Qe.width, ee.height = Qe.height;
          const je = ee.getContext("2d", {
            willReadFrequently: !0
          });
          if (!je) throw new Error("Failed to get 2D context");
          return je.drawImage(Qe, 0, 0), {
            width: Qe.width,
            height: Qe.height,
            pixels: je.getImageData(0, 0, Qe.width, Qe.height).data
          }
        }))
      }))
    }
  },
  36941: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => we,
      f: () => Ae,
      j: () => oe,
      l: () => Ke,
      n: () => Ye,
      q: () => re,
      u: () => ne
    });
    var le = je(4462),
      Me = je(28);
    const ae = {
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

    function Re() {
      return (0, le.v)("frame")
    }

    function ne(ee, Qe) {
      if (!Re()) return Qe();
      const je = performance.now();
      try {
        return Qe()
      } finally {
        const Qe = performance.now() - je;
        ae[ee] += Qe, ae.maxMs = Math.max(ae.maxMs, Qe)
      }
    }

    function Ye(ee) {
      Re() && (ee ? ae.modelPageDraws++ : ae.pageDraws++)
    }

    function re() {
      Re() && ae.workerDraws++
    }

    function oe() {
      Re() && ae.workerAskedMs < 0 && (ae.workerAskedMs = performance.now())
    }

    function Ke() {
      Re() && ae.workerStartedMs < 0 && (ae.workerStartedMs = performance.now())
    }
    let ie = null;

    function Ae() {
      return ie
    }

    function we() {
      return {
        ...ae
      }
    }
    Me.i.subscribe("gameJoined", (() => {
      Re() && (ae.maxMs = 0, ie = {
        atJoin: we(),
        joinedMs: performance.now()
      })
    }))
  },
  40078: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Be,
      g: () => ze,
      h: () => Se,
      k: () => ce,
      m: () => he
    });
    var le = je(918),
      Me = je(117);
    const ae = new(je(39426).e)(new URL(je.p + je.u(3), je.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Re = je(1162),
      ne = je(2733),
      Ye = je(36941);
    const re = 1e4,
      oe = 3e4;
    let Ke = null,
      ie = null,
      Ae = null,
      we = !1,
      fe = 0;
    const Ne = new Map;
    let Pe = null;
    const me = new Map,
      pe = new Map;

    function ce(ee) {
      const Qe = new Promise(((Qe, je) => {
        const le = new Image;
        le.crossOrigin = "anonymous", le.fetchPriority = "high", le.onload = () => {
          Qe(le)
        }, le.onerror = () => {
          je(new Error(`A block icon's texture did not load: ${ee.slice(0,100)}`))
        }, le.src = ee
      }));
      return (0, ne.d)(Qe)
    }

    function ve(ee) {
      var Qe, je;
      we || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ee}`), we = !0, null === (Qe = Ke) || void 0 === Qe || Qe.terminate(), Ke = null, ie = null, me.clear(), pe.clear();
      for (const le of Ne.values()) le(null);
      Ne.clear(), null === (je = Pe) || void 0 === je || je()
    }

    function Se() {
      return null !== ie
    }

    function he() {
      return (0, Ye.j)(), Ae ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === le.e.ios_icon_worker_v1 && (0, Me.isWebKit)()) return;
        try {
          Ke = await async function() {
            return await ae.ready(), ae.start()
          }()
        } catch (ne) {
          return void ve(`did not start (${String(ne)})`)
        }
        let ee = () => {};
        const Qe = new Promise((Qe => {
          ee = Qe
        }));
        Ke.onmessage = Qe => {
          let {
            data: je
          } = Qe;
          if ("started" === je.type) ie = Ke, (0, Ye.l)(), ee();
          else if ("failed" === je.type) ve(`failed a draw (${je.message})`);
          else {
            var le;
            const ee = Ne.get(je.id);
            ee && ((0, Ye.q)(), ee(je.url), Ne.delete(je.id)), null === (le = Pe) || void 0 === le || le()
          }
        }, Ke.onerror = Qe => {
          Qe.preventDefault(), ve(`stopped (${Qe.message||"its script did not load or run"})`), ee()
        };
        const je = `did not start in ${oe/1e3} s`;
        await (0, Re.i)(Qe, oe, je).catch((() => {
          ve(je)
        }))
      }(), Ae
    }

    function Ge() {
      if (null !== Pe || 0 === Ne.size) return;
      const ee = new Promise((ee => {
          Pe = ee
        })),
        Qe = `did not answer in ${re/1e3} s`;
      (0, Re.i)(ee, re, Qe).then((() => {
        Pe = null, Ge()
      }), (() => {
        Pe = null, ve(Qe)
      }))
    }

    function Fe(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ee.postMessage(Qe, je)
    }

    function ge(ee, Qe, je, le) {
      let Me = Qe.get(je);
      return void 0 === Me && (Me = le().then((async Qe => {
        let {
          image: je,
          request: le
        } = Qe;
        try {
          const Qe = await createImageBitmap(je);
          Fe(ee, le(Qe), [Qe])
        } catch (Me) {
          ve(`could not take an image (${String(Me)})`)
        }
      })), Me.catch((() => {
        Qe.get(je) === Me && Qe.delete(je)
      })), Qe.set(je, Me)), Me
    }
    async function te(ee, Qe) {
      he();
      const je = ie;
      if (null === je) return null;
      if (await ee(je), ie !== je) return null;
      const le = ++fe;
      return new Promise((ee => {
        Ne.set(le, ee), Fe(je, Qe(le)), Ge()
      }))
    }

    function Be(ee, Qe, je) {
      return te((Qe => Promise.all([ee.top, ee.left, ee.right].map((ee => function(ee, Qe) {
        return ge(ee, me, Qe, (async () => ({
          image: await ce(Qe),
          request: ee => ({
            type: "texture",
            url: Qe,
            bitmap: ee
          })
        })))
      }(Qe, ee))))), (le => ({
        type: "draw",
        id: le,
        ...ee,
        size: Qe,
        outlineWidth: je
      })))
    }

    function ze(ee, Qe, je, le) {
      return te((je => function(ee, Qe, je) {
        return ge(ee, pe, Qe, (async () => {
          const {
            texture: ee,
            ...le
          } = await je();
          return {
            image: await ce(ee),
            request: ee => ({
              type: "model",
              name: Qe,
              bitmap: ee,
              geometry: le
            })
          }
        }))
      }(je, ee, Qe)), (Qe => ({
        type: "drawModel",
        id: Qe,
        name: ee,
        size: je,
        outlineWidth: le
      })))
    }
  },
  40070: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      d: () => Ye,
      h: () => Re,
      j: () => ie,
      m: () => re
    });
    const le = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Me = .6,
      ae = {
        width: 2 * le.across,
        height: 2 * le.down + le.up
      };

    function Re(ee, Qe) {
      const je = Qe > 0 ? Qe + 1 : 0,
        Re = ee * Me - Qe / le.across;
      return Math.max(0, Math.min(Re, (ee - 2 * je) / ae.height))
    }
    const ne = [15, 15, 15],
      Ye = {
        top: 1,
        left: .85,
        right: .7
      };

    function re(ee, Qe, je, le) {
      const {
        vertices: Me,
        uvs: ne,
        indices: Ye,
        shades: re
      } = ee, oe = function(ee, Qe) {
        const je = Re(ee, Qe),
          le = ae.width * je,
          Me = ae.height * je;
        return {
          left: (ee - le) / 2,
          top: (ee - Me) / 2,
          width: le,
          height: Me
        }
      }(je, le), Ke = new Float32Array(Me.length);
      for (let ae = 0; ae < Me.length; ae += 3) Ke[ae] = oe.left + Me[ae] * oe.width, Ke[ae + 1] = oe.top + Me[ae + 1] * oe.height, Ke[ae + 2] = Me[ae + 2];
      const Ae = new Float32Array(je * je).fill(-1 / 0),
        we = new Uint8ClampedArray(je * je * 4),
        fe = 255 * ee.alphaCutoff;
      for (let ae = 0; ae < Ye.length; ae += 3) {
        const [ee, le, Me] = [Ye[ae], Ye[ae + 1], Ye[ae + 2]], [Re, oe, ie] = [3 * ee, 3 * le, 3 * Me], [Ne, Pe, me, pe, ce, ve] = [Ke[Re], Ke[Re + 1], Ke[oe], Ke[oe + 1], Ke[ie], Ke[ie + 1]], Se = (me - Ne) * (ve - Pe) - (ce - Ne) * (pe - Pe);
        if (Math.abs(Se) < 1e-9) continue;
        const he = re[ae / 3],
          [Ge, Fe, ge, te, Be, ze] = [ne[2 * ee], ne[2 * ee + 1], ne[2 * le], ne[2 * le + 1], ne[2 * Me], ne[2 * Me + 1]],
          Le = Math.max(0, Math.floor(Math.min(Ne, me, ce))),
          Te = Math.min(je - 1, Math.ceil(Math.max(Ne, me, ce))),
          Ue = Math.max(0, Math.floor(Math.min(Pe, pe, ve))),
          qe = Math.min(je - 1, Math.ceil(Math.max(Pe, pe, ve)));
        for (let ae = Ue; ae <= qe; ae++)
          for (let ee = Le; ee <= Te; ee++) {
            const [le, Me] = [ee + .5, ae + .5], ne = ((le - Ne) * (ve - Pe) - (ce - Ne) * (Me - Pe)) / Se, Ye = ((me - Ne) * (Me - Pe) - (le - Ne) * (pe - Pe)) / Se, re = 1 - ne - Ye;
            if (re < 0 || ne < 0 || Ye < 0) continue;
            const Le = re * Ke[Re + 2] + ne * Ke[oe + 2] + Ye * Ke[ie + 2],
              Te = ae * je + ee;
            if (Le <= Ae[Te]) continue;
            const Ue = Math.max(0, Math.min(Qe.width - 1, Math.floor((re * Ge + ne * ge + Ye * Be) * Qe.width))),
              qe = 4 * (Math.max(0, Math.min(Qe.height - 1, Math.floor((re * Fe + ne * te + Ye * ze) * Qe.height))) * Qe.width + Ue);
            Qe.pixels[qe + 3] < fe || (Ae[Te] = Le, we[4 * Te] = Qe.pixels[qe] * he, we[4 * Te + 1] = Qe.pixels[qe + 1] * he, we[4 * Te + 2] = Qe.pixels[qe + 2] * he, we[4 * Te + 3] = 255)
          }
      }
      return ie(we, je, le), we
    }
    let oe = NaN,
      Ke = new Int32Array(0);

    function ie(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qe => 0 !== ee[4 * Qe + 3];
      const Me = new Uint8Array(Qe * Qe);
      for (let ne = 0; ne < Qe * Qe; ne++) Me[ne] = le(ne) ? 1 : 0;
      const ae = (ee, je) => ee >= 0 && je >= 0 && ee < Qe && je < Qe && 0 === Me[je * Qe + ee],
        Re = new Float32Array(Qe * Qe).fill(1 / 0),
        Ye = function(ee) {
          if (ee !== oe) {
            const Qe = Math.ceil(ee + 1),
              je = [];
            for (let le = -Qe; le <= Qe; le++)
              for (let Me = -Qe; Me <= Qe; Me++) {
                const Qe = Me * Me + le * le;
                Qe > 0 && Qe < (ee + 1) ** 2 && je.push(Me, le, Qe)
              }
            oe = ee, Ke = Int32Array.from(je)
          }
          return Ke
        }(je);
      for (let ne = 0; ne < Qe; ne++)
        for (let ee = 0; ee < Qe; ee++) {
          if (1 === Me[ne * Qe + ee] && (ae(ee - 1, ne) || ae(ee + 1, ne) || ae(ee, ne - 1) || ae(ee, ne + 1)))
            for (let je = 0; je < Ye.length; je += 3) {
              const le = ee + Ye[je],
                Me = ne + Ye[je + 1];
              if (le >= 0 && Me >= 0 && le < Qe && Me < Qe) {
                const ee = Me * Qe + le;
                Re[ee] = Math.min(Re[ee], Ye[je + 2])
              }
            }
        }
      for (let re = 0; re < Qe * Qe; re++) 1 !== Me[re] && Re[re] !== 1 / 0 && (ee.set(ne, 4 * re), ee[4 * re + 3] = Math.round(255 * Math.min(1, je + 1 - Math.sqrt(Re[re]))))
    }
  },
  39426: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    const le = {
      wait: function(ee) {
        return new Promise((Qe => {
          setTimeout(Qe, ee)
        }))
      },
      stallMs: 2e4
    };
    class Me {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : le;
        this.url = ee, this.options = Qe, this.timing = je, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Qe => (this.fetchAbort === ee && (this.fetchAbort = null), Qe)))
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
      async fetchWithRetries(ee) {
        for (let Qe = 0;; Qe++) {
          const je = new URL(this.url);
          if (Qe > 0 && je.searchParams.set("cache-bust", `${Date.now()}-${Qe}`), await this.fetchWhole(je, ee)) return this.scriptUrl = je, !0;
          if (Qe >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qe), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Qe) {
        const je = new AbortController;
        let le;
        const Me = () => {
            clearTimeout(le), le = setTimeout((() => {
              je.abort()
            }), this.timing.stallMs)
          },
          ae = () => {
            je.abort()
          };
        Qe.addEventListener("abort", ae, {
          once: !0
        }), Me();
        try {
          var Re;
          const Qe = await fetch(ee, {
            signal: je.signal
          });
          if (!Qe.ok) return !1;
          const le = null === (Re = Qe.body) || void 0 === Re ? void 0 : Re.getReader();
          if (!le) return !1;
          for (;;) {
            const {
              done: ee
            } = await le.read();
            if (ee) return !0;
            Me()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(le), Qe.removeEventListener("abort", ae)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);