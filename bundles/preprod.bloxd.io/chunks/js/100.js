export const id = 100;
export const ids = [100];
export const modules = {
  6661: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb,
      f: () => rb,
      h: () => fb,
      k: () => Vb,
      n: () => Hb
    });
    var Yb = Qb(6668);

    function Vb(bb, Lb) {
      return "load" === Lb ? `wb:${bb}` : `wb:${bb}:${Lb}`
    }

    function Hb(bb) {
      if (bb.length < 2 || "w" !== bb[0] || "b" !== bb[1]) return null;
      if (2 === bb.length) return "load";
      if (3 === bb.length || ":" !== bb[2]) return null;
      let Lb = 3;
      for (; Lb < bb.length && ":" !== bb[Lb];) Lb++;
      return Lb === bb.length ? "load" : Sb(bb, Lb + 1, "ahead") ? "ahead" : Sb(bb, Lb + 1, "reload") ? "reload" : "optional"
    }

    function Sb(bb, Lb, Qb) {
      if (bb.length - Lb !== Qb.length) return !1;
      for (let Yb = 0; Yb < Qb.length; Yb++)
        if (bb[Lb + Yb] !== Qb[Yb]) return !1;
      return !0
    }

    function rb(bb) {
      if (null === Hb(bb) || 2 === bb.length) return null;
      const Lb = bb.indexOf(":", 3),
        Qb = -1 === Lb ? bb.slice(3) : bb.slice(3, Lb);
      return Object.prototype.hasOwnProperty.call(Yb.c, Qb) ? Qb : "other"
    }

    function fb(bb) {
      const Lb = "bloxd_wasm_";
      return "bloxd_wasm" === bb ? "core" : bb.startsWith(Lb) ? bb.slice(11) : bb
    }

    function mb(bb) {
      return "load" === Hb(bb)
    }
  },
  6668: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = {
      bloxd_wasm: () => "2510d50c7cafd2544a1491da3eee604eb589f472569e343d9a2b6d9df180701e",
      bloxd_wasm_client: () => "dc93d1d03029671975769801111fdc3580917cc124fbd42db12fd86bb72e0b86",
      bloxd_wasm_workers: () => "4d497318d56ea0646acb85cf223a675e61bd9a13e5bcf382549e7633703a78da",
      bloxd_wasm_models: () => "2d3ac24c70f75217c947475bd94602105d65fba96a4b6f0fd7bd2ce94ce962b0",
      bloxd_wasm_webgpu: () => "224f6e6d345698fe7815637d873379cbc12c21e549a8b638f477dab8f792797c",
      bloxd_wasm_webgl: () => "4539871ee86ed11329f12accb786ca60df067b46911ce128ca5b4509838159dc",
      bloxd_wasm_webgl1: () => "e26313c2422a941a21c54e2d183f42d28732055403951a48378b8ec82c1172ee",
      bloxd_wasm_replay: () => "14998aeb951bf150bbd1b53fc1b4999ca2856d91edd5b27636a9d95581dbd8e3",
      bloxd_wasm_recorder: () => "8bfe3b59d2952bb876cc4d102426879a84c74980b7a6eb2aa97457d242b08a8c",
      bloxd_wasm_anim: () => "6e98f75f802ac7b0b66be932a499d6f9dc67a2031e75365e3d36008847d83953",
      bloxd_wasm_textures: () => "142f069d74b5b627a3b07df43d02c57937e204c3f79b2992e3f45e6e1e82ae9a",
      bloxd_wasm_shader_pack: () => "0c9d3697c82d82c3c8a70f92990e77eedd12e17ff3bb3ce95520f35ff47444bf"
    }
  },
  6655: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => cL,
      e: () => aQ,
      h: () => dL,
      l: () => YQ,
      p: () => nL,
      q: () => bQ,
      t: () => tL,
      w: () => DL,
      y: () => ML,
      z: () => iQ,
      B: () => kQ,
      D: () => UL,
      G: () => hL
    });
    var Yb = Qb(2975);
    const Vb = Function.prototype.toString,
      Hb = RegExp.prototype.exec,
      Sb = Reflect.apply,
      rb = Function.prototype.call,
      fb = Function.prototype.apply,
      mb = Function.prototype.bind,
      Ab = Object.defineProperty,
      Fb = Uint8Array;
    let wb, Xb;
    try {
      wb = globalThis.crypto, Xb = void 0 === wb || null === wb ? void 0 : wb.getRandomValues
    } catch {}
    const Gb = "bloxdBindApply";
    let Tb;
    try {
      const bb = rb;
      Ab(bb, Gb, {
        __proto__: null,
        value: mb,
        configurable: !0
      });
      try {
        Tb = bb[Gb](fb)
      } finally {
        delete bb[Gb]
      }
    } catch {}
    const kb = 16,
      ib = 256,
      ab = 0,
      lb = 1,
      Nb = 2,
      sb = 3;
    let xb, zb = ab,
      Pb = Sb,
      gb = 0;

    function Jb(bb, Lb) {
      return bb === `function ${Lb}() { [native code] }` || bb === `function ${Lb}() {\n    [native code]\n}`
    }
    const eb = 0,
      Kb = 1,
      pb = 2;
    let Mb = eb;

    function ob(bb, Lb, Qb) {
      if (Mb === pb && zb === lb && ! function() {
          const bb = xb;
          return gb >= ib && (Pb(Xb, wb, [bb]), gb = 0), bb[gb++] < 256 / kb
        }()) return function(bb, Lb, Qb) {
        return Pb(bb, Lb, Qb ?? 0)
      }(...arguments);
      if (Mb === eb || zb === Nb) return Sb(bb, Lb, Qb);
      let Yb;
      Mb = eb;
      try {
        zb === ab && (zb = sb, zb = function() {
          const bb = Sb(Vb, Sb, []);
          if (Jb(bb, "apply")) return Nb;
          if (null === Sb(Hb, /\(\.\.\.arguments\)/, [bb]) && null === Sb(Hb, /^function\s*\(\.\.\.[\w$]+\)/, [bb])) return Nb;
          if ("function" !== typeof Tb || "function" !== typeof rb || "function" !== typeof fb || "function" !== typeof mb || "function" !== typeof Ab || "function" !== typeof Xb || "function" !== typeof Fb || !Jb(Sb(Vb, rb, []), "call") || !Jb(Sb(Vb, fb, []), "apply") || !Jb(Sb(Vb, mb, []), "bind") || !Jb(Sb(Vb, Ab, []), "defineProperty") || !Jb(Sb(Vb, Xb, []), "getRandomValues") || !Jb(Sb(Vb, Fb, []), "Uint8Array")) return Nb;
          const Lb = Tb,
            Qb = {},
            Yb = function(bb) {
              return this === Qb && bb === Qb
            };
          try {
            if (!0 !== Lb(Yb, Qb, [Qb])) return Nb;
            const bb = new Fb(ib);
            Lb(Xb, wb, [bb]), xb = bb
          } catch {
            return Nb
          }
          return Pb = Lb, lb
        }()), Yb = Sb(bb, Lb, Qb)
      } catch (Gb) {
        throw zb = Nb, Gb
      }
      return Mb = pb, Yb
    }
    let jb = Sb;

    function Ib() {
      return (jb === Sb ? 0 : 3) + Mb
    }

    function Eb() {
      const bb = Ib();
      return jb = Sb, bb
    }

    function Ob(bb) {
      jb = bb >= 3 ? ob : Sb, Mb = bb % 3
    }
    const Bb = Function.prototype.toString,
      hb = Object.getOwnPropertyDescriptor,
      tb = Object.prototype.hasOwnProperty,
      Cb = RegExp.prototype.exec,
      qb = TextEncoder.prototype.encodeInto,
      ub = String.prototype.startsWith,
      cb = Number.prototype.toString,
      yb = WeakMap.prototype.get,
      Wb = WeakMap.prototype.set,
      Db = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Ub = new TextEncoder,
      Zb = new Uint8Array(1024),
      nb = 9999999,
      vb = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Rb = new WeakMap;

    function db(bb) {
      if ("function" !== typeof bb) return "#a0.0";
      const Lb = jb(yb, Rb, [bb]);
      if (void 0 !== Lb) return Lb;
      const Qb = jb(Bb, bb, []),
        Yb = Qb.length > nb ? nb : Qb.length,
        Vb = `#${function(bb,Lb){const Qb=jb(Cb,Db,[Lb]);if(null===Qb)return"s";const Yb=Qb[1];if("ProxyObject"===Yb)return"p";if(""!==Yb)return jb(ub,Yb,["bound "])?"b":"n";try{const Lb=hb(bb,"name"),Qb=void 0!==Lb&&jb(tb,Lb,["value"])?Lb.value:void 0;return"string"===typeof Qb&&jb(ub,Qb,["bound "])?"b":"p"}catch{return"p"}}(bb,Qb)}${Yb}.${function(bb){const{written:Lb}=jb(qb,Ub,[bb,Zb]);let Qb=2166136261;for(let Yb=0;Yb<Lb;Yb++)Qb=(Qb^Zb[Yb])>>>0,Qb=Qb+(Qb<<1)+(Qb<<4)+(Qb<<7)+(Qb<<8)+(Qb<<24)>>>0;return jb(cb,Qb,[36])}(Qb)}`;
      return jb(Wb, Rb, [bb, Vb]), Vb
    }

    function bL(bb) {
      const Lb = jb(Cb, vb, [bb]);
      return null === Lb ? bb : Lb[1]
    }
    var LL = Qb(2997),
      QL = Qb(6661);
    const YL = Function.prototype.toString,
      VL = Object.getOwnPropertyDescriptor,
      HL = RegExp.prototype.exec,
      SL = Object.prototype.hasOwnProperty,
      rL = Set.prototype.has,
      fL = WeakMap.prototype.get,
      mL = WeakMap.prototype.set,
      AL = Reflect.get,
      FL = Object.getPrototypeOf,
      wL = Date.now,
      XL = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function GL(bb, Lb, Qb) {
      return {
        code: bb,
        holder: Lb,
        key: Qb,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Qb}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function TL() {
      return XL
    }
    const kL = XL?.Instance.prototype,
      iL = XL?.Memory.prototype;

    function aL() {
      return iL
    }
    let lL, NL;
    try {
      const bb = globalThis.crypto,
        Lb = bb?.subtle;
      lL = bb ? FL(bb) : void 0, NL = Lb ? FL(Lb) : void 0
    } catch {}

    function sL(bb, Lb) {
      for (let Qb = bb; void 0 !== Qb && null !== Qb; Qb = FL(Qb)) {
        const bb = VL(Qb, Lb);
        if (bb) return bb
      }
    }
    const xL = [GL("in", TL, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), GL("is", TL, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), GL("co", TL, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), GL("cs", TL, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), GL("mo", TL, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), GL("it", TL, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), GL("me", TL, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), GL("ex", (function() {
      return kL
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), GL("bu", aL, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), GL("gr", aL, "grow", {
      tier: "punished"
    }), GL("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), GL("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), GL("su", (function() {
      return lL
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), GL("dg", (function() {
      return NL
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function zL(bb) {
      let Lb;
      try {
        const Qb = AL(globalThis, bb);
        Lb = "function" === typeof Qb ? Qb.prototype : void 0
      } catch {}
      return () => Lb
    }

    function PL(bb, Lb, Qb) {
      return Qb.map((Qb => GL(bb, Lb, Qb)))
    }
    const gL = GL("rx", zL("HTMLCanvasElement"), "getContext"),
      JL = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      eL = {
        webgpu: [...PL("gd", zL("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...PL("gq", zL("GPUQueue"), ["submit", "writeBuffer"]), ...PL("ge", zL("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...PL("gp", zL("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), gL],
        webgl: [...PL("g2", zL("WebGL2RenderingContext"), [...JL, "drawArraysInstanced", "drawElementsInstanced"]), gL],
        webgl1: [...PL("g1", zL("WebGLRenderingContext"), JL), gL]
      };
    let KL = [];
    const pL = new WeakMap;

    function ML(bb, Lb) {
      const Qb = Eb();
      try {
        jb(mL, pL, [bb, Lb])
      } finally {
        Ob(Qb)
      }
    }

    function oL(bb) {
      try {
        const Lb = GQ(bb),
          Qb = jb(fL, pL, [Lb]);
        return QQ(Qb, bb) ? jL(bb, !0) : `${jL(bb,!1)}${db(Qb??Lb)}`
      } catch {
        return `${jL(bb,!1)}${db(void 0)}`
      }
    }

    function jL(bb, Lb) {
      let {
        code: Qb,
        key: Yb
      } = bb;
      return `wh:${Qb}${Lb?"-dbg":""}:${Yb}`
    }

    function IL(bb) {
      return Object.values(eL).flatMap((Lb => Lb.map((Lb => jL(Lb, bb)))))
    }
    const EL = new Set(IL(!0)),
      OL = new Set([...IL(!1), ...EL]),
      BL = jL(gL, !1);

    function hL(bb) {
      KL = eL[bb]
    }

    function tL(bb) {
      const Lb = Eb();
      try {
        return CL(bb) || CL(bL(bb))
      } finally {
        Ob(Lb)
      }
    }

    function CL(bb) {
      return jb(rL, OL, [bb])
    }

    function qL(bb) {
      return new Set(xL.filter((Lb => Lb.tier === bb)).map((bb => `wh:${bb.code}`)))
    }
    const uL = qL("punished"),
      cL = !1,
      yL = new Set(LL.b),
      WL = qL("weighted");

    function DL(bb) {
      const Lb = Eb();
      try {
        return ZL(bL(bb))
      } finally {
        Ob(Lb)
      }
    }

    function UL(bb) {
      const Lb = Eb();
      try {
        return bL(bb)
      } finally {
        Ob(Lb)
      }
    }

    function ZL(bb) {
      return jb(rL, WL, [bb])
    }

    function nL(bb) {
      const Lb = Eb();
      try {
        return vL(bb)
      } finally {
        Ob(Lb)
      }
    }

    function vL(bb) {
      return jb(rL, yL, [bb])
    }

    function RL(bb) {
      return (0, QL.e)(bb) || jb(rL, uL, [bb])
    }

    function dL(bb) {
      const Lb = Eb();
      try {
        return RL(bb) || vL(bb)
      } finally {
        Ob(Lb)
      }
    }

    function bQ(bb) {
      const Lb = Eb();
      try {
        return (0, QL.e)(bb) || cL && RL(bb)
      } finally {
        Ob(Lb)
      }
    }

    function LQ(bb, Lb) {
      let {
        isGetter: Qb
      } = Lb;
      const Yb = VL(bb, Qb ? "get" : "value");
      return void 0 === Yb ? void 0 : Yb.value
    }

    function QQ(bb, Lb) {
      let {
        isConstructor: Qb,
        native: Yb
      } = Lb;
      return "function" === typeof bb && (!(!Qb && jb(SL, bb, ["prototype"])) && null !== jb(HL, Yb, [jb(YL, bb, [])]))
    }

    function YQ(bb, Lb) {
      return QQ(bb, GL("", (() => {}), Lb, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let VQ = null,
      HQ = null;
    const SQ = {
      __proto__: null
    };
    let rQ = 0,
      fQ = null;
    const mQ = 24,
      AQ = 2e4;

    function FQ() {
      try {
        return globalThis.WebAssembly === XL
      } catch {
        return !1
      }
    }

    function wQ(bb) {
      try {
        return function(bb) {
          const {
            holder: Lb,
            key: Qb,
            onNamespace: Yb,
            inSecureContext: Vb
          } = bb, Hb = Lb(), Sb = sL(Hb, Qb);
          if (!Sb) return !(Vb && !0 === globalThis.isSecureContext);
          const rb = LQ(Sb, bb);
          if (!QQ(rb, bb)) return !1;
          if (Yb) {
            const Lb = globalThis.WebAssembly;
            if (Lb !== Hb && null !== Lb && ("object" === typeof Lb || "function" === typeof Lb)) {
              const Yb = AL(Lb, Qb);
              return Yb === rb || void 0 === Yb || QQ(Yb, bb)
            }
          }
          return !0
        }(bb)
      } catch {
        return !1
      }
    }

    function XQ(bb) {
      const Lb = `wh:${bb.code}`;
      if ("punished" === bb.tier) return Lb;
      try {
        return `${Lb}${db(GQ(bb))}`
      } catch {
        return `${Lb}${db(void 0)}`
      }
    }

    function GQ(bb) {
      const Lb = sL(bb.holder(), bb.key),
        Qb = void 0 === Lb ? void 0 : LQ(Lb, bb);
      return bb.onNamespace && !FQ() && QQ(Qb, bb) ? AL(globalThis.WebAssembly, bb.key) : Qb
    }

    function TQ(bb) {
      if (RL(bb)) return 5;
      const Lb = bL(bb);
      return ZL(Lb) ? 4 : vL(bb) ? 3 : CL(Lb) ? function(bb) {
        return jb(rL, EL, [bb])
      }(Lb) ? -1 : Lb === BL ? 0 : 1 : 2
    }

    function kQ() {
      const bb = function() {
        const bb = Ib();
        return zb === ab || zb === lb ? (jb = ob, Mb = Kb) : jb = Sb, bb
      }();
      try {
        if (null === VQ || !RL(VQ)) {
          const bb = function() {
            if (void 0 === XL) return null;
            let bb = FQ() ? null : "wh:wa";
            const Lb = Lb => {
              null !== Lb && (null === bb || TQ(Lb) > TQ(bb)) && (bb = Lb)
            };
            for (let Qb = 0; Qb < xL.length; Qb++) {
              const bb = xL[Qb];
              void 0 === bb || wQ(bb) || Lb(XQ(bb))
            }
            Lb((0, LL.m)());
            for (let Qb = 0; Qb < KL.length; Qb++) {
              const bb = KL[Qb];
              void 0 === bb || wQ(bb) || Lb(oL(bb))
            }
            return bb
          }();
          (null === VQ || null !== bb && TQ(bb) > TQ(VQ)) && (VQ = bb)
        }
      } finally {
        Ob(bb)
      }
    }

    function iQ(bb, Lb) {
      if ("load" === Lb) return void(HQ ??= (0, QL.k)(bb, Lb));
      const Qb = (0, QL.k)(bb, Lb);
      for (let Yb = 0; Yb < rQ; Yb++)
        if (SQ[Yb] === Qb) return;
      rQ < mQ && (SQ[rQ++] = Qb)
    }

    function aQ() {
      let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== HQ) return HQ;
      if (bb && kQ(), null !== VQ) return VQ;
      if (void 0 === XL) return "wn:unsupported";
      const Lb = (0, Yb.p)();
      return null === Lb ? function(bb) {
        if (0 === rQ) return null;
        if (bb || null === fQ) {
          let bb = 0;
          try {
            bb = (wL() / AQ | 0) % rQ
          } catch {}
          fQ = SQ[bb] ?? SQ[0]
        }
        return fQ
      }(bb) : `wn:${Lb}`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);