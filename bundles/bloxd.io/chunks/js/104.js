export const id = 104;
export const ids = [104];
export const modules = {
  7087: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wE,
      f: () => OE,
      h: () => ey,
      j: () => oy,
      n: () => gE,
      q: () => tE,
      s: () => Ny
    });
    var kO = EO(3171);
    const LO = Function.prototype.toString,
      zO = RegExp.prototype.exec,
      nO = Reflect.apply,
      dO = Function.prototype.call,
      BO = Function.prototype.apply,
      HO = Function.prototype.bind,
      QO = Object.defineProperty,
      hO = Uint8Array;
    let VO, tO;
    try {
      VO = globalThis.crypto, tO = void 0 === VO || null === VO ? void 0 : VO.getRandomValues
    } catch {}
    const gO = "bloxdBindApply";
    let wO;
    try {
      const OO = dO;
      QO(OO, gO, {
        __proto__: null,
        value: HO,
        configurable: !0
      });
      try {
        wO = OO[gO](BO)
      } finally {
        delete OO[gO]
      }
    } catch {}
    const bO = 16,
      DO = 256,
      UO = 0,
      RO = 1,
      KO = 2,
      cO = 3;
    let FO, fO = UO,
      GO = nO,
      ZO = 0;

    function vO(OO, yO) {
      return OO === `function ${yO}() { [native code] }` || OO === `function ${yO}() {\n    [native code]\n}`
    }
    const JO = 0,
      pO = 1,
      mO = 2;
    let jO = JO;

    function sO(OO, yO, EO) {
      if (jO === mO && fO === RO && ! function() {
          const OO = FO;
          return ZO >= DO && (GO(tO, VO, [OO]), ZO = 0), OO[ZO++] < 256 / bO
        }()) return function(OO, yO, EO) {
        return GO(OO, yO, EO ?? 0)
      }(...arguments);
      if (jO === JO || fO === KO) return nO(OO, yO, EO);
      let kO;
      jO = JO;
      try {
        fO === UO && (fO = cO, fO = function() {
          const OO = nO(LO, nO, []);
          if (vO(OO, "apply")) return KO;
          if (null === nO(zO, /\(\.\.\.arguments\)/, [OO]) && null === nO(zO, /^function\s*\(\.\.\.[\w$]+\)/, [OO])) return KO;
          if ("function" !== typeof wO || "function" !== typeof dO || "function" !== typeof BO || "function" !== typeof HO || "function" !== typeof QO || "function" !== typeof tO || "function" !== typeof hO || !vO(nO(LO, dO, []), "call") || !vO(nO(LO, BO, []), "apply") || !vO(nO(LO, HO, []), "bind") || !vO(nO(LO, QO, []), "defineProperty") || !vO(nO(LO, tO, []), "getRandomValues") || !vO(nO(LO, hO, []), "Uint8Array")) return KO;
          const yO = wO,
            EO = {},
            kO = function(OO) {
              return this === EO && OO === EO
            };
          try {
            if (!0 !== yO(kO, EO, [EO])) return KO;
            const OO = new hO(DO);
            yO(tO, VO, [OO]), FO = OO
          } catch {
            return KO
          }
          return GO = yO, RO
        }()), kO = nO(OO, yO, EO)
      } catch (gO) {
        throw fO = KO, gO
      }
      return jO = mO, kO
    }
    let oO = nO;

    function iO() {
      return (oO === nO ? 0 : 3) + jO
    }

    function lO() {
      const OO = iO();
      return oO = nO, OO
    }

    function TO(OO) {
      oO = OO >= 3 ? sO : nO, jO = OO % 3
    }
    const uO = Function.prototype.toString,
      qO = Object.getOwnPropertyDescriptor,
      xO = Object.prototype.hasOwnProperty,
      NO = RegExp.prototype.exec,
      IO = TextEncoder.prototype.encodeInto,
      YO = String.prototype.startsWith,
      XO = Number.prototype.toString,
      aO = WeakMap.prototype.get,
      CO = WeakMap.prototype.set,
      PO = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      rO = new TextEncoder,
      WO = new Uint8Array(1024),
      AO = 9999999,
      eO = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      SO = new WeakMap;

    function MO(OO) {
      if ("function" !== typeof OO) return "#a0.0";
      const yO = oO(aO, SO, [OO]);
      if (void 0 !== yO) return yO;
      const EO = oO(uO, OO, []),
        kO = EO.length > AO ? AO : EO.length,
        LO = `#${function(OO,yO){const EO=oO(NO,PO,[yO]);if(null===EO)return"s";const kO=EO[1];if("ProxyObject"===kO)return"p";if(""!==kO)return oO(YO,kO,["bound "])?"b":"n";try{const yO=qO(OO,"name"),EO=void 0!==yO&&oO(xO,yO,["value"])?yO.value:void 0;return"string"===typeof EO&&oO(YO,EO,["bound "])?"b":"p"}catch{return"p"}}(OO,EO)}${kO}.${function(OO){const{written:yO}=oO(IO,rO,[OO,WO]);let EO=2166136261;for(let kO=0;kO<yO;kO++)EO=(EO^WO[kO])>>>0,EO=EO+(EO<<1)+(EO<<4)+(EO<<7)+(EO<<8)+(EO<<24)>>>0;return oO(XO,EO,[36])}(EO)}`;
      return oO(CO, SO, [OO, LO]), LO
    }
    var Oy = EO(3185);

    function yy(OO, yO) {
      return "load" === yO ? `wb:${OO}` : `wb:${OO}:${yO}`
    }

    function Ey(OO) {
      if (OO.length < 2 || "w" !== OO[0] || "b" !== OO[1]) return null;
      if (2 === OO.length) return "load";
      if (3 === OO.length || ":" !== OO[2]) return null;
      let yO = 3;
      for (; yO < OO.length && ":" !== OO[yO];) yO++;
      return yO === OO.length ? "load" : ky(OO, yO + 1, "ahead") ? "ahead" : ky(OO, yO + 1, "reload") ? "reload" : "optional"
    }

    function ky(OO, yO, EO) {
      if (OO.length - yO !== EO.length) return !1;
      for (let kO = 0; kO < EO.length; kO++)
        if (OO[yO + kO] !== EO[kO]) return !1;
      return !0
    }

    function Ly(OO) {
      return "load" === Ey(OO)
    }
    const zy = Function.prototype.toString,
      ny = Object.getOwnPropertyDescriptor,
      dy = RegExp.prototype.exec,
      By = Object.prototype.hasOwnProperty,
      Hy = Set.prototype.has,
      Qy = WeakMap.prototype.get,
      hy = WeakMap.prototype.set,
      Vy = Reflect.get,
      ty = Object.getPrototypeOf,
      gy = Date.now,
      wy = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function by(OO, yO, EO) {
      return {
        code: OO,
        holder: yO,
        key: EO,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${EO}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Dy() {
      return wy
    }
    const Uy = wy?.Instance.prototype,
      Ry = wy?.Memory.prototype;

    function Ky() {
      return Ry
    }
    let cy, Fy;
    try {
      const OO = globalThis.crypto,
        yO = OO?.subtle;
      cy = OO ? ty(OO) : void 0, Fy = yO ? ty(yO) : void 0
    } catch {}

    function fy(OO, yO) {
      for (let EO = OO; void 0 !== EO && null !== EO; EO = ty(EO)) {
        const OO = ny(EO, yO);
        if (OO) return OO
      }
    }
    const Gy = [by("in", Dy, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), by("is", Dy, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), by("co", Dy, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), by("cs", Dy, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), by("mo", Dy, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), by("it", Dy, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), by("me", Dy, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), by("ex", (function() {
      return Uy
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), by("bu", Ky, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), by("gr", Ky, "grow", {
      tier: "punished"
    }), by("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), by("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), by("su", (function() {
      return cy
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), by("dg", (function() {
      return Fy
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Zy(OO) {
      let yO;
      try {
        const EO = Vy(globalThis, OO);
        yO = "function" === typeof EO ? EO.prototype : void 0
      } catch {}
      return () => yO
    }

    function vy(OO, yO, EO) {
      return EO.map((EO => by(OO, yO, EO)))
    }
    const Jy = by("rx", Zy("HTMLCanvasElement"), "getContext"),
      py = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      my = {
        webgpu: [...vy("gd", Zy("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...vy("gq", Zy("GPUQueue"), ["submit", "writeBuffer"]), ...vy("ge", Zy("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...vy("gp", Zy("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Jy],
        webgl: [...vy("g2", Zy("WebGL2RenderingContext"), [...py, "drawArraysInstanced", "drawElementsInstanced"]), Jy],
        webgl1: [...vy("g1", Zy("WebGLRenderingContext"), py), Jy]
      };
    let jy = [];
    const sy = new WeakMap;

    function oy(OO, yO) {
      const EO = lO();
      try {
        oO(hy, sy, [OO, yO])
      } finally {
        TO(EO)
      }
    }

    function iy(OO) {
      try {
        const yO = hE(OO),
          EO = oO(Qy, sy, [yO]);
        return My(EO, OO) ? ly(OO, !0) : `${ly(OO,!1)}${MO(EO??yO)}`
      } catch {
        return `${ly(OO,!1)}${MO(void 0)}`
      }
    }

    function ly(OO, yO) {
      let {
        code: EO,
        key: kO
      } = OO;
      return `wh:${EO}${yO?"-dbg":""}:${kO}`
    }

    function Ty(OO) {
      return Object.values(my).flatMap((yO => yO.map((yO => ly(yO, OO)))))
    }
    const uy = new Set(Ty(!0)),
      qy = new Set([...Ty(!1), ...uy]),
      xy = ly(Jy, !1);

    function Ny(OO) {
      jy = my[OO]
    }

    function Iy(OO) {
      return oO(Hy, qy, [OO])
    }

    function Yy(OO) {
      return new Set(Gy.filter((yO => yO.tier === OO)).map((OO => `wh:${OO.code}`)))
    }
    const Xy = Yy("punished"),
      ay = !1,
      Cy = new Set(Oy.e),
      Py = Yy("weighted");

    function ry(OO) {
      return oO(Hy, Py, [OO])
    }

    function Wy(OO) {
      return oO(Hy, Cy, [OO])
    }

    function Ay(OO) {
      return Ly(OO) || oO(Hy, Xy, [OO])
    }

    function ey(OO) {
      const yO = lO();
      try {
        return Ly(OO) || ay && Ay(OO)
      } finally {
        TO(yO)
      }
    }

    function Sy(OO, yO) {
      let {
        isGetter: EO
      } = yO;
      const kO = ny(OO, EO ? "get" : "value");
      return void 0 === kO ? void 0 : kO.value
    }

    function My(OO, yO) {
      let {
        isConstructor: EO,
        native: kO
      } = yO;
      return "function" === typeof OO && (!(!EO && oO(By, OO, ["prototype"])) && null !== oO(dy, kO, [oO(zy, OO, [])]))
    }

    function OE(OO, yO) {
      return My(OO, by("", (() => {}), yO, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let yE = null,
      EE = null;
    const kE = {
      __proto__: null
    };
    let LE = 0,
      zE = null;
    const nE = 24,
      dE = 2e4;

    function BE() {
      try {
        return globalThis.WebAssembly === wy
      } catch {
        return !1
      }
    }

    function HE(OO) {
      try {
        return function(OO) {
          const {
            holder: yO,
            key: EO,
            onNamespace: kO,
            inSecureContext: LO
          } = OO, zO = yO(), nO = fy(zO, EO);
          if (!nO) return !(LO && !0 === globalThis.isSecureContext);
          const dO = Sy(nO, OO);
          if (!My(dO, OO)) return !1;
          if (kO) {
            const yO = globalThis.WebAssembly;
            if (yO !== zO && null !== yO && ("object" === typeof yO || "function" === typeof yO)) {
              const kO = Vy(yO, EO);
              return kO === dO || void 0 === kO || My(kO, OO)
            }
          }
          return !0
        }(OO)
      } catch {
        return !1
      }
    }

    function QE(OO) {
      const yO = `wh:${OO.code}`;
      if ("punished" === OO.tier) return yO;
      try {
        return `${yO}${MO(hE(OO))}`
      } catch {
        return `${yO}${MO(void 0)}`
      }
    }

    function hE(OO) {
      const yO = fy(OO.holder(), OO.key),
        EO = void 0 === yO ? void 0 : Sy(yO, OO);
      return OO.onNamespace && !BE() && My(EO, OO) ? Vy(globalThis.WebAssembly, OO.key) : EO
    }

    function VE(OO) {
      if (Ay(OO)) return 5;
      const yO = function(OO) {
        const yO = oO(NO, eO, [OO]);
        return null === yO ? OO : yO[1]
      }(OO);
      return ry(yO) ? 4 : Wy(OO) ? 3 : Iy(yO) ? function(OO) {
        return oO(Hy, uy, [OO])
      }(yO) ? -1 : yO === xy ? 0 : 1 : 2
    }

    function tE() {
      const OO = function() {
        const OO = iO();
        return fO === UO || fO === RO ? (oO = sO, jO = pO) : oO = nO, OO
      }();
      try {
        if (null === yE || !Ay(yE)) {
          const OO = function() {
            if (void 0 === wy) return null;
            let OO = BE() ? null : "wh:wa";
            const yO = yO => {
              null !== yO && (null === OO || VE(yO) > VE(OO)) && (OO = yO)
            };
            for (let EO = 0; EO < Gy.length; EO++) {
              const OO = Gy[EO];
              void 0 === OO || HE(OO) || yO(QE(OO))
            }
            yO((0, Oy.o)());
            for (let EO = 0; EO < jy.length; EO++) {
              const OO = jy[EO];
              void 0 === OO || HE(OO) || yO(iy(OO))
            }
            return OO
          }();
          (null === yE || null !== OO && VE(OO) > VE(yE)) && (yE = OO)
        }
      } finally {
        TO(OO)
      }
    }

    function gE(OO, yO) {
      if ("load" === yO) return void(EE ??= yy(OO, yO));
      const EO = yy(OO, yO);
      for (let kO = 0; kO < LE; kO++)
        if (kE[kO] === EO) return;
      LE < nE && (kE[LE++] = EO)
    }

    function wE() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== EE) return EE;
      if (OO && tE(), null !== yE) return yE;
      if (void 0 === wy) return "wn:unsupported";
      const yO = (0, kO.s)();
      return null === yO ? function(OO) {
        if (0 === LE) return null;
        if (OO || null === zE) {
          let OO = 0;
          try {
            OO = (gy() / dE | 0) % LE
          } catch {}
          zE = kE[OO] ?? kE[0]
        }
        return zE
      }(OO) : `wn:${yO}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);