export const id = 99;
export const ids = [99];
export const modules = {
  6279: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => Xu,
      f: () => oF,
      j: () => Yu,
      k: () => uF,
      n: () => Hu,
      p: () => Vu,
      q: () => Iu,
      r: () => lu,
      v: () => cu,
      x: () => AF,
      A: () => dF,
      E: () => Ou,
      F: () => ru
    });
    var tU = FU(2863);
    const aU = Function.prototype.toString,
      gU = RegExp.prototype.exec,
      pU = Reflect.apply,
      nU = Function.prototype.call,
      NU = Function.prototype.apply,
      dU = Function.prototype.bind,
      AU = Object.defineProperty,
      oU = Uint8Array;
    let WU, KU;
    try {
      WU = globalThis.crypto, KU = void 0 === WU || null === WU ? void 0 : WU.getRandomValues
    } catch {}
    const xU = "bloxdBindApply";
    let LU;
    try {
      const UU = nU;
      AU(UU, xU, {
        __proto__: null,
        value: dU,
        configurable: !0
      });
      try {
        LU = UU[xU](NU)
      } finally {
        delete UU[xU]
      }
    } catch {}
    const eU = 16,
      bU = 256,
      qU = 0,
      CU = 1,
      vU = 2,
      iU = 3;
    let sU, GU = qU,
      PU = pU,
      hU = 0;

    function EU(UU, uU) {
      return UU === `function ${uU}() { [native code] }` || UU === `function ${uU}() {\n    [native code]\n}`
    }
    const yU = 0,
      cU = 1,
      zU = 2;
    let JU = yU;

    function SU(UU, uU, FU) {
      if (JU === zU && GU === CU && ! function() {
          const UU = sU;
          return hU >= bU && (PU(KU, WU, [UU]), hU = 0), UU[hU++] < 256 / eU
        }()) return function(UU, uU, FU) {
        return PU(UU, uU, FU ?? 0)
      }(...arguments);
      if (JU === yU || GU === vU) return pU(UU, uU, FU);
      let tU;
      JU = yU;
      try {
        GU === qU && (GU = iU, GU = function() {
          const UU = pU(aU, pU, []);
          if (EU(UU, "apply")) return vU;
          if (null === pU(gU, /\(\.\.\.arguments\)/, [UU]) && null === pU(gU, /^function\s*\(\.\.\.[\w$]+\)/, [UU])) return vU;
          if ("function" !== typeof LU || "function" !== typeof nU || "function" !== typeof NU || "function" !== typeof dU || "function" !== typeof AU || "function" !== typeof KU || "function" !== typeof oU || !EU(pU(aU, nU, []), "call") || !EU(pU(aU, NU, []), "apply") || !EU(pU(aU, dU, []), "bind") || !EU(pU(aU, AU, []), "defineProperty") || !EU(pU(aU, KU, []), "getRandomValues") || !EU(pU(aU, oU, []), "Uint8Array")) return vU;
          const uU = LU,
            FU = {},
            tU = function(UU) {
              return this === FU && UU === FU
            };
          try {
            if (!0 !== uU(tU, FU, [FU])) return vU;
            const UU = new oU(bU);
            uU(KU, WU, [UU]), sU = UU
          } catch {
            return vU
          }
          return PU = uU, CU
        }()), tU = pU(UU, uU, FU)
      } catch (xU) {
        throw GU = vU, xU
      }
      return JU = zU, tU
    }
    let ZU = pU;

    function jU() {
      return (ZU === pU ? 0 : 3) + JU
    }

    function QU() {
      const UU = jU();
      return ZU = pU, UU
    }

    function rU(UU) {
      ZU = UU >= 3 ? SU : pU, JU = UU % 3
    }
    const IU = Function.prototype.toString,
      kU = Object.getOwnPropertyDescriptor,
      BU = Object.prototype.hasOwnProperty,
      MU = RegExp.prototype.exec,
      XU = TextEncoder.prototype.encodeInto,
      RU = String.prototype.startsWith,
      fU = Number.prototype.toString,
      lU = WeakMap.prototype.get,
      OU = WeakMap.prototype.set,
      TU = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      HU = new TextEncoder,
      mU = new Uint8Array(1024),
      wU = 9999999,
      YU = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      VU = new WeakMap;

    function DU(UU) {
      if ("function" !== typeof UU) return "#a0.0";
      const uU = ZU(lU, VU, [UU]);
      if (void 0 !== uU) return uU;
      const FU = ZU(IU, UU, []),
        tU = FU.length > wU ? wU : FU.length,
        aU = `#${function(UU,uU){const FU=ZU(MU,TU,[uU]);if(null===FU)return"s";const tU=FU[1];if("ProxyObject"===tU)return"p";if(""!==tU)return ZU(RU,tU,["bound "])?"b":"n";try{const uU=kU(UU,"name"),FU=void 0!==uU&&ZU(BU,uU,["value"])?uU.value:void 0;return"string"===typeof FU&&ZU(RU,FU,["bound "])?"b":"p"}catch{return"p"}}(UU,FU)}${tU}.${function(UU){const{written:uU}=ZU(XU,HU,[UU,mU]);let FU=2166136261;for(let tU=0;tU<uU;tU++)FU=(FU^mU[tU])>>>0,FU=FU+(FU<<1)+(FU<<4)+(FU<<7)+(FU<<8)+(FU<<24)>>>0;return ZU(fU,FU,[36])}(FU)}`;
      return ZU(OU, VU, [UU, aU]), aU
    }

    function Uu(UU) {
      const uU = ZU(MU, YU, [UU]);
      return null === uU ? UU : uU[1]
    }
    var uu = FU(2873);
    const Fu = Function.prototype.toString,
      tu = Object.getOwnPropertyDescriptor,
      au = RegExp.prototype.exec,
      gu = Object.prototype.hasOwnProperty,
      pu = Set.prototype.has,
      nu = WeakMap.prototype.get,
      Nu = WeakMap.prototype.set,
      du = Reflect.get,
      Au = Object.getPrototypeOf,
      ou = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Wu(UU, uU, FU) {
      return {
        code: UU,
        holder: uU,
        key: FU,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${FU}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Ku() {
      return ou
    }
    const xu = ou?.Instance.prototype,
      Lu = ou?.Memory.prototype;

    function eu() {
      return Lu
    }
    let bu, qu;
    try {
      const UU = globalThis.crypto,
        uU = UU?.subtle;
      bu = UU ? Au(UU) : void 0, qu = uU ? Au(uU) : void 0
    } catch {}

    function Cu(UU, uU) {
      for (let FU = UU; void 0 !== FU && null !== FU; FU = Au(FU)) {
        const UU = tu(FU, uU);
        if (UU) return UU
      }
    }
    const vu = [Wu("in", Ku, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Wu("is", Ku, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Wu("co", Ku, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Wu("cs", Ku, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Wu("mo", Ku, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Wu("it", Ku, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Wu("me", Ku, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Wu("ex", (function() {
      return xu
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Wu("bu", eu, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Wu("gr", eu, "grow", {
      tier: "punished"
    }), Wu("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Wu("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Wu("su", (function() {
      return bu
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Wu("dg", (function() {
      return qu
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function iu(UU) {
      let uU;
      try {
        const FU = du(globalThis, UU);
        uU = "function" === typeof FU ? FU.prototype : void 0
      } catch {}
      return () => uU
    }

    function su(UU, uU, FU) {
      return FU.map((FU => Wu(UU, uU, FU)))
    }
    const Gu = Wu("rx", iu("HTMLCanvasElement"), "getContext"),
      Pu = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      hu = {
        webgpu: [...su("gd", iu("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...su("gq", iu("GPUQueue"), ["submit", "writeBuffer"]), ...su("ge", iu("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...su("gp", iu("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Gu],
        webgl: [...su("g2", iu("WebGL2RenderingContext"), [...Pu, "drawArraysInstanced", "drawElementsInstanced"]), Gu],
        webgl1: [...su("g1", iu("WebGLRenderingContext"), Pu), Gu]
      };
    let Eu = [];
    const yu = new WeakMap;

    function cu(UU, uU) {
      const FU = QU();
      try {
        ZU(Nu, yu, [UU, uU])
      } finally {
        rU(FU)
      }
    }

    function zu(UU) {
      try {
        const uU = nF(UU),
          FU = ZU(nu, yu, [uU]);
        return UF(FU, UU) ? Ju(UU, !0) : `${Ju(UU,!1)}${DU(FU??uU)}`
      } catch {
        return `${Ju(UU,!1)}${DU(void 0)}`
      }
    }

    function Ju(UU, uU) {
      let {
        code: FU,
        key: tU
      } = UU;
      return `wh:${FU}${uU?"-dbg":""}:${tU}`
    }

    function Su(UU) {
      return Object.values(hu).flatMap((uU => uU.map((uU => Ju(uU, UU)))))
    }
    const Zu = new Set(Su(!0)),
      ju = new Set([...Su(!1), ...Zu]),
      Qu = Ju(Gu, !1);

    function ru(UU) {
      Eu = hu[UU]
    }

    function Iu(UU) {
      const uU = QU();
      try {
        return ku(UU) || ku(Uu(UU))
      } finally {
        rU(uU)
      }
    }

    function ku(UU) {
      return ZU(pu, ju, [UU])
    }

    function Bu(UU) {
      return new Set(vu.filter((uU => uU.tier === UU)).map((UU => `wh:${UU.code}`)))
    }
    const Mu = Bu("punished"),
      Xu = !1,
      Ru = new Set(uu.e),
      fu = Bu("weighted");

    function lu(UU) {
      const uU = QU();
      try {
        return Tu(Uu(UU))
      } finally {
        rU(uU)
      }
    }

    function Ou(UU) {
      const uU = QU();
      try {
        return Uu(UU)
      } finally {
        rU(uU)
      }
    }

    function Tu(UU) {
      return ZU(pu, fu, [UU])
    }

    function Hu(UU) {
      const uU = QU();
      try {
        return mu(UU)
      } finally {
        rU(uU)
      }
    }

    function mu(UU) {
      return ZU(pu, Ru, [UU])
    }

    function wu(UU) {
      return "wb" === UU || ZU(pu, Mu, [UU])
    }

    function Yu(UU) {
      const uU = QU();
      try {
        return wu(UU) || mu(UU)
      } finally {
        rU(uU)
      }
    }

    function Vu(UU) {
      const uU = QU();
      try {
        return "wb" === UU || Xu && wu(UU)
      } finally {
        rU(uU)
      }
    }

    function Du(UU, uU) {
      let {
        isGetter: FU
      } = uU;
      const tU = tu(UU, FU ? "get" : "value");
      return void 0 === tU ? void 0 : tU.value
    }

    function UF(UU, uU) {
      let {
        isConstructor: FU,
        native: tU
      } = uU;
      return "function" === typeof UU && (!(!FU && ZU(gu, UU, ["prototype"])) && null !== ZU(au, tU, [ZU(Fu, UU, [])]))
    }

    function uF(UU, uU) {
      return UF(UU, Wu("", (() => {}), uU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let FF = null,
      tF = !1;

    function aF() {
      try {
        return globalThis.WebAssembly === ou
      } catch {
        return !1
      }
    }

    function gF(UU) {
      try {
        return function(UU) {
          const {
            holder: uU,
            key: FU,
            onNamespace: tU,
            inSecureContext: aU
          } = UU, gU = uU(), pU = Cu(gU, FU);
          if (!pU) return !(aU && !0 === globalThis.isSecureContext);
          const nU = Du(pU, UU);
          if (!UF(nU, UU)) return !1;
          if (tU) {
            const uU = globalThis.WebAssembly;
            if (uU !== gU && null !== uU && ("object" === typeof uU || "function" === typeof uU)) {
              const tU = du(uU, FU);
              return tU === nU || void 0 === tU || UF(tU, UU)
            }
          }
          return !0
        }(UU)
      } catch {
        return !1
      }
    }

    function pF(UU) {
      const uU = `wh:${UU.code}`;
      if ("punished" === UU.tier) return uU;
      try {
        return `${uU}${DU(nF(UU))}`
      } catch {
        return `${uU}${DU(void 0)}`
      }
    }

    function nF(UU) {
      const uU = Cu(UU.holder(), UU.key),
        FU = void 0 === uU ? void 0 : Du(uU, UU);
      return UU.onNamespace && !aF() && UF(FU, UU) ? du(globalThis.WebAssembly, UU.key) : FU
    }

    function NF(UU) {
      if (wu(UU)) return 5;
      const uU = Uu(UU);
      return Tu(uU) ? 4 : mu(UU) ? 3 : ku(uU) ? function(UU) {
        return ZU(pu, Zu, [UU])
      }(uU) ? -1 : uU === Qu ? 0 : 1 : 2
    }

    function dF() {
      const UU = function() {
        const UU = jU();
        return GU === qU || GU === CU ? (ZU = SU, JU = cU) : ZU = pU, UU
      }();
      try {
        if (null === FF || !wu(FF)) {
          const UU = function() {
            if (void 0 === ou) return null;
            let UU = aF() ? null : "wh:wa";
            const uU = uU => {
              null !== uU && (null === UU || NF(uU) > NF(UU)) && (UU = uU)
            };
            for (let FU = 0; FU < vu.length; FU++) {
              const UU = vu[FU];
              void 0 === UU || gF(UU) || uU(pF(UU))
            }
            uU((0, uu.k)());
            for (let FU = 0; FU < Eu.length; FU++) {
              const UU = Eu[FU];
              void 0 === UU || gF(UU) || uU(zu(UU))
            }
            return UU
          }();
          (null === FF || null !== UU && NF(UU) > NF(FF)) && (FF = UU)
        }
      } finally {
        rU(UU)
      }
    }

    function AF() {
      tF = !0
    }

    function oF() {
      if (tF) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && dF(), null !== FF) return FF;
      if (void 0 === ou) return "wn:unsupported";
      const UU = (0, tU.q)();
      return null === UU ? null : `wn:${UU}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);