export const id = 101;
export const ids = [101];
export const modules = {
  7028: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN,
      d: () => KN,
      h: () => HN,
      k: () => ON,
      m: () => VN
    });
    var tN = eN(7037);

    function ON(NN, nN) {
      return "load" === nN ? `wb:${NN}` : `wb:${NN}:${nN}`
    }

    function VN(NN) {
      if (NN.length < 2 || "w" !== NN[0] || "b" !== NN[1]) return null;
      if (2 === NN.length) return "load";
      if (3 === NN.length || ":" !== NN[2]) return null;
      let nN = 3;
      for (; nN < NN.length && ":" !== NN[nN];) nN++;
      return nN === NN.length ? "load" : uN(NN, nN + 1, "ahead") ? "ahead" : uN(NN, nN + 1, "reload") ? "reload" : "optional"
    }

    function uN(NN, nN, eN) {
      if (NN.length - nN !== eN.length) return !1;
      for (let tN = 0; tN < eN.length; tN++)
        if (NN[nN + tN] !== eN[tN]) return !1;
      return !0
    }

    function KN(NN) {
      if (null === VN(NN) || 2 === NN.length) return null;
      const nN = NN.indexOf(":", 3),
        eN = -1 === nN ? NN.slice(3) : NN.slice(3, nN);
      return Object.prototype.hasOwnProperty.call(tN.b, eN) ? eN : "other"
    }

    function HN(NN) {
      const nN = "bloxd_wasm_";
      return "bloxd_wasm" === NN ? "core" : NN.startsWith(nN) ? NN.slice(11) : NN
    }

    function FN(NN) {
      return "load" === VN(NN)
    }
  },
  7037: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
      bloxd_wasm: () => "b1bc232b392fae4ecaf757daace0445b1b0a1031cf6f4947b17a48b4b8bd39fb",
      bloxd_wasm_client: () => "a351240a1fd6df2ce12bbf1018059f1ae15f3c05441d9b54bbe55119c599ed56",
      bloxd_wasm_workers: () => "e3d44b9462305765cf96a9a00a4b8e16f562a6810f269cd3d0f1d60e4826ad92",
      bloxd_wasm_models: () => "758616167326c925f7ababcdec370a1a7d44abb2bcb0f08efa9449faca098145",
      bloxd_wasm_webgpu: () => "285bce5eb2472943abdffbdea6af58b9b00ea5e8429eccc8e00730a6421d51d2",
      bloxd_wasm_webgl: () => "5b828c12067a55fc7e1c91adb491f16071d8b2fdfc6e85faeed5169a5df46658",
      bloxd_wasm_webgl1: () => "36d6f512a975ea1ab44f76a5eac68aefb82547b3a6d353aadc0a1e38ff7b1380",
      bloxd_wasm_replay: () => "81b31e6230802fdf39385d6bb6ecf23347dbfd16ee0d0a5590b9f111fea5f597",
      bloxd_wasm_recorder: () => "7d50b4d40deaa3d41cd1d960960d02ede7c9cb1aa11f0e6de70a762fc56a1cfe",
      bloxd_wasm_anim: () => "1c60276d6031e665e48c156e2df4236604f74dab0feab8b293b11b4c7b1a24bb",
      bloxd_wasm_textures: () => "4861a396a28c94df8ff3cd5e2c9bdd0e5b9b83666b9b47f0ea257272ead9d830",
      bloxd_wasm_shader_pack: () => "d034ccf54c26b6fda1db7be6d66e5857f00eef9416148578ea063d7826a82020"
    }
  },
  7024: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => Pn,
      f: () => ge,
      j: () => ee,
      k: () => ue,
      n: () => An,
      r: () => te,
      u: () => Un,
      w: () => Wn,
      x: () => Cn,
      z: () => Ye,
      A: () => Xe,
      D: () => zn,
      F: () => kn
    });
    var tN = eN(3143);
    const ON = Function.prototype.toString,
      VN = RegExp.prototype.exec,
      uN = Reflect.apply,
      KN = Function.prototype.call,
      HN = Function.prototype.apply,
      FN = Function.prototype.bind,
      fN = Object.defineProperty,
      rN = Uint8Array;
    let dN, LN;
    try {
      dN = globalThis.crypto, LN = void 0 === dN || null === dN ? void 0 : dN.getRandomValues
    } catch {}
    const BN = "bloxdBindApply";
    let jN;
    try {
      const NN = KN;
      fN(NN, BN, {
        __proto__: null,
        value: FN,
        configurable: !0
      });
      try {
        jN = NN[BN](HN)
      } finally {
        delete NN[BN]
      }
    } catch {}
    const TN = 16,
      hN = 256,
      RN = 0,
      XN = 1,
      YN = 2,
      gN = 3;
    let JN, iN = RN,
      wN = uN,
      ZN = 0;

    function bN(NN, nN) {
      return NN === `function ${nN}() { [native code] }` || NN === `function ${nN}() {\n    [native code]\n}`
    }
    const GN = 0,
      sN = 1,
      cN = 2;
    let oN = GN;

    function yN(NN, nN, eN) {
      if (oN === cN && iN === XN && ! function() {
          const NN = JN;
          return ZN >= hN && (wN(LN, dN, [NN]), ZN = 0), NN[ZN++] < 256 / TN
        }()) return function(NN, nN, eN) {
        return wN(NN, nN, eN ?? 0)
      }(...arguments);
      if (oN === GN || iN === YN) return uN(NN, nN, eN);
      let tN;
      oN = GN;
      try {
        iN === RN && (iN = gN, iN = function() {
          const NN = uN(ON, uN, []);
          if (bN(NN, "apply")) return YN;
          if (null === uN(VN, /\(\.\.\.arguments\)/, [NN]) && null === uN(VN, /^function\s*\(\.\.\.[\w$]+\)/, [NN])) return YN;
          if ("function" !== typeof jN || "function" !== typeof KN || "function" !== typeof HN || "function" !== typeof FN || "function" !== typeof fN || "function" !== typeof LN || "function" !== typeof rN || !bN(uN(ON, KN, []), "call") || !bN(uN(ON, HN, []), "apply") || !bN(uN(ON, FN, []), "bind") || !bN(uN(ON, fN, []), "defineProperty") || !bN(uN(ON, LN, []), "getRandomValues") || !bN(uN(ON, rN, []), "Uint8Array")) return YN;
          const nN = jN,
            eN = {},
            tN = function(NN) {
              return this === eN && NN === eN
            };
          try {
            if (!0 !== nN(tN, eN, [eN])) return YN;
            const NN = new rN(hN);
            nN(LN, dN, [NN]), JN = NN
          } catch {
            return YN
          }
          return wN = nN, XN
        }()), tN = uN(NN, nN, eN)
      } catch (BN) {
        throw iN = YN, BN
      }
      return oN = cN, tN
    }
    let CN = uN;

    function MN() {
      return (CN === uN ? 0 : 3) + oN
    }

    function DN() {
      const NN = MN();
      return CN = uN, NN
    }

    function pN(NN) {
      CN = NN >= 3 ? yN : uN, oN = NN % 3
    }
    const vN = Function.prototype.toString,
      IN = Object.getOwnPropertyDescriptor,
      SN = Object.prototype.hasOwnProperty,
      kN = RegExp.prototype.exec,
      UN = TextEncoder.prototype.encodeInto,
      QN = String.prototype.startsWith,
      lN = Number.prototype.toString,
      xN = WeakMap.prototype.get,
      aN = WeakMap.prototype.set,
      PN = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      EN = new TextEncoder,
      mN = new Uint8Array(1024),
      WN = 9999999,
      zN = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      qN = new WeakMap;

    function AN(NN) {
      if ("function" !== typeof NN) return "#a0.0";
      const nN = CN(xN, qN, [NN]);
      if (void 0 !== nN) return nN;
      const eN = CN(vN, NN, []),
        tN = eN.length > WN ? WN : eN.length,
        ON = `#${function(NN,nN){const eN=CN(kN,PN,[nN]);if(null===eN)return"s";const tN=eN[1];if("ProxyObject"===tN)return"p";if(""!==tN)return CN(QN,tN,["bound "])?"b":"n";try{const nN=IN(NN,"name"),eN=void 0!==nN&&CN(SN,nN,["value"])?nN.value:void 0;return"string"===typeof eN&&CN(QN,eN,["bound "])?"b":"p"}catch{return"p"}}(NN,eN)}${tN}.${function(NN){const{written:nN}=CN(UN,EN,[NN,mN]);let eN=2166136261;for(let tN=0;tN<nN;tN++)eN=(eN^mN[tN])>>>0,eN=eN+(eN<<1)+(eN<<4)+(eN<<7)+(eN<<8)+(eN<<24)>>>0;return CN(lN,eN,[36])}(eN)}`;
      return CN(aN, qN, [NN, ON]), ON
    }

    function Nn(NN) {
      const nN = CN(kN, zN, [NN]);
      return null === nN ? NN : nN[1]
    }
    var nn = eN(3157),
      en = eN(7028);
    const tn = Function.prototype.toString,
      On = Object.getOwnPropertyDescriptor,
      Vn = RegExp.prototype.exec,
      un = Object.prototype.hasOwnProperty,
      Kn = Set.prototype.has,
      Hn = WeakMap.prototype.get,
      Fn = WeakMap.prototype.set,
      fn = Reflect.get,
      rn = Object.getPrototypeOf,
      dn = Date.now,
      Ln = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Bn(NN, nN, eN) {
      return {
        code: NN,
        holder: nN,
        key: eN,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${eN}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function jn() {
      return Ln
    }
    const Tn = Ln?.Instance.prototype,
      hn = Ln?.Memory.prototype;

    function Rn() {
      return hn
    }
    let Xn, Yn;
    try {
      const NN = globalThis.crypto,
        nN = NN?.subtle;
      Xn = NN ? rn(NN) : void 0, Yn = nN ? rn(nN) : void 0
    } catch {}

    function gn(NN, nN) {
      for (let eN = NN; void 0 !== eN && null !== eN; eN = rn(eN)) {
        const NN = On(eN, nN);
        if (NN) return NN
      }
    }
    const Jn = [Bn("in", jn, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Bn("is", jn, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Bn("co", jn, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Bn("cs", jn, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Bn("mo", jn, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Bn("it", jn, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Bn("me", jn, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Bn("ex", (function() {
      return Tn
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Bn("bu", Rn, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Bn("gr", Rn, "grow", {
      tier: "punished"
    }), Bn("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Bn("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Bn("su", (function() {
      return Xn
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Bn("dg", (function() {
      return Yn
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function wn(NN) {
      let nN;
      try {
        const eN = fn(globalThis, NN);
        nN = "function" === typeof eN ? eN.prototype : void 0
      } catch {}
      return () => nN
    }

    function Zn(NN, nN, eN) {
      return eN.map((eN => Bn(NN, nN, eN)))
    }
    const bn = Bn("rx", wn("HTMLCanvasElement"), "getContext"),
      Gn = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      sn = {
        webgpu: [...Zn("gd", wn("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Zn("gq", wn("GPUQueue"), ["submit", "writeBuffer"]), ...Zn("ge", wn("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Zn("gp", wn("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), bn],
        webgl: [...Zn("g2", wn("WebGL2RenderingContext"), [...Gn, "drawArraysInstanced", "drawElementsInstanced"]), bn],
        webgl1: [...Zn("g1", wn("WebGLRenderingContext"), Gn), bn]
      };
    let cn = [];
    const yn = new WeakMap;

    function Cn(NN, nN) {
      const eN = DN();
      try {
        CN(Fn, yn, [NN, nN])
      } finally {
        pN(eN)
      }
    }

    function Mn(NN) {
      try {
        const nN = he(NN),
          eN = CN(Hn, yn, [nN]);
        return Ve(eN, NN) ? Dn(NN, !0) : `${Dn(NN,!1)}${AN(eN??nN)}`
      } catch {
        return `${Dn(NN,!1)}${AN(void 0)}`
      }
    }

    function Dn(NN, nN) {
      let {
        code: eN,
        key: tN
      } = NN;
      return `wh:${eN}${nN?"-dbg":""}:${tN}`
    }

    function pn(NN) {
      return Object.values(sn).flatMap((nN => nN.map((nN => Dn(nN, NN)))))
    }
    const vn = new Set(pn(!0)),
      In = new Set([...pn(!1), ...vn]),
      Sn = Dn(bn, !1);

    function kn(NN) {
      cn = sn[NN]
    }

    function Un(NN) {
      const nN = DN();
      try {
        return Qn(NN) || Qn(Nn(NN))
      } finally {
        pN(nN)
      }
    }

    function Qn(NN) {
      return CN(Kn, In, [NN])
    }

    function xn(NN) {
      return new Set(Jn.filter((nN => nN.tier === NN)).map((NN => `wh:${NN.code}`)))
    }
    const an = xn("punished"),
      Pn = !1,
      En = new Set(nn.b),
      mn = xn("weighted");

    function Wn(NN) {
      const nN = DN();
      try {
        return qn(Nn(NN))
      } finally {
        pN(nN)
      }
    }

    function zn(NN) {
      const nN = DN();
      try {
        return Nn(NN)
      } finally {
        pN(nN)
      }
    }

    function qn(NN) {
      return CN(Kn, mn, [NN])
    }

    function An(NN) {
      const nN = DN();
      try {
        return Ne(NN)
      } finally {
        pN(nN)
      }
    }

    function Ne(NN) {
      return CN(Kn, En, [NN])
    }

    function ne(NN) {
      return (0, en.c)(NN) || CN(Kn, an, [NN])
    }

    function ee(NN) {
      const nN = DN();
      try {
        return ne(NN) || Ne(NN)
      } finally {
        pN(nN)
      }
    }

    function te(NN) {
      const nN = DN();
      try {
        return (0, en.c)(NN) || Pn && ne(NN)
      } finally {
        pN(nN)
      }
    }

    function Oe(NN, nN) {
      let {
        isGetter: eN
      } = nN;
      const tN = On(NN, eN ? "get" : "value");
      return void 0 === tN ? void 0 : tN.value
    }

    function Ve(NN, nN) {
      let {
        isConstructor: eN,
        native: tN
      } = nN;
      return "function" === typeof NN && (!(!eN && CN(un, NN, ["prototype"])) && null !== CN(Vn, tN, [CN(tn, NN, [])]))
    }

    function ue(NN, nN) {
      return Ve(NN, Bn("", (() => {}), nN, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Ke = null,
      He = null;
    const Fe = {
      __proto__: null
    };
    let fe = 0,
      re = null;
    const de = 24,
      Le = 2e4;

    function Be() {
      try {
        return globalThis.WebAssembly === Ln
      } catch {
        return !1
      }
    }

    function je(NN) {
      try {
        return function(NN) {
          const {
            holder: nN,
            key: eN,
            onNamespace: tN,
            inSecureContext: ON
          } = NN, VN = nN(), uN = gn(VN, eN);
          if (!uN) return !(ON && !0 === globalThis.isSecureContext);
          const KN = Oe(uN, NN);
          if (!Ve(KN, NN)) return !1;
          if (tN) {
            const nN = globalThis.WebAssembly;
            if (nN !== VN && null !== nN && ("object" === typeof nN || "function" === typeof nN)) {
              const tN = fn(nN, eN);
              return tN === KN || void 0 === tN || Ve(tN, NN)
            }
          }
          return !0
        }(NN)
      } catch {
        return !1
      }
    }

    function Te(NN) {
      const nN = `wh:${NN.code}`;
      if ("punished" === NN.tier) return nN;
      try {
        return `${nN}${AN(he(NN))}`
      } catch {
        return `${nN}${AN(void 0)}`
      }
    }

    function he(NN) {
      const nN = gn(NN.holder(), NN.key),
        eN = void 0 === nN ? void 0 : Oe(nN, NN);
      return NN.onNamespace && !Be() && Ve(eN, NN) ? fn(globalThis.WebAssembly, NN.key) : eN
    }

    function Re(NN) {
      if (ne(NN)) return 5;
      const nN = Nn(NN);
      return qn(nN) ? 4 : Ne(NN) ? 3 : Qn(nN) ? function(NN) {
        return CN(Kn, vn, [NN])
      }(nN) ? -1 : nN === Sn ? 0 : 1 : 2
    }

    function Xe() {
      const NN = function() {
        const NN = MN();
        return iN === RN || iN === XN ? (CN = yN, oN = sN) : CN = uN, NN
      }();
      try {
        if (null === Ke || !ne(Ke)) {
          const NN = function() {
            if (void 0 === Ln) return null;
            let NN = Be() ? null : "wh:wa";
            const nN = nN => {
              null !== nN && (null === NN || Re(nN) > Re(NN)) && (NN = nN)
            };
            for (let eN = 0; eN < Jn.length; eN++) {
              const NN = Jn[eN];
              void 0 === NN || je(NN) || nN(Te(NN))
            }
            nN((0, nn.j)());
            for (let eN = 0; eN < cn.length; eN++) {
              const NN = cn[eN];
              void 0 === NN || je(NN) || nN(Mn(NN))
            }
            return NN
          }();
          (null === Ke || null !== NN && Re(NN) > Re(Ke)) && (Ke = NN)
        }
      } finally {
        pN(NN)
      }
    }

    function Ye(NN, nN) {
      if ("load" === nN) return void(He ??= (0, en.k)(NN, nN));
      const eN = (0, en.k)(NN, nN);
      for (let tN = 0; tN < fe; tN++)
        if (Fe[tN] === eN) return;
      fe < de && (Fe[fe++] = eN)
    }

    function ge() {
      let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== He) return He;
      if (NN && Xe(), null !== Ke) return Ke;
      if (void 0 === Ln) return "wn:unsupported";
      const nN = (0, tN.m)();
      return null === nN ? function(NN) {
        if (0 === fe) return null;
        if (NN || null === re) {
          let NN = 0;
          try {
            NN = (dn() / Le | 0) % fe
          } catch {}
          re = Fe[NN] ?? Fe[0]
        }
        return re
      }(NN) : `wn:${nN}`
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);