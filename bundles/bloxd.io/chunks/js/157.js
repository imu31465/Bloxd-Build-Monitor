export const id = 157;
export const ids = [157];
export const modules = {
  7575: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      loadPageShaderPackCompiler: () => Ij
    });
    var dt = {};
    bt.r(dt), bt.d(dt, {
      TWt: () => qt,
      Hjt: () => Kt,
      default: () => Et,
      nWt: () => Wt,
      rWt: () => Dt,
      initSync: () => Xt,
      SJ: () => Qt,
      Hqt: () => Ct,
      iWt: () => Jt,
      RWt: () => Vt,
      sG: () => pt,
      zWt: () => It,
      vG: () => Tt,
      lWt: () => nt
    });
    class qt {
      static __wrap(tt) {
        const jt = Object.create(qt.prototype);
        return jt.__wbg_ptr = tt, rt.register(jt, jt.__wbg_ptr, jt), jt
      }
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, rt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Pt.Hp2V(tt, 0)
      }
      get BWt() {
        let tt, jt;
        try {
          const bt = Pt.yZLf(this.__wbg_ptr);
          return tt = bt[0], jt = bt[1], Yt(bt[0], bt[1])
        } finally {
          Pt.eQoZ(tt, jt, 1)
        }
      }
      get features() {
        const tt = Pt.K8sX(this.__wbg_ptr);
        var jt = Rt(tt[0], tt[1]);
        return Pt.eQoZ(tt[0], 4 * tt[1], 4), jt
      }
      get hooks() {
        const tt = Pt.C4yU(this.__wbg_ptr);
        var jt = zt(tt[0], tt[1]).slice();
        return Pt.eQoZ(tt[0], 1 * tt[1], 1), jt
      }
      mapValidationMessage(tt, jt, bt, dt, qt) {
        let Kt, Wt;
        try {
          const Ct = Pt.D61m(this.__wbg_ptr, tt, jt, bt, it(dt), it(qt));
          var Dt = Ct[0],
            Qt = Ct[1];
          if (Ct[3]) throw Dt = 0, Qt = 0, mt(Ct[2]);
          return Kt = Dt, Wt = Qt, Yt(Dt, Qt)
        } finally {
          Pt.eQoZ(Kt, Wt, 1)
        }
      }
      get moduleCodes() {
        const tt = Pt.nxLx(this.__wbg_ptr);
        var jt = Rt(tt[0], tt[1]);
        return Pt.eQoZ(tt[0], 4 * tt[1], 4), jt
      }
      get YWt() {
        let tt, jt;
        try {
          const bt = Pt.NnbI(this.__wbg_ptr);
          return tt = bt[0], jt = bt[1], Yt(bt[0], bt[1])
        } finally {
          Pt.eQoZ(tt, jt, 1)
        }
      }
      get reads() {
        const tt = Pt.Ol3J(this.__wbg_ptr);
        var jt = Rt(tt[0], tt[1]);
        return Pt.eQoZ(tt[0], 4 * tt[1], 4), jt
      }
      get validationModuleCodes() {
        const tt = Pt.hTTN(this.__wbg_ptr);
        var jt = Rt(tt[0], tt[1]);
        return Pt.eQoZ(tt[0], 4 * tt[1], 4), jt
      }
      get validationModuleKeys() {
        const tt = Pt.gkwc(this.__wbg_ptr);
        var jt = zt(tt[0], tt[1]).slice();
        return Pt.eQoZ(tt[0], 1 * tt[1], 1), jt
      }
      get variantFlags() {
        const tt = Pt.Jsq9(this.__wbg_ptr);
        var jt = zt(tt[0], tt[1]).slice();
        return Pt.eQoZ(tt[0], 1 * tt[1], 1), jt
      }
    }

    function Kt(tt, jt, bt, dt, Kt, Wt, Dt) {
      const Qt = st(tt, Pt.SR3H),
        Ct = ut,
        Jt = st(jt, Pt.SR3H),
        Vt = ut,
        pt = st(bt, Pt.SR3H),
        It = ut,
        Tt = ct(dt, Pt.SR3H),
        nt = ut,
        ot = st(Kt, Pt.SR3H),
        rt = ut,
        it = st(Wt, Pt.SR3H),
        Rt = ut,
        zt = st(Dt, Pt.SR3H),
        lt = ut,
        Bt = Pt.sr6y(Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt);
      if (Bt[2]) throw mt(Bt[1]);
      return qt.__wrap(Bt[0])
    }

    function Wt() {
      const tt = Pt.T4SP();
      var jt = Rt(tt[0], tt[1]);
      return Pt.eQoZ(tt[0], 4 * tt[1], 4), jt
    }

    function Dt() {
      const tt = Pt.IyMU();
      var jt = Rt(tt[0], tt[1]);
      return Pt.eQoZ(tt[0], 4 * tt[1], 4), jt
    }

    function Qt() {
      Pt.sFgi()
    }

    function Ct(tt, jt, bt, dt, qt) {
      let Kt, Wt;
      try {
        const Ct = st(tt, Pt.SR3H),
          Jt = ut,
          Vt = ct(jt, Pt.SR3H),
          pt = ut,
          It = st(bt, Pt.SR3H),
          Tt = ut,
          nt = ct(dt, Pt.SR3H),
          ot = ut,
          rt = function(tt, jt) {
            const bt = jt(1 * tt.length, 1) >>> 0;
            return Ot().set(tt, bt / 1), ut = tt.length, bt
          }(qt, Pt.SR3H),
          it = ut,
          Rt = Pt.lKpG(Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it);
        var Dt = Rt[0],
          Qt = Rt[1];
        if (Rt[3]) throw Dt = 0, Qt = 0, mt(Rt[2]);
        return Kt = Dt, Wt = Qt, Yt(Dt, Qt)
      } finally {
        Pt.eQoZ(Kt, Wt, 1)
      }
    }

    function Jt() {
      let tt, jt;
      try {
        const bt = Pt.v2Xr();
        return tt = bt[0], jt = bt[1], Yt(bt[0], bt[1])
      } finally {
        Pt.eQoZ(tt, jt, 1)
      }
    }

    function Vt(tt) {
      let jt, bt;
      try {
        const Kt = Pt.WsQX(tt);
        var dt = Kt[0],
          qt = Kt[1];
        if (Kt[3]) throw dt = 0, qt = 0, mt(Kt[2]);
        return jt = dt, bt = qt, Yt(dt, qt)
      } finally {
        Pt.eQoZ(jt, bt, 1)
      }
    }

    function pt() {
      return Pt.zol6() >>> 0
    }

    function It() {
      let tt, jt;
      try {
        const bt = Pt.tMDn();
        return tt = bt[0], jt = bt[1], Yt(bt[0], bt[1])
      } finally {
        Pt.eQoZ(tt, jt, 1)
      }
    }

    function Tt(tt, jt) {
      let bt, dt;
      try {
        const Wt = st(tt, Pt.SR3H),
          Dt = ut,
          Qt = ct(jt, Pt.SR3H),
          Ct = ut,
          Jt = Pt.ckDw(Wt, Dt, Qt, Ct);
        var qt = Jt[0],
          Kt = Jt[1];
        if (Jt[3]) throw qt = 0, Kt = 0, mt(Jt[2]);
        return bt = qt, dt = Kt, Yt(qt, Kt)
      } finally {
        Pt.eQoZ(bt, dt, 1)
      }
    }

    function nt(tt) {
      let jt, bt;
      try {
        const Kt = Pt.qKxM(it(tt));
        var dt = Kt[0],
          qt = Kt[1];
        if (Kt[3]) throw dt = 0, qt = 0, mt(Kt[2]);
        return jt = dt, bt = qt, Yt(dt, qt)
      } finally {
        Pt.eQoZ(jt, bt, 1)
      }
    }

    function ot() {
      return {
        __proto__: null,
        lZFg: {
          __proto__: null,
          EWCJ: function(tt, jt) {
            return it(Error(Yt(tt, jt)))
          },
          srhx: function(tt) {
            return null === St(tt)
          },
          rPEi: function(tt) {
            return "string" === typeof St(tt)
          },
          Lpy7: function(tt, jt) {
            const bt = St(jt),
              dt = "string" === typeof bt ? bt : void 0;
            var qt, Kt = void 0 === (qt = dt) || null === qt ? 0 : function(tt, jt, bt) {
                if (void 0 === bt) {
                  const bt = xt.encode(tt),
                    dt = jt(bt.length, 1) >>> 0;
                  return Ot().subarray(dt, dt + bt.length).set(bt), ut = bt.length, dt
                }
                let dt = tt.length,
                  qt = jt(dt, 1) >>> 0;
                const Kt = Ot();
                let Wt = 0;
                for (; Wt < dt; Wt++) {
                  const jt = tt.charCodeAt(Wt);
                  if (jt > 127) break;
                  Kt[qt + Wt] = jt
                }
                if (Wt !== dt) {
                  0 !== Wt && (tt = tt.slice(Wt)), qt = bt(qt, dt, dt = Wt + 3 * tt.length, 1) >>> 0;
                  const jt = Ot().subarray(qt + Wt, qt + dt);
                  Wt += xt.encodeInto(tt, jt).written, qt = bt(qt, dt, Wt, 1) >>> 0
                }
                return ut = Wt, qt
              }(dt, Pt.SR3H, Pt.S0HY),
              Wt = ut;
            Bt().setInt32(tt + 4, Wt, !0), Bt().setInt32(tt + 0, Kt, !0)
          },
          cBuo: function(tt, jt) {
            throw new Error(Yt(tt, jt))
          },
          NxEP: function(tt, jt) {
            return St(tt).charCodeAt(jt >>> 0)
          },
          XMep: function(tt, jt) {
            console.error(Yt(tt, jt))
          },
          yqVv: function(tt) {
            return St(tt).length
          },
          K2e6: function(tt, jt) {
            return it(Yt(tt, jt))
          },
          jqar: function(tt) {
            mt(tt)
          }
        }
      }
    }
    Symbol.dispose && (qt.prototype[Symbol.dispose] = qt.prototype.free);
    const rt = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => Pt.Hp2V(tt, 1)));

    function it(tt) {
      Ht === Mt.length && Mt.push(Mt.length + 1);
      const jt = Ht;
      return Ht = Mt[jt], Mt[jt] = tt, jt
    }

    function Rt(tt, jt) {
      tt >>>= 0;
      const bt = Bt(),
        dt = [];
      for (let qt = tt; qt < tt + 4 * jt; qt += 4) dt.push(mt(bt.getUint32(qt, !0)));
      return dt
    }

    function zt(tt, jt) {
      return tt >>>= 0, Ot().subarray(tt / 1, tt / 1 + jt)
    }
    let lt = null;

    function Bt() {
      return null !== lt && lt.buffer === Pt.memory.buffer || (lt = new DataView(Pt.memory.buffer)), lt
    }

    function Yt(tt, jt) {
      return function(tt, jt) {
        Gt += jt, Gt >= Ut && (et = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), et.decode(), Gt = jt);
        return et.decode(Ot().subarray(tt, tt + jt))
      }(tt >>> 0, jt)
    }
    let Nt = null;
    let vt = null;

    function Ot() {
      return null !== vt && 0 !== vt.byteLength || (vt = new Uint8Array(Pt.memory.buffer)), vt
    }

    function St(tt) {
      return Mt[tt]
    }
    let Mt = new Array(1024).fill(void 0);
    Mt.push(void 0, null, !0, !1);
    let Ht = Mt.length;

    function ct(tt, jt) {
      const bt = jt(4 * tt.length, 4) >>> 0;
      return (null !== Nt && 0 !== Nt.byteLength || (Nt = new Uint32Array(Pt.memory.buffer)), Nt).set(tt, bt / 4), ut = tt.length, bt
    }

    function st(tt, jt) {
      const bt = jt(4 * tt.length, 4) >>> 0,
        dt = Bt();
      for (let qt = 0; qt < tt.length; qt++) dt.setUint32(bt + 4 * qt, it(tt[qt]), !0);
      return ut = tt.length, bt
    }

    function mt(tt) {
      const jt = St(tt);
      return function(tt) {
        tt < 1028 || (Mt[tt] = Ht, Ht = tt)
      }(tt), jt
    }
    let et = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    et.decode();
    const Ut = 2146435072;
    let Gt = 0;
    const xt = new TextEncoder;
    "encodeInto" in xt || (xt.encodeInto = function(tt, jt) {
      const bt = xt.encode(tt);
      return jt.set(bt), {
        read: tt.length,
        written: bt.length
      }
    });
    let ht, Zt, Pt, ut = 0;

    function gt(tt, jt) {
      return Zt = tt, Pt = tt.exports, ht = jt, lt = null, Nt = null, vt = null, Pt.qJnN(), Pt
    }

    function Xt(tt) {
      if (void 0 !== Pt) return Pt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jt = ot();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return gt(new WebAssembly.Instance(tt, jt), tt)
    }
    async function Et(tt) {
      if (void 0 !== Pt) return Pt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jt = ot();
      ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
      const {
        instance: bt,
        module: dt
      } = await async function(tt, jt) {
        if ("function" === typeof Response && tt instanceof Response) {
          if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(tt, jt)
          } catch (bt) {
            if (! function(tt) {
                switch (tt) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw bt;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", bt)
          }
          const dt = await tt.arrayBuffer();
          return await WebAssembly.instantiate(dt, jt)
        } {
          const bt = await WebAssembly.instantiate(tt, jt);
          return bt instanceof WebAssembly.Instance ? {
            instance: bt,
            module: tt
          } : bt
        }
      }(await tt, jt);
      return gt(bt, dt)
    }
    var Ft = bt(2404),
      yt = bt(7578);
    class Lt extends Error {
      stage;
      constructor(tt, jt) {
        super((0, Ft.B)(tt, jt), {
          cause: jt
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = tt
      }
    }
    let kt = null,
      ft = null;

    function wt() {
      return kt ? Promise.resolve(kt) : (ft || (ft = async function() {
        let tt;
        try {
          tt = await (0, Ft.F)(new bt.U(bt(7585)), (0, yt.b)("bloxd_wasm_shader_pack"))
        } catch (jt) {
          throw new Lt((0, Ft.K)(jt), jt)
        }
        try {
          await Et({
            module_or_path: tt
          })
        } catch (jt) {
          throw new Lt("instantiate", jt)
        }
        return kt = dt, kt
      }(), ft.then(void 0, (() => {
        ft = null
      }))), ft)
    }
    var At = bt(7597);

    function tj(tt) {
      let [jt, bt, dt, qt] = tt;
      const Kt = {
        file: jt,
        line: bt,
        message: dt
      };
      return qt && (Kt.variants = qt.map(At.m)), Kt
    }

    function jj(tt) {
      return JSON.parse(tt).map(tj)
    }

    function bj(tt, jt) {
      if (!Number.isInteger(tt) || tt < 0 || tt > 4294967295) throw new Error(`${jt} ${tt} is not a whole number from 0 to 4294967295`);
      return tt
    }

    function dj(tt) {
      return [tt.named.map((tt => tt.name)), Uint32Array.from(tt.named, (tt => bj(tt.id, "Texture ID")))]
    }
    const qj = new WeakMap;
    const Kj = new WeakMap,
      Wj = new WeakSet;

    function Dj(tt, jt) {
      if (Wj.has(tt)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return jt()
      } catch (bt) {
        throw bt instanceof WebAssembly.RuntimeError && Wj.add(tt), bt
      }
    }

    function aj(tt) {
      let jt = Kj.get(tt);
      if (!jt) {
        let bt, dt;
        jt = {
          Hjt: (jt, bt) => Dj(tt, (() => function(tt, jt, bt) {
            const dt = tt.Hjt(jt.map((tt => tt.path)), jt.map((tt => tt.source)), ...dj(bt), bt.aliases.map((tt => tt.name)), bt.aliases.map((tt => tt.texture)), bt.aliases.map((tt => tt.kind)));
            let qt = !1;
            try {
              const tt = dt.validationModuleCodes,
                jt = Array.from(dt.validationModuleKeys, ((jt, bt) => ({
                  key: (0, At.m)(jt),
                  code: tt[bt]
                }))),
                bt = {
                  errors: jj(dt.BWt),
                  offInStrict: jj(dt.YWt),
                  variants: (0, At.h)(dt),
                  validationModules: jt,
                  features: dt.features
                };
              return jt.forEach(((tt, jt) => {
                qj.set(tt, {
                  pack: dt,
                  index: jt
                })
              })), qt = jt.length > 0, bt
            } finally {
              qt || dt.free()
            }
          }(tt, jt, bt))),
          mapValidationMessage: (jt, bt) => {
            const dt = qj.get(jt);
            if (!dt) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return tj(JSON.parse(Dj(tt, (() => dt.pack.mapValidationMessage(dt.index, bt.lineNum, bt.linePos, bt.message, bt.type)))))
          },
          Hqt: jt => Dj(tt, (() => function(tt, jt) {
            const bt = new Int32Array(jt.length),
              dt = [];
            return jt.forEach(((tt, jt) => {
              bt[jt] = tt.variants ? tt.variants.length : -1;
              for (const bt of tt.variants ?? []) dt.push((0, At.k)(bt))
            })), jj(tt.Hqt(jt.map((tt => tt.file)), Uint32Array.from(jt, (tt => bj(tt.line, "Diagnostic line"))), jt.map((tt => tt.message)), bt, Uint8Array.from(dt)))
          }(tt, jt))),
          vG: jt => Dj(tt, (() => tt.vG(...dj(jt)))),
          get SHADER_PACK_HEADER_VERSION() {
            return bt ??= Dj(tt, (() => tt.zWt())), bt
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return dt ??= Dj(tt, (() => {
              const jt = tt.rWt();
              return tt.nWt().map(((tt, bt) => ({
                path: tt,
                source: jt[bt]
              })))
            })), dt
          },
          lWt: jt => Dj(tt, (() => tt.lWt(jt))),
          resolveHeader: jt => Dj(tt, (() => tt.RWt((0, At.k)(jt)))),
          iWt: () => Dj(tt, (() => tt.iWt()))
        }, Kj.set(tt, jt)
      }
      return jt
    }
    var Qj = bt(4448),
      Cj = bt(307),
      Jj = bt(7588);
    const Vj = "bloxdShaderPackWasmFailureReported";
    let pj = null;

    function Ij() {
      return pj ??= async function() {
        if ("undefined" === typeof WebAssembly) return Tj("unsupported", "This browser has no WebAssembly"), null;
        const tt = (0, Jj.loadShaderPackTextures)().then((() => !0), (tt => (console.error("Could not load the shader pack textures, so shader packs can't run", tt), !1)));
        try {
          await (0, Cj.n)();
          const jt = await async function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wt;
            return aj(await tt())
          }();
          return await tt ? jt : null
        } catch (jt) {
          const tt = jt instanceof Error ? jt.message : String(jt);
          return Tj(Qj.d[jt instanceof Lt ? jt.stage : "instantiate"], tt), null
        }
      }(), pj
    }

    function Tj(tt, jt) {
      (0, Qj.l)(Vj, `Shader pack wasm ${tt}, so shader packs can't run: ${jt}`, jt, `shader_pack_${tt}`)
    }
  },
  7585: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bloxd_wasm_shader_pack_bg.526919920543a473ca40.wasm"
  },
  7578: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(2404);
    const qt = {
      bloxd_wasm: () => "50c7085a2399dca97e37e05c069f99aea0d205a5cceca6908ba771d57b684cd0",
      bloxd_wasm_client: () => "7f9fa7f7318503b0f90e18aba9bc237b2148c6e02a8767a3f372026555d16915",
      bloxd_wasm_workers: () => "5b8ce2faefe4d1651937185e995819aa8fd159a28fc27c6b5156db62a351275b",
      bloxd_wasm_models: () => "8abf2c6aeb2d0a9aaacd1c7a5230ca6e5d1053d2490209aa140f84f841eb6e6d",
      bloxd_wasm_webgpu: () => "995d22dd3af3a8508fe9766eafb529048d340b73d22416112fb8ad68aff198d0",
      bloxd_wasm_webgl: () => "29f96392c66b8acd61d7701a96daa6e26403d380a4f4d666f55ee9e25e8ee301",
      bloxd_wasm_webgl1: () => "91d48e1a6299074394bcb41a399932e56ab19b62a83d2142ddee4aaef6534208",
      bloxd_wasm_replay: () => "cab7a914a58948ac85cf84508104813afa67486331775c97d2e65379d9a4669b",
      bloxd_wasm_recorder: () => "217e4540fa3c9ec64a17b147583aafdb444cd2ebb5b8142ac0011448d2e2960a",
      bloxd_wasm_anim: () => "94666bb0633e6d863f815a7e664f8cbe73980916aa10f88eeef725e4ec6e39c4",
      bloxd_wasm_textures: () => "8f214bd6926344a2a048132f501b86de56a0136bc3cff1fe098114c6d31f5b1e",
      bloxd_wasm_shader_pack: () => "cfea49348eb36e65c5c344edbd940df3dbe50189242f85b89df8fb789fb588e3"
    };
    var Kt = bt(5479);

    function Wt(tt) {
      const jt = Object.prototype.hasOwnProperty.call(qt, tt) ? qt[tt]() : void 0;
      if (void 0 !== jt) return {
        sha256: jt,
        onMismatch: Kt.C
      };
      throw new dt.i(`${tt} has no release digest, so this build refuses it`)
    }
  },
  7597: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => zt,
      h: () => lt,
      k: () => it,
      m: () => rt
    });
    var dt = bt(7605);
    const qt = 6,
      Kt = 3,
      Wt = 1,
      Dt = 2,
      Qt = 4,
      Ct = 8,
      Jt = 16,
      Vt = 32,
      pt = 64,
      It = 128,
      Tt = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function nt(tt) {
      if (!tt) return 0;
      const jt = Tt.indexOf(tt);
      if (jt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return jt
    }

    function ot(tt) {
      if (0 === tt) return null;
      const jt = Tt[tt];
      if (void 0 === jt) throw new Error(`${tt} is not a shader pack hook function id`);
      return jt
    }

    function rt(tt) {
      const jt = dt.e.length;
      return {
        strict: tt >= jt,
        program: dt.e[tt % jt]
      }
    }

    function it(tt) {
      return Number(tt.strict) * dt.e.length + dt.e.indexOf(tt.program)
    }

    function Rt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function zt(tt) {
      const jt = {
        variantFlags: new Uint8Array(qt),
        hooks: new Uint8Array(qt * Kt),
        moduleCodes: Array(qt).fill(""),
        reads: Array(2 * qt).fill("")
      };
      for (const bt of tt) {
        const tt = it(bt.key),
          dt = (tt, jt) => null === bt.hooks.surface || bt.reads.fragment.includes(tt) ? 0 : jt;
        jt.variantFlags[tt] = (bt.sceneDepth ? Wt : 0) | (bt.movesVertices ? Dt : 0) | (bt.sunShadow ? Qt : 0) | (bt.airShadow ? Ct : 0) | (bt.discards ? Jt : 0) | dt("localPosition", Vt) | dt("enchantSpeed", pt) | dt("enchantTier", It), jt.hooks[tt * Kt] = nt(bt.hooks.vertex), jt.hooks[tt * Kt + 1] = nt(bt.hooks.surface), jt.hooks[tt * Kt + 2] = nt(bt.hooks.light), jt.moduleCodes[tt] = bt.moduleCode, jt.reads[2 * tt] = bt.reads.vertex.join(" "), jt.reads[2 * tt + 1] = bt.reads.fragment.join(" ")
      }
      return jt
    }

    function lt(tt) {
      const {
        hooks: jt,
        moduleCodes: bt,
        reads: dt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, qt) => {
        const Vt = qt * Kt;
        return {
          key: rt(qt),
          hooks: {
            vertex: ot(jt[Vt]),
            surface: ot(jt[Vt + 1]),
            light: ot(jt[Vt + 2])
          },
          moduleCode: bt[qt],
          sceneDepth: 0 !== (tt & Wt),
          sunShadow: 0 !== (tt & Qt),
          airShadow: 0 !== (tt & Ct),
          movesVertices: 0 !== (tt & Dt),
          discards: 0 !== (tt & Jt),
          reads: {
            vertex: Rt(dt[2 * qt]),
            fragment: Rt(dt[2 * qt + 1])
          }
        }
      }))
    }
  },
  7605: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      i: () => Wt,
      m: () => Dt,
      n: () => qt,
      p: () => Kt
    });
    const dt = ["terrain", "liquid", "model"];

    function qt() {
      const tt = [];
      for (const jt of [!1, !0])
        for (const bt of dt) tt.push({
          strict: jt,
          program: bt
        });
      return tt
    }

    function Kt(tt) {
      return `${tt.strict?"strict":"allow"}.${tt.program}`
    }

    function Wt(tt) {
      return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
    }

    function Dt(tt, jt) {
      return "off" !== jt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === jt) && !Wt(tt))))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);