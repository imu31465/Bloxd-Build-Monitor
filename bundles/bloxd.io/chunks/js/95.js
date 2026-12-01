export const id = 95;
export const ids = [95];
export const modules = {
  5785: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => YM,
      h: () => KP,
      i: () => sM,
      k: () => MP,
      n: () => pM,
      q: () => hM,
      r: () => yM,
      v: () => HM,
      y: () => aM,
      A: () => UP,
      E: () => gP,
      H: () => qM,
      K: () => VM
    });
    var Be = Pe(2610);
    const fe = Function.prototype.toString,
      Ee = RegExp.prototype.exec,
      Ne = Reflect.apply,
      Qe = Function.prototype.call,
      Fe = Function.prototype.apply,
      ge = Function.prototype.bind,
      Ue = Object.defineProperty,
      Ke = Uint8Array;
    let ke, ie;
    try {
      ke = globalThis.crypto, ie = void 0 === ke || null === ke ? void 0 : ke.getRandomValues
    } catch {}
    const de = "bloxdBindApply";
    let me;
    try {
      const ee = Qe;
      Ue(ee, de, {
        __proto__: null,
        value: ge,
        configurable: !0
      });
      try {
        me = ee[de](Fe)
      } finally {
        delete ee[de]
      }
    } catch {}
    const Oe = 16,
      Re = 256,
      ue = 0,
      Ze = 1,
      Se = 2,
      re = 3;
    let Ie, De = ue,
      be = Ne,
      ve = 0;

    function ne(ee, Me) {
      return ee === `function ${Me}() { [native code] }` || ee === `function ${Me}() {\n    [native code]\n}`
    }
    const Ae = 0,
      ae = 1,
      oe = 2;
    let we = Ae;

    function Je(ee, Me, Pe) {
      if (we === oe && De === Ze && ! function() {
          const ee = Ie;
          return ve >= Re && (be(ie, ke, [ee]), ve = 0), ee[ve++] < 256 / Oe
        }()) return function(ee, Me, Pe) {
        return be(ee, Me, Pe ?? 0)
      }(...arguments);
      if (we === Ae || De === Se) return Ne(ee, Me, Pe);
      let Be;
      we = Ae;
      try {
        De === ue && (De = re, De = function() {
          const ee = Ne(fe, Ne, []);
          if (ne(ee, "apply")) return Se;
          if (null === Ne(Ee, /\(\.\.\.arguments\)/, [ee]) && null === Ne(Ee, /^function\s*\(\.\.\.[\w$]+\)/, [ee])) return Se;
          if ("function" !== typeof me || "function" !== typeof Qe || "function" !== typeof Fe || "function" !== typeof ge || "function" !== typeof Ue || "function" !== typeof ie || "function" !== typeof Ke || !ne(Ne(fe, Qe, []), "call") || !ne(Ne(fe, Fe, []), "apply") || !ne(Ne(fe, ge, []), "bind") || !ne(Ne(fe, Ue, []), "defineProperty") || !ne(Ne(fe, ie, []), "getRandomValues") || !ne(Ne(fe, Ke, []), "Uint8Array")) return Se;
          const Me = me,
            Pe = {},
            Be = function(ee) {
              return this === Pe && ee === Pe
            };
          try {
            if (!0 !== Me(Be, Pe, [Pe])) return Se;
            const ee = new Ke(Re);
            Me(ie, ke, [ee]), Ie = ee
          } catch {
            return Se
          }
          return be = Me, Ze
        }()), Be = Ne(ee, Me, Pe)
      } catch (de) {
        throw De = Se, de
      }
      return we = oe, Be
    }
    let Xe = Ne;

    function le() {
      return (Xe === Ne ? 0 : 3) + we
    }

    function Ge() {
      const ee = le();
      return Xe = Ne, ee
    }

    function Ve(ee) {
      Xe = ee >= 3 ? Je : Ne, we = ee % 3
    }
    const ye = Function.prototype.toString,
      Le = Object.getOwnPropertyDescriptor,
      Ce = Object.prototype.hasOwnProperty,
      We = RegExp.prototype.exec,
      Ye = TextEncoder.prototype.encodeInto,
      Te = String.prototype.startsWith,
      xe = Number.prototype.toString,
      He = WeakMap.prototype.get,
      qe = WeakMap.prototype.set,
      ze = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      pe = new TextEncoder,
      ce = new Uint8Array(1024),
      je = 9999999,
      se = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      he = new WeakMap;

    function te(ee) {
      if ("function" !== typeof ee) return "#a0.0";
      const Me = Xe(He, he, [ee]);
      if (void 0 !== Me) return Me;
      const Pe = Xe(ye, ee, []),
        Be = Pe.length > je ? je : Pe.length,
        fe = `#${function(ee,Me){const Pe=Xe(We,ze,[Me]);if(null===Pe)return"s";const Be=Pe[1];if("ProxyObject"===Be)return"p";if(""!==Be)return Xe(Te,Be,["bound "])?"b":"n";try{const Me=Le(ee,"name"),Pe=void 0!==Me&&Xe(Ce,Me,["value"])?Me.value:void 0;return"string"===typeof Pe&&Xe(Te,Pe,["bound "])?"b":"p"}catch{return"p"}}(ee,Pe)}${Be}.${function(ee){const{written:Me}=Xe(Ye,pe,[ee,ce]);let Pe=2166136261;for(let Be=0;Be<Me;Be++)Pe=(Pe^ce[Be])>>>0,Pe=Pe+(Pe<<1)+(Pe<<4)+(Pe<<7)+(Pe<<8)+(Pe<<24)>>>0;return Xe(xe,Pe,[36])}(Pe)}`;
      return Xe(qe, he, [ee, fe]), fe
    }

    function eM(ee) {
      const Me = Xe(We, se, [ee]);
      return null === Me ? ee : Me[1]
    }
    var MM = Pe(2628);
    const PM = Function.prototype.toString,
      BM = Object.getOwnPropertyDescriptor,
      fM = RegExp.prototype.exec,
      EM = Object.prototype.hasOwnProperty,
      NM = Set.prototype.has,
      QM = WeakMap.prototype.get,
      FM = WeakMap.prototype.set,
      gM = Reflect.get,
      UM = Object.getPrototypeOf,
      KM = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function kM(ee, Me, Pe) {
      return {
        code: ee,
        holder: Me,
        key: Pe,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Pe}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function iM() {
      return KM
    }
    const dM = KM?.Instance.prototype,
      mM = KM?.Memory.prototype;

    function OM() {
      return mM
    }
    let RM, uM;
    try {
      const ee = globalThis.crypto,
        Me = ee?.subtle;
      RM = ee ? UM(ee) : void 0, uM = Me ? UM(Me) : void 0
    } catch {}

    function ZM(ee, Me) {
      for (let Pe = ee; void 0 !== Pe && null !== Pe; Pe = UM(Pe)) {
        const ee = BM(Pe, Me);
        if (ee) return ee
      }
    }
    const SM = [kM("in", iM, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), kM("is", iM, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), kM("co", iM, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), kM("cs", iM, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), kM("mo", iM, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kM("it", iM, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kM("me", iM, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kM("ex", (function() {
      return dM
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), kM("bu", OM, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), kM("gr", OM, "grow", {
      tier: "punished"
    }), kM("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), kM("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), kM("su", (function() {
      return RM
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), kM("dg", (function() {
      return uM
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function rM(ee) {
      let Me;
      try {
        const Pe = gM(globalThis, ee);
        Me = "function" === typeof Pe ? Pe.prototype : void 0
      } catch {}
      return () => Me
    }

    function IM(ee, Me, Pe) {
      return Pe.map((Pe => kM(ee, Me, Pe)))
    }
    const DM = kM("rx", rM("HTMLCanvasElement"), "getContext"),
      bM = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      vM = {
        webgpu: [...IM("gd", rM("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...IM("gq", rM("GPUQueue"), ["submit", "writeBuffer"]), ...IM("ge", rM("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...IM("gp", rM("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), DM],
        webgl: [...IM("g2", rM("WebGL2RenderingContext"), [...bM, "drawArraysInstanced", "drawElementsInstanced"]), DM],
        webgl1: [...IM("g1", rM("WebGLRenderingContext"), bM), DM]
      };
    let nM = [];
    const AM = new WeakMap;

    function aM(ee, Me) {
      const Pe = Ge();
      try {
        Xe(FM, AM, [ee, Me])
      } finally {
        Ve(Pe)
      }
    }

    function oM(ee) {
      try {
        const Me = QP(ee),
          Pe = Xe(QM, AM, [Me]);
        return eP(Pe, ee) ? wM(ee, !0) : `${wM(ee,!1)}${te(Pe??Me)}`
      } catch {
        return `${wM(ee,!1)}${te(void 0)}`
      }
    }

    function wM(ee, Me) {
      let {
        code: Pe,
        key: Be
      } = ee;
      return `wh:${Pe}${Me?"-dbg":""}:${Be}`
    }

    function JM(ee) {
      return Object.values(vM).flatMap((Me => Me.map((Me => wM(Me, ee)))))
    }
    const XM = new Set(JM(!0)),
      lM = new Set([...JM(!1), ...XM]),
      GM = wM(DM, !1);

    function VM(ee) {
      nM = vM[ee]
    }

    function yM(ee) {
      const Me = Ge();
      try {
        return LM(ee) || LM(eM(ee))
      } finally {
        Ve(Me)
      }
    }

    function LM(ee) {
      return Xe(NM, lM, [ee])
    }

    function CM(ee) {
      return new Set(SM.filter((Me => Me.tier === ee)).map((ee => `wh:${ee.code}`)))
    }
    const WM = CM("punished"),
      YM = !1,
      TM = new Set(MM.c),
      xM = CM("weighted");

    function HM(ee) {
      const Me = Ge();
      try {
        return zM(eM(ee))
      } finally {
        Ve(Me)
      }
    }

    function qM(ee) {
      const Me = Ge();
      try {
        return eM(ee)
      } finally {
        Ve(Me)
      }
    }

    function zM(ee) {
      return Xe(NM, xM, [ee])
    }

    function pM(ee) {
      const Me = Ge();
      try {
        return cM(ee)
      } finally {
        Ve(Me)
      }
    }

    function cM(ee) {
      return Xe(NM, TM, [ee])
    }

    function jM(ee) {
      return "wb" === ee || Xe(NM, WM, [ee])
    }

    function sM(ee) {
      const Me = Ge();
      try {
        return jM(ee) || cM(ee)
      } finally {
        Ve(Me)
      }
    }

    function hM(ee) {
      const Me = Ge();
      try {
        return "wb" === ee || YM && jM(ee)
      } finally {
        Ve(Me)
      }
    }

    function tM(ee, Me) {
      let {
        isGetter: Pe
      } = Me;
      const Be = BM(ee, Pe ? "get" : "value");
      return void 0 === Be ? void 0 : Be.value
    }

    function eP(ee, Me) {
      let {
        isConstructor: Pe,
        native: Be
      } = Me;
      return "function" === typeof ee && (!(!Pe && Xe(EM, ee, ["prototype"])) && null !== Xe(fM, Be, [Xe(PM, ee, [])]))
    }

    function MP(ee, Me) {
      return eP(ee, kM("", (() => {}), Me, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let PP = null,
      BP = !1;

    function fP() {
      try {
        return globalThis.WebAssembly === KM
      } catch {
        return !1
      }
    }

    function EP(ee) {
      try {
        return function(ee) {
          const {
            holder: Me,
            key: Pe,
            onNamespace: Be,
            inSecureContext: fe
          } = ee, Ee = Me(), Ne = ZM(Ee, Pe);
          if (!Ne) return !(fe && !0 === globalThis.isSecureContext);
          const Qe = tM(Ne, ee);
          if (!eP(Qe, ee)) return !1;
          if (Be) {
            const Me = globalThis.WebAssembly;
            if (Me !== Ee && null !== Me && ("object" === typeof Me || "function" === typeof Me)) {
              const Be = gM(Me, Pe);
              return Be === Qe || void 0 === Be || eP(Be, ee)
            }
          }
          return !0
        }(ee)
      } catch {
        return !1
      }
    }

    function NP(ee) {
      const Me = `wh:${ee.code}`;
      if ("punished" === ee.tier) return Me;
      try {
        return `${Me}${te(QP(ee))}`
      } catch {
        return `${Me}${te(void 0)}`
      }
    }

    function QP(ee) {
      const Me = ZM(ee.holder(), ee.key),
        Pe = void 0 === Me ? void 0 : tM(Me, ee);
      return ee.onNamespace && !fP() && eP(Pe, ee) ? gM(globalThis.WebAssembly, ee.key) : Pe
    }

    function FP(ee) {
      if (jM(ee)) return 5;
      const Me = eM(ee);
      return zM(Me) ? 4 : cM(ee) ? 3 : LM(Me) ? function(ee) {
        return Xe(NM, XM, [ee])
      }(Me) ? -1 : Me === GM ? 0 : 1 : 2
    }

    function gP() {
      const ee = function() {
        const ee = le();
        return De === ue || De === Ze ? (Xe = Je, we = ae) : Xe = Ne, ee
      }();
      try {
        if (null === PP || !jM(PP)) {
          const ee = function() {
            if (void 0 === KM) return null;
            let ee = fP() ? null : "wh:wa";
            const Me = Me => {
              null !== Me && (null === ee || FP(Me) > FP(ee)) && (ee = Me)
            };
            for (let Pe = 0; Pe < SM.length; Pe++) {
              const ee = SM[Pe];
              void 0 === ee || EP(ee) || Me(NP(ee))
            }
            Me((0, MM.p)());
            for (let Pe = 0; Pe < nM.length; Pe++) {
              const ee = nM[Pe];
              void 0 === ee || EP(ee) || Me(oM(ee))
            }
            return ee
          }();
          (null === PP || null !== ee && FP(ee) > FP(PP)) && (PP = ee)
        }
      } finally {
        Ve(ee)
      }
    }

    function UP() {
      BP = !0
    }

    function KP() {
      if (BP) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && gP(), null !== PP) return PP;
      if (void 0 === KM) return "wn:unsupported";
      const ee = (0, Be.o)();
      return null === ee ? null : `wn:${ee}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);