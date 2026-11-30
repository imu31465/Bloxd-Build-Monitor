export const id = 92;
export const ids = [92];
export const modules = {
  5801: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => OD,
      e: () => cl,
      g: () => YD,
      h: () => Dl,
      k: () => GD,
      o: () => ND,
      s: () => qD,
      t: () => WD,
      w: () => sD,
      z: () => bl,
      D: () => vl,
      H: () => mD,
      L: () => eD
    });
    var oC = lC(2567);
    const aC = Function.prototype.toString,
      PC = RegExp.prototype.exec,
      AC = Reflect.apply,
      KC = Function.prototype.call,
      LC = Function.prototype.apply,
      vC = Function.prototype.bind,
      bC = Object.defineProperty,
      cC = Uint8Array;
    let hC, kC;
    try {
      hC = globalThis.crypto, kC = void 0 === hC || null === hC ? void 0 : hC.getRandomValues
    } catch {}
    const QC = "bloxdBindApply";
    let rC;
    try {
      const CC = KC;
      bC(CC, QC, {
        __proto__: null,
        value: vC,
        configurable: !0
      });
      try {
        rC = CC[QC](LC)
      } finally {
        delete CC[QC]
      }
    } catch {}
    const yC = 16,
      iC = 256,
      XC = 0,
      RC = 1,
      EC = 2,
      xC = 3;
    let nC, wC = XC,
      uC = AC,
      jC = 0;

    function SC(CC, DC) {
      return CC === `function ${DC}() { [native code] }` || CC === `function ${DC}() {\n    [native code]\n}`
    }
    const BC = 0,
      sC = 1,
      ZC = 2;
    let UC = BC;

    function TC(CC, DC, lC) {
      if (UC === ZC && wC === RC && ! function() {
          const CC = nC;
          return jC >= iC && (uC(kC, hC, [CC]), jC = 0), CC[jC++] < 256 / yC
        }()) return function(CC, DC, lC) {
        return uC(CC, DC, lC ?? 0)
      }(...arguments);
      if (UC === BC || wC === EC) return AC(CC, DC, lC);
      let oC;
      UC = BC;
      try {
        wC === XC && (wC = xC, wC = function() {
          const CC = AC(aC, AC, []);
          if (SC(CC, "apply")) return EC;
          if (null === AC(PC, /\(\.\.\.arguments\)/, [CC]) && null === AC(PC, /^function\s*\(\.\.\.[\w$]+\)/, [CC])) return EC;
          if ("function" !== typeof rC || "function" !== typeof KC || "function" !== typeof LC || "function" !== typeof vC || "function" !== typeof bC || "function" !== typeof kC || "function" !== typeof cC || !SC(AC(aC, KC, []), "call") || !SC(AC(aC, LC, []), "apply") || !SC(AC(aC, vC, []), "bind") || !SC(AC(aC, bC, []), "defineProperty") || !SC(AC(aC, kC, []), "getRandomValues") || !SC(AC(aC, cC, []), "Uint8Array")) return EC;
          const DC = rC,
            lC = {},
            oC = function(CC) {
              return this === lC && CC === lC
            };
          try {
            if (!0 !== DC(oC, lC, [lC])) return EC;
            const CC = new cC(iC);
            DC(kC, hC, [CC]), nC = CC
          } catch {
            return EC
          }
          return uC = DC, RC
        }()), oC = AC(CC, DC, lC)
      } catch (QC) {
        throw wC = EC, QC
      }
      return UC = ZC, oC
    }
    let dC = AC;

    function MC() {
      return (dC === AC ? 0 : 3) + UC
    }

    function IC() {
      const CC = MC();
      return dC = AC, CC
    }

    function eC(CC) {
      dC = CC >= 3 ? TC : AC, UC = CC % 3
    }
    const qC = Function.prototype.toString,
      tC = Object.getOwnPropertyDescriptor,
      FC = Object.prototype.hasOwnProperty,
      JC = RegExp.prototype.exec,
      OC = TextEncoder.prototype.encodeInto,
      VC = String.prototype.startsWith,
      HC = Number.prototype.toString,
      WC = WeakMap.prototype.get,
      mC = WeakMap.prototype.set,
      fC = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      GC = new TextEncoder,
      gC = new Uint8Array(1024),
      zC = 9999999,
      YC = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      NC = new WeakMap;

    function pC(CC) {
      if ("function" !== typeof CC) return "#a0.0";
      const DC = dC(WC, NC, [CC]);
      if (void 0 !== DC) return DC;
      const lC = dC(qC, CC, []),
        oC = lC.length > zC ? zC : lC.length,
        aC = `#${function(CC,DC){const lC=dC(JC,fC,[DC]);if(null===lC)return"s";const oC=lC[1];if("ProxyObject"===oC)return"p";if(""!==oC)return dC(VC,oC,["bound "])?"b":"n";try{const DC=tC(CC,"name"),lC=void 0!==DC&&dC(FC,DC,["value"])?DC.value:void 0;return"string"===typeof lC&&dC(VC,lC,["bound "])?"b":"p"}catch{return"p"}}(CC,lC)}${oC}.${function(CC){const{written:DC}=dC(OC,GC,[CC,gC]);let lC=2166136261;for(let oC=0;oC<DC;oC++)lC=(lC^gC[oC])>>>0,lC=lC+(lC<<1)+(lC<<4)+(lC<<7)+(lC<<8)+(lC<<24)>>>0;return dC(HC,lC,[36])}(lC)}`;
      return dC(mC, NC, [CC, aC]), aC
    }

    function CD(CC) {
      const DC = dC(JC, YC, [CC]);
      return null === DC ? CC : DC[1]
    }
    var DD = lC(2586);
    const lD = Function.prototype.toString,
      oD = Object.getOwnPropertyDescriptor,
      aD = RegExp.prototype.exec,
      PD = Object.prototype.hasOwnProperty,
      AD = Set.prototype.has,
      KD = WeakMap.prototype.get,
      LD = WeakMap.prototype.set,
      vD = Reflect.get,
      bD = Object.getPrototypeOf,
      cD = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function hD(CC, DC, lC) {
      return {
        code: CC,
        holder: DC,
        key: lC,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${lC}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function kD() {
      return cD
    }
    const QD = cD?.Instance.prototype,
      rD = cD?.Memory.prototype;

    function yD() {
      return rD
    }
    let iD, XD;
    try {
      const CC = globalThis.crypto,
        DC = CC?.subtle;
      iD = CC ? bD(CC) : void 0, XD = DC ? bD(DC) : void 0
    } catch {}

    function RD(CC, DC) {
      for (let lC = CC; void 0 !== lC && null !== lC; lC = bD(lC)) {
        const CC = oD(lC, DC);
        if (CC) return CC
      }
    }
    const ED = [hD("in", kD, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), hD("is", kD, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), hD("co", kD, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), hD("cs", kD, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), hD("mo", kD, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), hD("it", kD, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), hD("me", kD, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), hD("ex", (function() {
      return QD
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), hD("bu", yD, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), hD("gr", yD, "grow", {
      tier: "punished"
    }), hD("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), hD("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), hD("su", (function() {
      return iD
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), hD("dg", (function() {
      return XD
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function xD(CC) {
      let DC;
      try {
        const lC = vD(globalThis, CC);
        DC = "function" === typeof lC ? lC.prototype : void 0
      } catch {}
      return () => DC
    }

    function nD(CC, DC, lC) {
      return lC.map((lC => hD(CC, DC, lC)))
    }
    const wD = hD("rx", xD("HTMLCanvasElement"), "getContext"),
      uD = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      jD = {
        webgpu: [...nD("gd", xD("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...nD("gq", xD("GPUQueue"), ["submit", "writeBuffer"]), ...nD("ge", xD("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...nD("gp", xD("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), wD],
        webgl: [...nD("g2", xD("WebGL2RenderingContext"), [...uD, "drawArraysInstanced", "drawElementsInstanced"]), wD],
        webgl1: [...nD("g1", xD("WebGLRenderingContext"), uD), wD]
      };
    let SD = [];
    const BD = new WeakMap;

    function sD(CC, DC) {
      const lC = IC();
      try {
        dC(LD, BD, [CC, DC])
      } finally {
        eC(lC)
      }
    }

    function ZD(CC) {
      try {
        const DC = Kl(CC),
          lC = dC(KD, BD, [DC]);
        return Cl(lC, CC) ? UD(CC, !0) : `${UD(CC,!1)}${pC(lC??DC)}`
      } catch {
        return `${UD(CC,!1)}${pC(void 0)}`
      }
    }

    function UD(CC, DC) {
      let {
        code: lC,
        key: oC
      } = CC;
      return `wh:${lC}${DC?"-dbg":""}:${oC}`
    }

    function TD(CC) {
      return Object.values(jD).flatMap((DC => DC.map((DC => UD(DC, CC)))))
    }
    const dD = new Set(TD(!0)),
      MD = new Set([...TD(!1), ...dD]),
      ID = UD(wD, !1);

    function eD(CC) {
      SD = jD[CC]
    }

    function qD(CC) {
      const DC = IC();
      try {
        return tD(CC) || tD(CD(CC))
      } finally {
        eC(DC)
      }
    }

    function tD(CC) {
      return dC(AD, MD, [CC])
    }

    function FD(CC) {
      return new Set(ED.filter((DC => DC.tier === CC)).map((CC => `wh:${CC.code}`)))
    }
    const JD = FD("punished"),
      OD = !1,
      VD = new Set(DD.c),
      HD = FD("weighted");

    function WD(CC) {
      const DC = IC();
      try {
        return fD(CD(CC))
      } finally {
        eC(DC)
      }
    }

    function mD(CC) {
      const DC = IC();
      try {
        return CD(CC)
      } finally {
        eC(DC)
      }
    }

    function fD(CC) {
      return dC(AD, HD, [CC])
    }

    function GD(CC) {
      const DC = IC();
      try {
        return gD(CC)
      } finally {
        eC(DC)
      }
    }

    function gD(CC) {
      return dC(AD, VD, [CC])
    }

    function zD(CC) {
      return "wb" === CC || dC(AD, JD, [CC])
    }

    function YD(CC) {
      const DC = IC();
      try {
        return zD(CC) || gD(CC)
      } finally {
        eC(DC)
      }
    }

    function ND(CC) {
      const DC = IC();
      try {
        return "wb" === CC || OD && zD(CC)
      } finally {
        eC(DC)
      }
    }

    function pD(CC, DC) {
      let {
        isGetter: lC
      } = DC;
      const oC = oD(CC, lC ? "get" : "value");
      return void 0 === oC ? void 0 : oC.value
    }

    function Cl(CC, DC) {
      let {
        isConstructor: lC,
        native: oC
      } = DC;
      return "function" === typeof CC && (!(!lC && dC(PD, CC, ["prototype"])) && null !== dC(aD, oC, [dC(lD, CC, [])]))
    }

    function Dl(CC, DC) {
      return Cl(CC, hD("", (() => {}), DC, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let ll = null,
      ol = !1;

    function al() {
      try {
        return globalThis.WebAssembly === cD
      } catch {
        return !1
      }
    }

    function Pl(CC) {
      try {
        return function(CC) {
          const {
            holder: DC,
            key: lC,
            onNamespace: oC,
            inSecureContext: aC
          } = CC, PC = DC(), AC = RD(PC, lC);
          if (!AC) return !(aC && !0 === globalThis.isSecureContext);
          const KC = pD(AC, CC);
          if (!Cl(KC, CC)) return !1;
          if (oC) {
            const DC = globalThis.WebAssembly;
            if (DC !== PC && null !== DC && ("object" === typeof DC || "function" === typeof DC)) {
              const oC = vD(DC, lC);
              return oC === KC || void 0 === oC || Cl(oC, CC)
            }
          }
          return !0
        }(CC)
      } catch {
        return !1
      }
    }

    function Al(CC) {
      const DC = `wh:${CC.code}`;
      if ("punished" === CC.tier) return DC;
      try {
        return `${DC}${pC(Kl(CC))}`
      } catch {
        return `${DC}${pC(void 0)}`
      }
    }

    function Kl(CC) {
      const DC = RD(CC.holder(), CC.key),
        lC = void 0 === DC ? void 0 : pD(DC, CC);
      return CC.onNamespace && !al() && Cl(lC, CC) ? vD(globalThis.WebAssembly, CC.key) : lC
    }

    function Ll(CC) {
      if (zD(CC)) return 5;
      const DC = CD(CC);
      return fD(DC) ? 4 : gD(CC) ? 3 : tD(DC) ? function(CC) {
        return dC(AD, dD, [CC])
      }(DC) ? -1 : DC === ID ? 0 : 1 : 2
    }

    function vl() {
      const CC = function() {
        const CC = MC();
        return wC === XC || wC === RC ? (dC = TC, UC = sC) : dC = AC, CC
      }();
      try {
        if (null === ll || !zD(ll)) {
          const CC = function() {
            if (void 0 === cD) return null;
            let CC = al() ? null : "wh:wa";
            const DC = DC => {
              null !== DC && (null === CC || Ll(DC) > Ll(CC)) && (CC = DC)
            };
            for (let lC = 0; lC < ED.length; lC++) {
              const CC = ED[lC];
              void 0 === CC || Pl(CC) || DC(Al(CC))
            }
            DC((0, DD.n)());
            for (let lC = 0; lC < SD.length; lC++) {
              const CC = SD[lC];
              void 0 === CC || Pl(CC) || DC(ZD(CC))
            }
            return CC
          }();
          (null === ll || null !== CC && Ll(CC) > Ll(ll)) && (ll = CC)
        }
      } finally {
        eC(CC)
      }
    }

    function bl() {
      ol = !0
    }

    function cl() {
      if (ol) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && vl(), null !== ll) return ll;
      if (void 0 === cD) return "wn:unsupported";
      const CC = (0, oC.r)();
      return null === CC ? null : `wn:${CC}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);