export const id = 110;
export const ids = [110];
export const modules = {
  7771: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => We,
      g: () => Ue,
      k: () => vj,
      n: () => rj,
      r: () => Je,
      u: () => le,
      x: () => ij
    });
    var nU = eU(3467);
    const FU = Function.prototype.toString,
      OU = RegExp.prototype.exec,
      pU = Reflect.apply,
      KU = Function.prototype.call,
      TU = Function.prototype.apply,
      wU = Function.prototype.bind,
      qU = Object.defineProperty,
      uU = Uint8Array;
    let AU, lU;
    try {
      AU = globalThis.crypto, lU = void 0 === AU || null === AU ? void 0 : AU.getRandomValues
    } catch {}
    const JU = "bloxdBindApply";
    let WU;
    try {
      const UU = KU;
      qU(UU, JU, {
        __proto__: null,
        value: wU,
        configurable: !0
      });
      try {
        WU = UU[JU](TU)
      } finally {
        delete UU[JU]
      }
    } catch {}
    const aU = 16,
      zU = 256,
      fU = 0,
      tU = 1,
      HU = 2,
      DU = 3;
    let RU, LU = fU,
      SU = pU,
      cU = 0;

    function NU(UU, jU) {
      return UU === `function ${jU}() { [native code] }` || UU === `function ${jU}() {\n    [native code]\n}`
    }
    const XU = 0,
      oU = 1,
      EU = 2;
    let BU = XU;

    function ZU(UU, jU, eU) {
      if (BU === EU && LU === tU && ! function() {
          const UU = RU;
          return cU >= zU && (SU(lU, AU, [UU]), cU = 0), UU[cU++] < 256 / aU
        }()) return function(UU, jU, eU) {
        return SU(UU, jU, eU ?? 0)
      }(...arguments);
      if (BU === XU || LU === HU) return pU(UU, jU, eU);
      let nU;
      BU = XU;
      try {
        LU === fU && (LU = DU, LU = function() {
          const UU = pU(FU, pU, []);
          if (NU(UU, "apply")) return HU;
          if (null === pU(OU, /\(\.\.\.arguments\)/, [UU]) && null === pU(OU, /^function\s*\(\.\.\.[\w$]+\)/, [UU])) return HU;
          if ("function" !== typeof WU || "function" !== typeof KU || "function" !== typeof TU || "function" !== typeof wU || "function" !== typeof qU || "function" !== typeof lU || "function" !== typeof uU || !NU(pU(FU, KU, []), "call") || !NU(pU(FU, TU, []), "apply") || !NU(pU(FU, wU, []), "bind") || !NU(pU(FU, qU, []), "defineProperty") || !NU(pU(FU, lU, []), "getRandomValues") || !NU(pU(FU, uU, []), "Uint8Array")) return HU;
          const jU = WU,
            eU = {},
            nU = function(UU) {
              return this === eU && UU === eU
            };
          try {
            if (!0 !== jU(nU, eU, [eU])) return HU;
            const UU = new uU(zU);
            jU(lU, AU, [UU]), RU = UU
          } catch {
            return HU
          }
          return SU = jU, tU
        }()), nU = pU(UU, jU, eU)
      } catch (JU) {
        throw LU = HU, JU
      }
      return BU = EU, nU
    }
    let rU = pU;

    function YU() {
      return (rU === pU ? 0 : 3) + BU
    }

    function IU() {
      const UU = YU();
      return rU = pU, UU
    }

    function GU(UU) {
      rU = UU >= 3 ? ZU : pU, BU = UU % 3
    }
    const hU = Function.prototype.toString,
      VU = Object.getOwnPropertyDescriptor,
      yU = Object.prototype.hasOwnProperty,
      iU = RegExp.prototype.exec,
      gU = TextEncoder.prototype.encodeInto,
      QU = String.prototype.startsWith,
      CU = Number.prototype.toString,
      mU = WeakMap.prototype.get,
      kU = WeakMap.prototype.set,
      sU = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      bU = new TextEncoder,
      MU = new Uint8Array(1024),
      xU = 9999999,
      vU = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      PU = new WeakMap;

    function dU(UU) {
      if ("function" !== typeof UU) return "#a0.0";
      const jU = rU(mU, PU, [UU]);
      if (void 0 !== jU) return jU;
      const eU = rU(hU, UU, []),
        nU = eU.length > xU ? xU : eU.length,
        FU = `#${function(UU,jU){const eU=rU(iU,sU,[jU]);if(null===eU)return"s";const nU=eU[1];if("ProxyObject"===nU)return"p";if(""!==nU)return rU(QU,nU,["bound "])?"b":"n";try{const jU=VU(UU,"name"),eU=void 0!==jU&&rU(yU,jU,["value"])?jU.value:void 0;return"string"===typeof eU&&rU(QU,eU,["bound "])?"b":"p"}catch{return"p"}}(UU,eU)}${nU}.${function(UU){const{written:jU}=rU(gU,bU,[UU,MU]);let eU=2166136261;for(let nU=0;nU<jU;nU++)eU=(eU^MU[nU])>>>0,eU=eU+(eU<<1)+(eU<<4)+(eU<<7)+(eU<<8)+(eU<<24)>>>0;return rU(CU,eU,[36])}(eU)}`;
      return rU(kU, PU, [UU, FU]), FU
    }
    var Uj = eU(3481);

    function jj(UU, jU) {
      return "load" === jU ? `wb:${UU}` : `wb:${UU}:${jU}`
    }

    function ej(UU) {
      if (UU.length < 2 || "w" !== UU[0] || "b" !== UU[1]) return null;
      if (2 === UU.length) return "load";
      if (3 === UU.length || ":" !== UU[2]) return null;
      let jU = 3;
      for (; jU < UU.length && ":" !== UU[jU];) jU++;
      return jU === UU.length ? "load" : nj(UU, jU + 1, "ahead") ? "ahead" : nj(UU, jU + 1, "reload") ? "reload" : "optional"
    }

    function nj(UU, jU, eU) {
      if (UU.length - jU !== eU.length) return !1;
      for (let nU = 0; nU < eU.length; nU++)
        if (UU[jU + nU] !== eU[nU]) return !1;
      return !0
    }

    function Fj(UU) {
      return "load" === ej(UU)
    }
    const Oj = Function.prototype.toString,
      pj = Object.getOwnPropertyDescriptor,
      Kj = RegExp.prototype.exec,
      Tj = Object.prototype.hasOwnProperty,
      wj = Set.prototype.has,
      qj = WeakMap.prototype.get,
      uj = WeakMap.prototype.set,
      Aj = Reflect.get,
      lj = Object.getPrototypeOf,
      Jj = Date.now,
      Wj = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function aj(UU, jU, eU) {
      return {
        code: UU,
        holder: jU,
        key: eU,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${eU}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function zj() {
      return Wj
    }
    const fj = Wj?.Instance.prototype,
      tj = Wj?.Memory.prototype;

    function Hj() {
      return tj
    }
    let Dj, Rj;
    try {
      const UU = globalThis.crypto,
        jU = UU?.subtle;
      Dj = UU ? lj(UU) : void 0, Rj = jU ? lj(jU) : void 0
    } catch {}

    function Lj(UU, jU) {
      for (let eU = UU; void 0 !== eU && null !== eU; eU = lj(eU)) {
        const UU = pj(eU, jU);
        if (UU) return UU
      }
    }
    const Sj = [aj("in", zj, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), aj("is", zj, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), aj("co", zj, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), aj("cs", zj, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), aj("mo", zj, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), aj("it", zj, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), aj("me", zj, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), aj("ex", (function() {
      return fj
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), aj("bu", Hj, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), aj("gr", Hj, "grow", {
      tier: "punished"
    }), aj("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), aj("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), aj("su", (function() {
      return Dj
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), aj("dg", (function() {
      return Rj
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function cj(UU) {
      let jU;
      try {
        const eU = Aj(globalThis, UU);
        jU = "function" === typeof eU ? eU.prototype : void 0
      } catch {}
      return () => jU
    }

    function Nj(UU, jU, eU) {
      return eU.map((eU => aj(UU, jU, eU)))
    }
    const Xj = aj("rx", cj("HTMLCanvasElement"), "getContext"),
      oj = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Ej = {
        webgpu: [...Nj("gd", cj("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Nj("gq", cj("GPUQueue"), ["submit", "writeBuffer"]), ...Nj("ge", cj("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Nj("gp", cj("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Xj],
        webgl: [...Nj("g2", cj("WebGL2RenderingContext"), [...oj, "drawArraysInstanced", "drawElementsInstanced"]), Xj],
        webgl1: [...Nj("g1", cj("WebGLRenderingContext"), oj), Xj]
      };
    let Bj = [];
    const Zj = new WeakMap;

    function rj(UU, jU) {
      const eU = IU();
      try {
        rU(uj, Zj, [UU, jU])
      } finally {
        GU(eU)
      }
    }

    function Yj(UU) {
      try {
        const jU = ue(UU),
          eU = rU(qj, Zj, [jU]);
        return dj(eU, UU) ? Ij(UU, !0) : `${Ij(UU,!1)}${dU(eU??jU)}`
      } catch {
        return `${Ij(UU,!1)}${dU(void 0)}`
      }
    }

    function Ij(UU, jU) {
      let {
        code: eU,
        key: nU
      } = UU;
      return `wh:${eU}${jU?"-dbg":""}:${nU}`
    }

    function Gj(UU) {
      return Object.values(Ej).flatMap((jU => jU.map((jU => Ij(jU, UU)))))
    }
    const hj = new Set(Gj(!0)),
      Vj = new Set([...Gj(!1), ...hj]),
      yj = Ij(Xj, !1);

    function ij(UU) {
      Bj = Ej[UU]
    }

    function gj(UU) {
      return rU(wj, Vj, [UU])
    }

    function Qj(UU) {
      return new Set(Sj.filter((jU => jU.tier === UU)).map((UU => `wh:${UU.code}`)))
    }
    const Cj = Qj("punished"),
      mj = !1,
      kj = new Set(Uj.e),
      sj = Qj("weighted");

    function bj(UU) {
      return rU(wj, sj, [UU])
    }

    function Mj(UU) {
      return rU(wj, kj, [UU])
    }

    function xj(UU) {
      return Fj(UU) || rU(wj, Cj, [UU])
    }

    function vj(UU) {
      const jU = IU();
      try {
        return Fj(UU) || mj && xj(UU)
      } finally {
        GU(jU)
      }
    }

    function Pj(UU, jU) {
      let {
        isGetter: eU
      } = jU;
      const nU = pj(UU, eU ? "get" : "value");
      return void 0 === nU ? void 0 : nU.value
    }

    function dj(UU, jU) {
      let {
        isConstructor: eU,
        native: nU
      } = jU;
      return "function" === typeof UU && (!(!eU && rU(Tj, UU, ["prototype"])) && null !== rU(Kj, nU, [rU(Oj, UU, [])]))
    }

    function Ue(UU, jU) {
      return dj(UU, aj("", (() => {}), jU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let je = null,
      ee = null;
    const ne = {
      __proto__: null
    };
    let Fe = 0,
      Oe = null;
    const pe = 24,
      Ke = 2e4;

    function Te() {
      try {
        return globalThis.WebAssembly === Wj
      } catch {
        return !1
      }
    }

    function we(UU) {
      try {
        return function(UU) {
          const {
            holder: jU,
            key: eU,
            onNamespace: nU,
            inSecureContext: FU
          } = UU, OU = jU(), pU = Lj(OU, eU);
          if (!pU) return !(FU && !0 === globalThis.isSecureContext);
          const KU = Pj(pU, UU);
          if (!dj(KU, UU)) return !1;
          if (nU) {
            const jU = globalThis.WebAssembly;
            if (jU !== OU && null !== jU && ("object" === typeof jU || "function" === typeof jU)) {
              const nU = Aj(jU, eU);
              return nU === KU || void 0 === nU || dj(nU, UU)
            }
          }
          return !0
        }(UU)
      } catch {
        return !1
      }
    }

    function qe(UU) {
      const jU = `wh:${UU.code}`;
      if ("punished" === UU.tier) return jU;
      try {
        return `${jU}${dU(ue(UU))}`
      } catch {
        return `${jU}${dU(void 0)}`
      }
    }

    function ue(UU) {
      const jU = Lj(UU.holder(), UU.key),
        eU = void 0 === jU ? void 0 : Pj(jU, UU);
      return UU.onNamespace && !Te() && dj(eU, UU) ? Aj(globalThis.WebAssembly, UU.key) : eU
    }

    function Ae(UU) {
      if (xj(UU)) return 5;
      const jU = function(UU) {
        const jU = rU(iU, vU, [UU]);
        return null === jU ? UU : jU[1]
      }(UU);
      return bj(jU) ? 4 : Mj(UU) ? 3 : gj(jU) ? function(UU) {
        return rU(wj, hj, [UU])
      }(jU) ? -1 : jU === yj ? 0 : 1 : 2
    }

    function le() {
      const UU = function() {
        const UU = YU();
        return LU === fU || LU === tU ? (rU = ZU, BU = oU) : rU = pU, UU
      }();
      try {
        if (null === je || !xj(je)) {
          const UU = function() {
            if (void 0 === Wj) return null;
            let UU = Te() ? null : "wh:wa";
            const jU = jU => {
              null !== jU && (null === UU || Ae(jU) > Ae(UU)) && (UU = jU)
            };
            for (let eU = 0; eU < Sj.length; eU++) {
              const UU = Sj[eU];
              void 0 === UU || we(UU) || jU(qe(UU))
            }
            jU((0, Uj.p)());
            for (let eU = 0; eU < Bj.length; eU++) {
              const UU = Bj[eU];
              void 0 === UU || we(UU) || jU(Yj(UU))
            }
            return UU
          }();
          (null === je || null !== UU && Ae(UU) > Ae(je)) && (je = UU)
        }
      } finally {
        GU(UU)
      }
    }

    function Je(UU, jU) {
      if ("load" === jU) return void(ee ??= jj(UU, jU));
      const eU = jj(UU, jU);
      for (let nU = 0; nU < Fe; nU++)
        if (ne[nU] === eU) return;
      Fe < pe && (ne[Fe++] = eU)
    }

    function We() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== ee) return ee;
      if (UU && le(), null !== je) return je;
      if (void 0 === Wj) return "wn:unsupported";
      const jU = (0, nU.t)();
      return null === jU ? function(UU) {
        if (0 === Fe) return null;
        if (UU || null === Oe) {
          let UU = 0;
          try {
            UU = (Jj() / Ke | 0) % Fe
          } catch {}
          Oe = ne[UU] ?? ne[0]
        }
        return Oe
      }(UU) : `wn:${jU}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);