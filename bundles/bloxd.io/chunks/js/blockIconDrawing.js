export const id = 2;
export const ids = [2];
export const modules = {
  38925: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      drawBlockIcon: () => Ze,
      drawBlockIconUrl: () => Se,
      getDrawnBlockIcon: () => ue,
      resetBlockIconDrawingForTests: () => me
    });
    var Be = Pe(38929);
    const fe = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Ee = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Ne = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Qe = 1e-6;

    function Fe(ee, Me, Pe, Be) {
      let {
        origin: fe,
        across: Ee,
        down: Ne,
        texture: Fe,
        rect: [ge, Ue, Ke, ke],
        shade: ie
      } = Be;
      const de = Ee.x * Ne.y - Ee.y * Ne.x;
      if (Math.abs(de) < 1e-9) return;
      const me = [fe.x, fe.x + Ee.x, fe.x + Ne.x, fe.x + Ee.x + Ne.x],
        Oe = [fe.y, fe.y + Ee.y, fe.y + Ne.y, fe.y + Ee.y + Ne.y],
        Re = Math.max(0, Math.floor(Math.min(...me))),
        ue = Math.min(Pe - 1, Math.ceil(Math.max(...me))),
        Ze = Math.max(0, Math.floor(Math.min(...Oe))),
        Se = Math.min(Pe - 1, Math.ceil(Math.max(...Oe)));
      for (let re = Ze; re <= Se; re++)
        for (let Be = Re; Be <= ue; Be++) {
          const me = Be + .5 - fe.x,
            Oe = re + .5 - fe.y,
            Re = (me * Ne.y - Oe * Ne.x) / de,
            ue = (Ee.x * Oe - Ee.y * me) / de;
          if (Re < -Qe || Re > 1 + Qe || ue < -Qe || ue > 1 + Qe) continue;
          const Ze = re * Pe + Be;
          Me[Ze] = 1;
          const Se = ge + Math.min(Math.max(Re, 0), 1) * (Ke - ge),
            Ie = Ue + Math.min(Math.max(ue, 0), 1) * (ke - Ue),
            De = Math.min(Fe.width - 1, Math.floor(Se * Fe.width)),
            be = 4 * (Math.min(Fe.height - 1, Math.floor(Ie * Fe.height)) * Fe.width + De),
            ve = Fe.pixels[be + 3] / 255;
          if (0 === ve) continue;
          const ne = 4 * Ze,
            Ae = ee[ne + 3] / 255 * (1 - ve),
            ae = ve + Ae;
          for (let Me = 0; Me < 3; Me++) ee[ne + Me] = (Fe.pixels[be + Me] * ie * ve + ee[ne + Me] * Ae) / ae;
          ee[ne + 3] = 255 * ae
        }
    }
    var ge = Pe(38933),
      Ue = Pe(35948);
    const Ke = new Map,
      ke = new Map,
      ie = new Map,
      de = new Map;

    function me() {
      Ke.clear(), ke.clear(), ie.clear(), de.clear()
    }

    function Oe(ee, Me, Pe) {
      return `${Me}|${Pe}|${ee}`
    }

    function Re(ee, Me, Pe) {
      let Be = ee.get(Me);
      return void 0 === Be && (Be = Pe().catch((Pe => {
        throw ee.delete(Me), Pe
      })), ee.set(Me, Be)), Be
    }

    function ue(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return ke.get(Oe(ee, Me, Pe))
    }

    function Ze(ee, Me, Pe, Be) {
      const fe = Oe(ee, Me, Pe);
      return Re(Ke, fe, (async () => {
        const Ee = await re(Be(ee), Me, Pe);
        return ke.set(fe, Ee), Ee
      }))
    }

    function Se(ee, Me, Pe, Be) {
      return Re(ie, Oe(ee, Me, Pe), (async () => {
        const fe = Be(ee),
          Ee = await (0, ge.d)(fe, Me, Pe);
        if (null !== Ee) return Ee;
        const Ne = await re(fe, Me, Pe);
        return (0, Ue.p)("encodeMs", (() => Ne.toDataURL()))
      }))
    }
    async function re(ee, Me, Pe) {
      let {
        top: Qe,
        left: ge,
        right: Ke,
        itemType: ke
      } = ee;
      const [ie, de, me] = await Promise.all([Ie(Qe), Ie(ge), Ie(Ke)]);
      return (0, Ue.l)(!1), (0, Ue.p)("rasterMs", (() => {
        const ee = function(ee, Me, Pe, fe) {
            const Ee = (0, Be.i)(Pe, fe),
              Ne = Ee * Be.d.across,
              Qe = Ee * Be.d.down,
              ge = Ee * Be.d.up,
              Ue = Math.max(...Me.boxes.map((ee => ee[4]))),
              Ke = Pe / 2,
              ke = Qe + (Pe - Qe - Qe - Ue * ge) / 2,
              ie = (ee, Me, Pe) => ({
                x: Ke + (ee - Pe) * Ne,
                y: ke - Qe + (ee + Pe) * Qe + (Ue - Me) * ge
              }),
              de = (ee, Pe, Be, fe, Ee, Ne) => ({
                origin: ee,
                across: {
                  x: Pe.x - ee.x,
                  y: Pe.y - ee.y
                },
                down: {
                  x: Be.x - ee.x,
                  y: Be.y - ee.y
                },
                texture: fe,
                rect: Me.cropFaces ? Ee : [0, 0, 1, 1],
                shade: Ne
              }),
              me = new Uint8ClampedArray(Pe * Pe * 4),
              Oe = new Uint8Array(Pe * Pe),
              Re = Be.e;
            for (const [Be, ue, Ze, Se, re, Ie] of Me.boxes) {
              const Me = de(ie(Se, re, Ie), ie(Se, re, Ze), ie(Se, ue, Ie), ee.right, [1 - Ie, 1 - re, 1 - Ze, 1 - ue], Re.right),
                fe = de(ie(Be, re, Ie), ie(Se, re, Ie), ie(Be, ue, Ie), ee.left, [Be, 1 - re, Se, 1 - ue], Re.left),
                Ee = de(ie(Be, re, Ze), ie(Se, re, Ze), ie(Be, re, Ie), ee.top, [Be, Ze, Se, Ie], Re.top);
              for (const ee of [Me, fe, Ee]) Fe(me, Oe, Pe, ee)
            }
            return (0, Be.l)(me, Pe, fe, (ee => 1 === Oe[ee])), me
          }({
            top: ie,
            left: de,
            right: me
          }, function(ee) {
            return "SlabBlock" === ee ? Ee : "StairsBlock" === ee ? Ne : fe
          }(ke), Me, Pe),
          Qe = document.createElement("canvas");
        Qe.width = Me, Qe.height = Me;
        const ge = Qe.getContext("2d", {
          willReadFrequently: !0
        });
        if (!ge) throw new Error("Failed to get 2D context");
        return ge.putImageData(new ImageData(ee, Me, Me), 0, 0), Qe
      }))
    }

    function Ie(ee) {
      return Re(de, ee, (async () => {
        const Me = await (0, ge.j)(ee);
        return (0, Ue.p)("textureMs", (() => {
          const ee = document.createElement("canvas");
          ee.width = Me.width, ee.height = Me.height;
          const Pe = ee.getContext("2d", {
            willReadFrequently: !0
          });
          if (!Pe) throw new Error("Failed to get 2D context");
          return Pe.drawImage(Me, 0, 0), {
            width: Me.width,
            height: Me.height,
            pixels: Pe.getImageData(0, 0, Me.width, Me.height).data
          }
        }))
      }))
    }
  },
  35948: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => de,
      d: () => ie,
      h: () => Ue,
      k: () => Ke,
      l: () => Fe,
      m: () => ge,
      p: () => Qe
    });
    var Be = Pe(4115),
      fe = Pe(26);
    const Ee = {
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

    function Ne() {
      return (0, Be.o)("frame")
    }

    function Qe(ee, Me) {
      if (!Ne()) return Me();
      const Pe = performance.now();
      try {
        return Me()
      } finally {
        const Me = performance.now() - Pe;
        Ee[ee] += Me, Ee.maxMs = Math.max(Ee.maxMs, Me)
      }
    }

    function Fe(ee) {
      Ne() && (ee ? Ee.modelPageDraws++ : Ee.pageDraws++)
    }

    function ge() {
      Ne() && Ee.workerDraws++
    }

    function Ue() {
      Ne() && Ee.workerAskedMs < 0 && (Ee.workerAskedMs = performance.now())
    }

    function Ke() {
      Ne() && Ee.workerStartedMs < 0 && (Ee.workerStartedMs = performance.now())
    }
    let ke = null;

    function ie() {
      return ke
    }

    function de() {
      return {
        ...Ee
      }
    }
    fe.i.subscribe("gameJoined", (() => {
      Ne() && (Ee.maxMs = 0, ke = {
        atJoin: de(),
        joinedMs: performance.now()
      })
    }))
  },
  38933: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ae,
      e: () => oe,
      g: () => Ie,
      j: () => Se,
      l: () => De
    });
    var Be = Pe(282),
      fe = Pe(105);
    const Ee = new(Pe(38566).c)(new URL(Pe.p + Pe.u(3), Pe.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ne = Pe(1924),
      Qe = Pe(2526),
      Fe = Pe(35948);
    const ge = 1e4,
      Ue = 3e4;
    let Ke = null,
      ke = null,
      ie = null,
      de = !1,
      me = 0;
    const Oe = new Map;
    let Re = null;
    const ue = new Map,
      Ze = new Map;

    function Se(ee) {
      const Me = new Promise(((Me, Pe) => {
        const Be = new Image;
        Be.crossOrigin = "anonymous", Be.fetchPriority = "high", Be.onload = () => {
          Me(Be)
        }, Be.onerror = () => {
          Pe(new Error(`A block icon's texture did not load: ${ee.slice(0,100)}`))
        }, Be.src = ee
      }));
      return (0, Qe.e)(Me)
    }

    function re(ee) {
      var Me, Pe;
      de || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ee}`), de = !0, null === (Me = Ke) || void 0 === Me || Me.terminate(), Ke = null, ke = null, ue.clear(), Ze.clear();
      for (const Be of Oe.values()) Be(null);
      Oe.clear(), null === (Pe = Re) || void 0 === Pe || Pe()
    }

    function Ie() {
      return null !== ke
    }

    function De() {
      return (0, Fe.h)(), ie ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Be.c.ios_icon_worker_v1 && (0, fe.isWebKit)()) return;
        try {
          Ke = await async function() {
            return await Ee.ready(), Ee.start()
          }()
        } catch (Qe) {
          return void re(`did not start (${String(Qe)})`)
        }
        let ee = () => {};
        const Me = new Promise((Me => {
          ee = Me
        }));
        Ke.onmessage = Me => {
          let {
            data: Pe
          } = Me;
          if ("started" === Pe.type) ke = Ke, (0, Fe.k)(), ee();
          else if ("failed" === Pe.type) re(`failed a draw (${Pe.message})`);
          else {
            var Be;
            const ee = Oe.get(Pe.id);
            ee && ((0, Fe.m)(), ee(Pe.url), Oe.delete(Pe.id)), null === (Be = Re) || void 0 === Be || Be()
          }
        }, Ke.onerror = Me => {
          Me.preventDefault(), re(`stopped (${Me.message||"its script did not load or run"})`), ee()
        };
        const Pe = `did not start in ${Ue/1e3} s`;
        await (0, Ne.n)(Me, Ue, Pe).catch((() => {
          re(Pe)
        }))
      }(), ie
    }

    function be() {
      if (null !== Re || 0 === Oe.size) return;
      const ee = new Promise((ee => {
          Re = ee
        })),
        Me = `did not answer in ${ge/1e3} s`;
      (0, Ne.n)(ee, ge, Me).then((() => {
        Re = null, be()
      }), (() => {
        Re = null, re(Me)
      }))
    }

    function ve(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ee.postMessage(Me, Pe)
    }

    function ne(ee, Me, Pe, Be) {
      let fe = Me.get(Pe);
      return void 0 === fe && (fe = Be().then((async Me => {
        let {
          image: Pe,
          request: Be
        } = Me;
        try {
          const Me = await createImageBitmap(Pe);
          ve(ee, Be(Me), [Me])
        } catch (fe) {
          re(`could not take an image (${String(fe)})`)
        }
      })), fe.catch((() => {
        Me.get(Pe) === fe && Me.delete(Pe)
      })), Me.set(Pe, fe)), fe
    }
    async function Ae(ee, Me) {
      De();
      const Pe = ke;
      if (null === Pe) return null;
      if (await ee(Pe), ke !== Pe) return null;
      const Be = ++me;
      return new Promise((ee => {
        Oe.set(Be, ee), ve(Pe, Me(Be)), be()
      }))
    }

    function ae(ee, Me, Pe) {
      return Ae((Me => Promise.all([ee.top, ee.left, ee.right].map((ee => function(ee, Me) {
        return ne(ee, ue, Me, (async () => ({
          image: await Se(Me),
          request: ee => ({
            type: "texture",
            url: Me,
            bitmap: ee
          })
        })))
      }(Me, ee))))), (Be => ({
        type: "draw",
        id: Be,
        ...ee,
        size: Me,
        outlineWidth: Pe
      })))
    }

    function oe(ee, Me, Pe, Be) {
      return Ae((Pe => function(ee, Me, Pe) {
        return ne(ee, Ze, Me, (async () => {
          const {
            texture: ee,
            ...Be
          } = await Pe();
          return {
            image: await Se(ee),
            request: ee => ({
              type: "model",
              name: Me,
              bitmap: ee,
              geometry: Be
            })
          }
        }))
      }(Pe, ee, Me)), (Me => ({
        type: "drawModel",
        id: Me,
        name: ee,
        size: Pe,
        outlineWidth: Be
      })))
    }
  },
  38929: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      e: () => Fe,
      i: () => Ne,
      l: () => ke,
      p: () => ge
    });
    const Be = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      fe = .6,
      Ee = {
        width: 2 * Be.across,
        height: 2 * Be.down + Be.up
      };

    function Ne(ee, Me) {
      const Pe = Me > 0 ? Me + 1 : 0,
        Ne = ee * fe - Me / Be.across;
      return Math.max(0, Math.min(Ne, (ee - 2 * Pe) / Ee.height))
    }
    const Qe = [15, 15, 15],
      Fe = {
        top: 1,
        left: .85,
        right: .7
      };

    function ge(ee, Me, Pe, Be) {
      const {
        vertices: fe,
        uvs: Qe,
        indices: Fe,
        shades: ge
      } = ee, Ue = function(ee, Me) {
        const Pe = Ne(ee, Me),
          Be = Ee.width * Pe,
          fe = Ee.height * Pe;
        return {
          left: (ee - Be) / 2,
          top: (ee - fe) / 2,
          width: Be,
          height: fe
        }
      }(Pe, Be), Ke = new Float32Array(fe.length);
      for (let Ee = 0; Ee < fe.length; Ee += 3) Ke[Ee] = Ue.left + fe[Ee] * Ue.width, Ke[Ee + 1] = Ue.top + fe[Ee + 1] * Ue.height, Ke[Ee + 2] = fe[Ee + 2];
      const ie = new Float32Array(Pe * Pe).fill(-1 / 0),
        de = new Uint8ClampedArray(Pe * Pe * 4),
        me = 255 * ee.alphaCutoff;
      for (let Ee = 0; Ee < Fe.length; Ee += 3) {
        const [ee, Be, fe] = [Fe[Ee], Fe[Ee + 1], Fe[Ee + 2]], [Ne, Ue, ke] = [3 * ee, 3 * Be, 3 * fe], [Oe, Re, ue, Ze, Se, re] = [Ke[Ne], Ke[Ne + 1], Ke[Ue], Ke[Ue + 1], Ke[ke], Ke[ke + 1]], Ie = (ue - Oe) * (re - Re) - (Se - Oe) * (Ze - Re);
        if (Math.abs(Ie) < 1e-9) continue;
        const De = ge[Ee / 3],
          [be, ve, ne, Ae, ae, oe] = [Qe[2 * ee], Qe[2 * ee + 1], Qe[2 * Be], Qe[2 * Be + 1], Qe[2 * fe], Qe[2 * fe + 1]],
          we = Math.max(0, Math.floor(Math.min(Oe, ue, Se))),
          Je = Math.min(Pe - 1, Math.ceil(Math.max(Oe, ue, Se))),
          Xe = Math.max(0, Math.floor(Math.min(Re, Ze, re))),
          le = Math.min(Pe - 1, Math.ceil(Math.max(Re, Ze, re)));
        for (let Ee = Xe; Ee <= le; Ee++)
          for (let ee = we; ee <= Je; ee++) {
            const [Be, fe] = [ee + .5, Ee + .5], Qe = ((Be - Oe) * (re - Re) - (Se - Oe) * (fe - Re)) / Ie, Fe = ((ue - Oe) * (fe - Re) - (Be - Oe) * (Ze - Re)) / Ie, ge = 1 - Qe - Fe;
            if (ge < 0 || Qe < 0 || Fe < 0) continue;
            const we = ge * Ke[Ne + 2] + Qe * Ke[Ue + 2] + Fe * Ke[ke + 2],
              Je = Ee * Pe + ee;
            if (we <= ie[Je]) continue;
            const Xe = Math.max(0, Math.min(Me.width - 1, Math.floor((ge * be + Qe * ne + Fe * ae) * Me.width))),
              le = 4 * (Math.max(0, Math.min(Me.height - 1, Math.floor((ge * ve + Qe * Ae + Fe * oe) * Me.height))) * Me.width + Xe);
            Me.pixels[le + 3] < me || (ie[Je] = we, de[4 * Je] = Me.pixels[le] * De, de[4 * Je + 1] = Me.pixels[le + 1] * De, de[4 * Je + 2] = Me.pixels[le + 2] * De, de[4 * Je + 3] = 255)
          }
      }
      return ke(de, Pe, Be), de
    }
    let Ue = NaN,
      Ke = new Int32Array(0);

    function ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me => 0 !== ee[4 * Me + 3];
      const fe = new Uint8Array(Me * Me);
      for (let Qe = 0; Qe < Me * Me; Qe++) fe[Qe] = Be(Qe) ? 1 : 0;
      const Ee = (ee, Pe) => ee >= 0 && Pe >= 0 && ee < Me && Pe < Me && 0 === fe[Pe * Me + ee],
        Ne = new Float32Array(Me * Me).fill(1 / 0),
        Fe = function(ee) {
          if (ee !== Ue) {
            const Me = Math.ceil(ee + 1),
              Pe = [];
            for (let Be = -Me; Be <= Me; Be++)
              for (let fe = -Me; fe <= Me; fe++) {
                const Me = fe * fe + Be * Be;
                Me > 0 && Me < (ee + 1) ** 2 && Pe.push(fe, Be, Me)
              }
            Ue = ee, Ke = Int32Array.from(Pe)
          }
          return Ke
        }(Pe);
      for (let Qe = 0; Qe < Me; Qe++)
        for (let ee = 0; ee < Me; ee++) {
          if (1 === fe[Qe * Me + ee] && (Ee(ee - 1, Qe) || Ee(ee + 1, Qe) || Ee(ee, Qe - 1) || Ee(ee, Qe + 1)))
            for (let Pe = 0; Pe < Fe.length; Pe += 3) {
              const Be = ee + Fe[Pe],
                fe = Qe + Fe[Pe + 1];
              if (Be >= 0 && fe >= 0 && Be < Me && fe < Me) {
                const ee = fe * Me + Be;
                Ne[ee] = Math.min(Ne[ee], Fe[Pe + 2])
              }
            }
        }
      for (let ge = 0; ge < Me * Me; ge++) 1 !== fe[ge] && Ne[ge] !== 1 / 0 && (ee.set(Qe, 4 * ge), ee[4 * ge + 3] = Math.round(255 * Math.min(1, Pe + 1 - Math.sqrt(Ne[ge]))))
    }
  },
  38566: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    const Be = {
      wait: function(ee) {
        return new Promise((Me => {
          setTimeout(Me, ee)
        }))
      },
      stallMs: 2e4
    };
    class fe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Be;
        this.url = ee, this.options = Me, this.timing = Pe, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Me => (this.fetchAbort === ee && (this.fetchAbort = null), Me)))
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
        for (let Me = 0;; Me++) {
          const Pe = new URL(this.url);
          if (Me > 0 && Pe.searchParams.set("cache-bust", `${Date.now()}-${Me}`), await this.fetchWhole(Pe, ee)) return this.scriptUrl = Pe, !0;
          if (Me >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Me), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Me) {
        const Pe = new AbortController;
        let Be;
        const fe = () => {
            clearTimeout(Be), Be = setTimeout((() => {
              Pe.abort()
            }), this.timing.stallMs)
          },
          Ee = () => {
            Pe.abort()
          };
        Me.addEventListener("abort", Ee, {
          once: !0
        }), fe();
        try {
          var Ne;
          const Me = await fetch(ee, {
            signal: Pe.signal
          });
          if (!Me.ok) return !1;
          const Be = null === (Ne = Me.body) || void 0 === Ne ? void 0 : Ne.getReader();
          if (!Be) return !1;
          for (;;) {
            const {
              done: ee
            } = await Be.read();
            if (ee) return !0;
            fe()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Be), Me.removeEventListener("abort", Ee)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);