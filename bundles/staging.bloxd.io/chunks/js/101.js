export const id = 101;
export const ids = [101];
export const modules = {
  6672: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      d: () => ne,
      e: () => Ye,
      i: () => Me,
      l: () => ae
    });
    var le = je(6681);

    function Me(ee, Qe) {
      return "load" === Qe ? `wb:${ee}` : `wb:${ee}:${Qe}`
    }

    function ae(ee) {
      if (ee.length < 2 || "w" !== ee[0] || "b" !== ee[1]) return null;
      if (2 === ee.length) return "load";
      if (3 === ee.length || ":" !== ee[2]) return null;
      let Qe = 3;
      for (; Qe < ee.length && ":" !== ee[Qe];) Qe++;
      return Qe === ee.length ? "load" : Re(ee, Qe + 1, "ahead") ? "ahead" : Re(ee, Qe + 1, "reload") ? "reload" : "optional"
    }

    function Re(ee, Qe, je) {
      if (ee.length - Qe !== je.length) return !1;
      for (let le = 0; le < je.length; le++)
        if (ee[Qe + le] !== je[le]) return !1;
      return !0
    }

    function ne(ee) {
      if (null === ae(ee) || 2 === ee.length) return null;
      const Qe = ee.indexOf(":", 3),
        je = -1 === Qe ? ee.slice(3) : ee.slice(3, Qe);
      return Object.prototype.hasOwnProperty.call(le.e, je) ? je : "other"
    }

    function Ye(ee) {
      const Qe = "bloxd_wasm_";
      return "bloxd_wasm" === ee ? "core" : ee.startsWith(Qe) ? ee.slice(11) : ee
    }

    function re(ee) {
      return "load" === ae(ee)
    }
  },
  6681: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    const le = {
      bloxd_wasm: () => "0259bb3ada4593a772c8cedfe1404e1148f59798be24c78abcd501c4bee19892",
      bloxd_wasm_client: () => "823951e8cb0a4e6825a30906c3025caeb5fbfed283d139e9ebb733ff165893e4",
      bloxd_wasm_workers: () => "0cd2fd7b0943cff044d086eeb1d7d9fa63ebdf13be98671195999e5bf45106f1",
      bloxd_wasm_models: () => "0c3153d9779cc89ad169cf4bac54dd29bc25d1c3c79dc23bb6a3e1af4baef734",
      bloxd_wasm_webgpu: () => "f484c16629c08ff0282d64d2b3d3581ed0c1815a1c56c370c7dccd9c59077510",
      bloxd_wasm_webgl: () => "2978b33478747c6158f2463bf47d44803ba4bd9f6296998d6db5aa1cd08f6bfc",
      bloxd_wasm_webgl1: () => "2ef9514858627e5302fc77d3963e8b1f60d0beda7e43c65af3e001099aaa6f22",
      bloxd_wasm_replay: () => "981d9df32fe52cbb60a59fa4e19a044c520a7894bb59b2017b889607a242a0e1",
      bloxd_wasm_recorder: () => "726b2efd9850caa0daf3d41f232cd29448106107d198621725c4505be442da01",
      bloxd_wasm_anim: () => "f679d783a349e55b3624743c5ef4d51e0087a16104f3140cc6210c7b1b8fe14f",
      bloxd_wasm_textures: () => "d6d7fd2de3ae145eebd85616c5de3827cea48c1da02d65eee02d07bfa7907ae8",
      bloxd_wasm_shader_pack: () => "076023b6a410954a7d756b6694f84f358f384ea7244befbb5e3f9dc56a1fc153"
    }
  },
  6669: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => dQ,
      e: () => mj,
      h: () => DQ,
      i: () => lj,
      j: () => VQ,
      l: () => ej,
      o: () => IQ,
      s: () => XQ,
      t: () => LQ,
      x: () => Pj,
      z: () => Nj,
      B: () => xQ,
      D: () => yQ
    });
    var le = je(2999);
    const Me = Function.prototype.toString,
      ae = RegExp.prototype.exec,
      Re = Reflect.apply,
      ne = Function.prototype.call,
      Ye = Function.prototype.apply,
      re = Function.prototype.bind,
      oe = Object.defineProperty,
      Ke = Uint8Array;
    let ie, Ae;
    try {
      ie = globalThis.crypto, Ae = void 0 === ie || null === ie ? void 0 : ie.getRandomValues
    } catch {}
    const we = "bloxdBindApply";
    let fe;
    try {
      const ee = ne;
      oe(ee, we, {
        __proto__: null,
        value: re,
        configurable: !0
      });
      try {
        fe = ee[we](Ye)
      } finally {
        delete ee[we]
      }
    } catch {}
    const Ne = 16,
      Pe = 256,
      me = 0,
      pe = 1,
      ce = 2,
      ve = 3;
    let Se, he = me,
      Ge = Re,
      Fe = 0;

    function ge(ee, Qe) {
      return ee === `function ${Qe}() { [native code] }` || ee === `function ${Qe}() {\n    [native code]\n}`
    }
    const te = 0,
      Be = 1,
      ze = 2;
    let Le = te;

    function Te(ee, Qe, je) {
      if (Le === ze && he === pe && ! function() {
          const ee = Se;
          return Fe >= Pe && (Ge(Ae, ie, [ee]), Fe = 0), ee[Fe++] < 256 / Ne
        }()) return function(ee, Qe, je) {
        return Ge(ee, Qe, je ?? 0)
      }(...arguments);
      if (Le === te || he === ce) return Re(ee, Qe, je);
      let le;
      Le = te;
      try {
        he === me && (he = ve, he = function() {
          const ee = Re(Me, Re, []);
          if (ge(ee, "apply")) return ce;
          if (null === Re(ae, /\(\.\.\.arguments\)/, [ee]) && null === Re(ae, /^function\s*\(\.\.\.[\w$]+\)/, [ee])) return ce;
          if ("function" !== typeof fe || "function" !== typeof ne || "function" !== typeof Ye || "function" !== typeof re || "function" !== typeof oe || "function" !== typeof Ae || "function" !== typeof Ke || !ge(Re(Me, ne, []), "call") || !ge(Re(Me, Ye, []), "apply") || !ge(Re(Me, re, []), "bind") || !ge(Re(Me, oe, []), "defineProperty") || !ge(Re(Me, Ae, []), "getRandomValues") || !ge(Re(Me, Ke, []), "Uint8Array")) return ce;
          const Qe = fe,
            je = {},
            le = function(ee) {
              return this === je && ee === je
            };
          try {
            if (!0 !== Qe(le, je, [je])) return ce;
            const ee = new Ke(Pe);
            Qe(Ae, ie, [ee]), Se = ee
          } catch {
            return ce
          }
          return Ge = Qe, pe
        }()), le = Re(ee, Qe, je)
      } catch (we) {
        throw he = ce, we
      }
      return Le = ze, le
    }
    let Ue = Re;

    function qe() {
      return (Ue === Re ? 0 : 3) + Le
    }

    function Je() {
      const ee = qe();
      return Ue = Re, ee
    }

    function We(ee) {
      Ue = ee >= 3 ? Te : Re, Le = ee % 3
    }
    const Ce = Function.prototype.toString,
      ye = Object.getOwnPropertyDescriptor,
      Ie = Object.prototype.hasOwnProperty,
      He = RegExp.prototype.exec,
      se = TextEncoder.prototype.encodeInto,
      be = String.prototype.startsWith,
      de = Number.prototype.toString,
      ke = WeakMap.prototype.get,
      Oe = WeakMap.prototype.set,
      Xe = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      xe = new TextEncoder,
      Ee = new Uint8Array(1024),
      Ve = 9999999,
      ue = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Ze = new WeakMap;

    function De(ee) {
      if ("function" !== typeof ee) return "#a0.0";
      const Qe = Ue(ke, Ze, [ee]);
      if (void 0 !== Qe) return Qe;
      const je = Ue(Ce, ee, []),
        le = je.length > Ve ? Ve : je.length,
        Me = `#${function(ee,Qe){const je=Ue(He,Xe,[Qe]);if(null===je)return"s";const le=je[1];if("ProxyObject"===le)return"p";if(""!==le)return Ue(be,le,["bound "])?"b":"n";try{const Qe=ye(ee,"name"),je=void 0!==Qe&&Ue(Ie,Qe,["value"])?Qe.value:void 0;return"string"===typeof je&&Ue(be,je,["bound "])?"b":"p"}catch{return"p"}}(ee,je)}${le}.${function(ee){const{written:Qe}=Ue(se,xe,[ee,Ee]);let je=2166136261;for(let le=0;le<Qe;le++)je=(je^Ee[le])>>>0,je=je+(je<<1)+(je<<4)+(je<<7)+(je<<8)+(je<<24)>>>0;return Ue(de,je,[36])}(je)}`;
      return Ue(Oe, Ze, [ee, Me]), Me
    }

    function eQ(ee) {
      const Qe = Ue(He, ue, [ee]);
      return null === Qe ? ee : Qe[1]
    }
    var QQ = je(3020),
      jQ = je(6672);
    const lQ = Function.prototype.toString,
      MQ = Object.getOwnPropertyDescriptor,
      aQ = RegExp.prototype.exec,
      RQ = Object.prototype.hasOwnProperty,
      nQ = Set.prototype.has,
      YQ = WeakMap.prototype.get,
      rQ = WeakMap.prototype.set,
      oQ = Reflect.get,
      KQ = Object.getPrototypeOf,
      iQ = Date.now,
      AQ = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function wQ(ee, Qe, je) {
      return {
        code: ee,
        holder: Qe,
        key: je,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${je}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function fQ() {
      return AQ
    }
    const NQ = AQ?.Instance.prototype,
      PQ = AQ?.Memory.prototype;

    function mQ() {
      return PQ
    }
    let pQ, cQ;
    try {
      const ee = globalThis.crypto,
        Qe = ee?.subtle;
      pQ = ee ? KQ(ee) : void 0, cQ = Qe ? KQ(Qe) : void 0
    } catch {}

    function vQ(ee, Qe) {
      for (let je = ee; void 0 !== je && null !== je; je = KQ(je)) {
        const ee = MQ(je, Qe);
        if (ee) return ee
      }
    }
    const SQ = [wQ("in", fQ, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), wQ("is", fQ, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), wQ("co", fQ, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), wQ("cs", fQ, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), wQ("mo", fQ, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), wQ("it", fQ, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), wQ("me", fQ, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), wQ("ex", (function() {
      return NQ
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), wQ("bu", mQ, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), wQ("gr", mQ, "grow", {
      tier: "punished"
    }), wQ("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), wQ("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), wQ("su", (function() {
      return pQ
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), wQ("dg", (function() {
      return cQ
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function hQ(ee) {
      let Qe;
      try {
        const je = oQ(globalThis, ee);
        Qe = "function" === typeof je ? je.prototype : void 0
      } catch {}
      return () => Qe
    }

    function GQ(ee, Qe, je) {
      return je.map((je => wQ(ee, Qe, je)))
    }
    const FQ = wQ("rx", hQ("HTMLCanvasElement"), "getContext"),
      gQ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      tQ = {
        webgpu: [...GQ("gd", hQ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...GQ("gq", hQ("GPUQueue"), ["submit", "writeBuffer"]), ...GQ("ge", hQ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...GQ("gp", hQ("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), FQ],
        webgl: [...GQ("g2", hQ("WebGL2RenderingContext"), [...gQ, "drawArraysInstanced", "drawElementsInstanced"]), FQ],
        webgl1: [...GQ("g1", hQ("WebGLRenderingContext"), gQ), FQ]
      };
    let BQ = [];
    const zQ = new WeakMap;

    function LQ(ee, Qe) {
      const je = Je();
      try {
        Ue(rQ, zQ, [ee, Qe])
      } finally {
        We(je)
      }
    }

    function TQ(ee) {
      try {
        const Qe = wj(ee),
          je = Ue(YQ, zQ, [Qe]);
        return jj(je, ee) ? UQ(ee, !0) : `${UQ(ee,!1)}${De(je??Qe)}`
      } catch {
        return `${UQ(ee,!1)}${De(void 0)}`
      }
    }

    function UQ(ee, Qe) {
      let {
        code: je,
        key: le
      } = ee;
      return `wh:${je}${Qe?"-dbg":""}:${le}`
    }

    function qQ(ee) {
      return Object.values(tQ).flatMap((Qe => Qe.map((Qe => UQ(Qe, ee)))))
    }
    const JQ = new Set(qQ(!0)),
      WQ = new Set([...qQ(!1), ...JQ]),
      CQ = UQ(FQ, !1);

    function yQ(ee) {
      BQ = tQ[ee]
    }

    function IQ(ee) {
      const Qe = Je();
      try {
        return HQ(ee) || HQ(eQ(ee))
      } finally {
        We(Qe)
      }
    }

    function HQ(ee) {
      return Ue(nQ, WQ, [ee])
    }

    function sQ(ee) {
      return new Set(SQ.filter((Qe => Qe.tier === ee)).map((ee => `wh:${ee.code}`)))
    }
    const bQ = sQ("punished"),
      dQ = !1,
      kQ = new Set(QQ.c),
      OQ = sQ("weighted");

    function XQ(ee) {
      const Qe = Je();
      try {
        return EQ(eQ(ee))
      } finally {
        We(Qe)
      }
    }

    function xQ(ee) {
      const Qe = Je();
      try {
        return eQ(ee)
      } finally {
        We(Qe)
      }
    }

    function EQ(ee) {
      return Ue(nQ, OQ, [ee])
    }

    function VQ(ee) {
      const Qe = Je();
      try {
        return uQ(ee)
      } finally {
        We(Qe)
      }
    }

    function uQ(ee) {
      return Ue(nQ, kQ, [ee])
    }

    function ZQ(ee) {
      return (0, jQ.b)(ee) || Ue(nQ, bQ, [ee])
    }

    function DQ(ee) {
      const Qe = Je();
      try {
        return ZQ(ee) || uQ(ee)
      } finally {
        We(Qe)
      }
    }

    function ej(ee) {
      const Qe = Je();
      try {
        return (0, jQ.b)(ee) || dQ && ZQ(ee)
      } finally {
        We(Qe)
      }
    }

    function Qj(ee, Qe) {
      let {
        isGetter: je
      } = Qe;
      const le = MQ(ee, je ? "get" : "value");
      return void 0 === le ? void 0 : le.value
    }

    function jj(ee, Qe) {
      let {
        isConstructor: je,
        native: le
      } = Qe;
      return "function" === typeof ee && (!(!je && Ue(RQ, ee, ["prototype"])) && null !== Ue(aQ, le, [Ue(lQ, ee, [])]))
    }

    function lj(ee, Qe) {
      return jj(ee, wQ("", (() => {}), Qe, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Mj = null,
      aj = null;
    const Rj = {
      __proto__: null
    };
    let nj = 0,
      Yj = null;
    const rj = 24,
      oj = 2e4;

    function Kj() {
      try {
        return globalThis.WebAssembly === AQ
      } catch {
        return !1
      }
    }

    function ij(ee) {
      try {
        return function(ee) {
          const {
            holder: Qe,
            key: je,
            onNamespace: le,
            inSecureContext: Me
          } = ee, ae = Qe(), Re = vQ(ae, je);
          if (!Re) return !(Me && !0 === globalThis.isSecureContext);
          const ne = Qj(Re, ee);
          if (!jj(ne, ee)) return !1;
          if (le) {
            const Qe = globalThis.WebAssembly;
            if (Qe !== ae && null !== Qe && ("object" === typeof Qe || "function" === typeof Qe)) {
              const le = oQ(Qe, je);
              return le === ne || void 0 === le || jj(le, ee)
            }
          }
          return !0
        }(ee)
      } catch {
        return !1
      }
    }

    function Aj(ee) {
      const Qe = `wh:${ee.code}`;
      if ("punished" === ee.tier) return Qe;
      try {
        return `${Qe}${De(wj(ee))}`
      } catch {
        return `${Qe}${De(void 0)}`
      }
    }

    function wj(ee) {
      const Qe = vQ(ee.holder(), ee.key),
        je = void 0 === Qe ? void 0 : Qj(Qe, ee);
      return ee.onNamespace && !Kj() && jj(je, ee) ? oQ(globalThis.WebAssembly, ee.key) : je
    }

    function fj(ee) {
      if (ZQ(ee)) return 5;
      const Qe = eQ(ee);
      return EQ(Qe) ? 4 : uQ(ee) ? 3 : HQ(Qe) ? function(ee) {
        return Ue(nQ, JQ, [ee])
      }(Qe) ? -1 : Qe === CQ ? 0 : 1 : 2
    }

    function Nj() {
      const ee = function() {
        const ee = qe();
        return he === me || he === pe ? (Ue = Te, Le = Be) : Ue = Re, ee
      }();
      try {
        if (null === Mj || !ZQ(Mj)) {
          const ee = function() {
            if (void 0 === AQ) return null;
            let ee = Kj() ? null : "wh:wa";
            const Qe = Qe => {
              null !== Qe && (null === ee || fj(Qe) > fj(ee)) && (ee = Qe)
            };
            for (let je = 0; je < SQ.length; je++) {
              const ee = SQ[je];
              void 0 === ee || ij(ee) || Qe(Aj(ee))
            }
            Qe((0, QQ.o)());
            for (let je = 0; je < BQ.length; je++) {
              const ee = BQ[je];
              void 0 === ee || ij(ee) || Qe(TQ(ee))
            }
            return ee
          }();
          (null === Mj || null !== ee && fj(ee) > fj(Mj)) && (Mj = ee)
        }
      } finally {
        We(ee)
      }
    }

    function Pj(ee, Qe) {
      if ("load" === Qe) return void(aj ??= (0, jQ.i)(ee, Qe));
      const je = (0, jQ.i)(ee, Qe);
      for (let le = 0; le < nj; le++)
        if (Rj[le] === je) return;
      nj < rj && (Rj[nj++] = je)
    }

    function mj() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== aj) return aj;
      if (ee && Nj(), null !== Mj) return Mj;
      if (void 0 === AQ) return "wn:unsupported";
      const Qe = (0, le.w)();
      return null === Qe ? function(ee) {
        if (0 === nj) return null;
        if (ee || null === Yj) {
          let ee = 0;
          try {
            ee = (iQ() / oj | 0) % nj
          } catch {}
          Yj = Rj[ee] ?? Rj[0]
        }
        return Yj
      }(ee) : `wn:${Qe}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);