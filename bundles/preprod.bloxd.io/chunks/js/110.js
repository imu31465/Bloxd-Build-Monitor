export const id = 110;
export const ids = [110];
export const modules = {
  7653: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => hN,
      i: () => eN,
      j: () => cP,
      l: () => pP,
      n: () => mN,
      p: () => LN,
      s: () => oP
    });
    var Me = Ne(3393);
    const qe = Function.prototype.toString,
      ye = RegExp.prototype.exec,
      Ye = Reflect.apply,
      te = Function.prototype.call,
      le = Function.prototype.apply,
      se = Function.prototype.bind,
      Qe = Object.defineProperty,
      xe = Uint8Array;
    let Re, Le;
    try {
      Re = globalThis.crypto, Le = void 0 === Re || null === Re ? void 0 : Re.getRandomValues
    } catch {}
    const me = "bloxdBindApply";
    let he;
    try {
      const ee = te;
      Qe(ee, me, {
        __proto__: null,
        value: se,
        configurable: !0
      });
      try {
        he = ee[me](le)
      } finally {
        delete ee[me]
      }
    } catch {}
    const ue = 16,
      He = 256,
      Xe = 0,
      de = 1,
      Ve = 2,
      Fe = 3;
    let Se, Ze = Xe,
      je = Ye,
      Ke = 0;

    function ze(ee, Pe) {
      return ee === `function ${Pe}() { [native code] }` || ee === `function ${Pe}() {\n    [native code]\n}`
    }
    const We = 0,
      ke = 1,
      De = 2;
    let Je = We;

    function ve(ee, Pe, Ne) {
      if (Je === De && Ze === de && ! function() {
          const ee = Se;
          return Ke >= He && (je(Le, Re, [ee]), Ke = 0), ee[Ke++] < 256 / ue
        }()) return function(ee, Pe, Ne) {
        return je(ee, Pe, Ne ?? 0)
      }(...arguments);
      if (Je === We || Ze === Ve) return Ye(ee, Pe, Ne);
      let Me;
      Je = We;
      try {
        Ze === Xe && (Ze = Fe, Ze = function() {
          const ee = Ye(qe, Ye, []);
          if (ze(ee, "apply")) return Ve;
          if (null === Ye(ye, /\(\.\.\.arguments\)/, [ee]) && null === Ye(ye, /^function\s*\(\.\.\.[\w$]+\)/, [ee])) return Ve;
          if ("function" !== typeof he || "function" !== typeof te || "function" !== typeof le || "function" !== typeof se || "function" !== typeof Qe || "function" !== typeof Le || "function" !== typeof xe || !ze(Ye(qe, te, []), "call") || !ze(Ye(qe, le, []), "apply") || !ze(Ye(qe, se, []), "bind") || !ze(Ye(qe, Qe, []), "defineProperty") || !ze(Ye(qe, Le, []), "getRandomValues") || !ze(Ye(qe, xe, []), "Uint8Array")) return Ve;
          const Pe = he,
            Ne = {},
            Me = function(ee) {
              return this === Ne && ee === Ne
            };
          try {
            if (!0 !== Pe(Me, Ne, [Ne])) return Ve;
            const ee = new xe(He);
            Pe(Le, Re, [ee]), Se = ee
          } catch {
            return Ve
          }
          return je = Pe, de
        }()), Me = Ye(ee, Pe, Ne)
      } catch (me) {
        throw Ze = Ve, me
      }
      return Je = De, Me
    }
    let pe = Ye;

    function Ae() {
      return (pe === Ye ? 0 : 3) + Je
    }

    function ne() {
      const ee = Ae();
      return pe = Ye, ee
    }

    function Ue(ee) {
      pe = ee >= 3 ? ve : Ye, Je = ee % 3
    }
    const we = Function.prototype.toString,
      Ee = Object.getOwnPropertyDescriptor,
      Te = Object.prototype.hasOwnProperty,
      oe = RegExp.prototype.exec,
      ge = TextEncoder.prototype.encodeInto,
      Ge = String.prototype.startsWith,
      re = Number.prototype.toString,
      Be = WeakMap.prototype.get,
      Ce = WeakMap.prototype.set,
      fe = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Ie = new TextEncoder,
      ie = new Uint8Array(1024),
      Oe = 9999999,
      ce = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      ae = new WeakMap;

    function be(ee) {
      if ("function" !== typeof ee) return "#a0.0";
      const Pe = pe(Be, ae, [ee]);
      if (void 0 !== Pe) return Pe;
      const Ne = pe(we, ee, []),
        Me = Ne.length > Oe ? Oe : Ne.length,
        qe = `#${function(ee,Pe){const Ne=pe(oe,fe,[Pe]);if(null===Ne)return"s";const Me=Ne[1];if("ProxyObject"===Me)return"p";if(""!==Me)return pe(Ge,Me,["bound "])?"b":"n";try{const Pe=Ee(ee,"name"),Ne=void 0!==Pe&&pe(Te,Pe,["value"])?Pe.value:void 0;return"string"===typeof Ne&&pe(Ge,Ne,["bound "])?"b":"p"}catch{return"p"}}(ee,Ne)}${Me}.${function(ee){const{written:Pe}=pe(ge,Ie,[ee,ie]);let Ne=2166136261;for(let Me=0;Me<Pe;Me++)Ne=(Ne^ie[Me])>>>0,Ne=Ne+(Ne<<1)+(Ne<<4)+(Ne<<7)+(Ne<<8)+(Ne<<24)>>>0;return pe(re,Ne,[36])}(Ne)}`;
      return pe(Ce, ae, [ee, qe]), qe
    }
    var eP = Ne(3412);

    function PP(ee, Pe) {
      return "load" === Pe ? `wb:${ee}` : `wb:${ee}:${Pe}`
    }

    function NP(ee) {
      if (ee.length < 2 || "w" !== ee[0] || "b" !== ee[1]) return null;
      if (2 === ee.length) return "load";
      if (3 === ee.length || ":" !== ee[2]) return null;
      let Pe = 3;
      for (; Pe < ee.length && ":" !== ee[Pe];) Pe++;
      return Pe === ee.length ? "load" : MP(ee, Pe + 1, "ahead") ? "ahead" : MP(ee, Pe + 1, "reload") ? "reload" : "optional"
    }

    function MP(ee, Pe, Ne) {
      if (ee.length - Pe !== Ne.length) return !1;
      for (let Me = 0; Me < Ne.length; Me++)
        if (ee[Pe + Me] !== Ne[Me]) return !1;
      return !0
    }

    function qP(ee) {
      return "load" === NP(ee)
    }
    const yP = Function.prototype.toString,
      YP = Object.getOwnPropertyDescriptor,
      tP = RegExp.prototype.exec,
      lP = Object.prototype.hasOwnProperty,
      sP = Set.prototype.has,
      QP = WeakMap.prototype.get,
      xP = WeakMap.prototype.set,
      RP = Reflect.get,
      LP = Object.getPrototypeOf,
      mP = Date.now,
      hP = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function uP(ee, Pe, Ne) {
      return {
        code: ee,
        holder: Pe,
        key: Ne,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Ne}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function HP() {
      return hP
    }
    const XP = hP?.Instance.prototype,
      dP = hP?.Memory.prototype;

    function VP() {
      return dP
    }
    let FP, SP;
    try {
      const ee = globalThis.crypto,
        Pe = ee?.subtle;
      FP = ee ? LP(ee) : void 0, SP = Pe ? LP(Pe) : void 0
    } catch {}

    function ZP(ee, Pe) {
      for (let Ne = ee; void 0 !== Ne && null !== Ne; Ne = LP(Ne)) {
        const ee = YP(Ne, Pe);
        if (ee) return ee
      }
    }
    const jP = [uP("in", HP, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), uP("is", HP, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), uP("co", HP, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), uP("cs", HP, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), uP("mo", HP, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), uP("it", HP, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), uP("me", HP, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), uP("ex", (function() {
      return XP
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), uP("bu", VP, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), uP("gr", VP, "grow", {
      tier: "punished"
    }), uP("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), uP("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), uP("su", (function() {
      return FP
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), uP("dg", (function() {
      return SP
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function KP(ee) {
      let Pe;
      try {
        const Ne = RP(globalThis, ee);
        Pe = "function" === typeof Ne ? Ne.prototype : void 0
      } catch {}
      return () => Pe
    }

    function zP(ee, Pe, Ne) {
      return Ne.map((Ne => uP(ee, Pe, Ne)))
    }
    const WP = uP("rx", KP("HTMLCanvasElement"), "getContext"),
      kP = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      DP = {
        webgpu: [...zP("gd", KP("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...zP("gq", KP("GPUQueue"), ["submit", "writeBuffer"]), ...zP("ge", KP("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...zP("gp", KP("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), WP],
        webgl: [...zP("g2", KP("WebGL2RenderingContext"), [...kP, "drawArraysInstanced", "drawElementsInstanced"]), WP],
        webgl1: [...zP("g1", KP("WebGLRenderingContext"), kP), WP]
      };
    let JP = [];
    const vP = new WeakMap;

    function pP(ee, Pe) {
      const Ne = ne();
      try {
        pe(xP, vP, [ee, Pe])
      } finally {
        Ue(Ne)
      }
    }

    function AP(ee) {
      try {
        const Pe = xN(ee),
          Ne = pe(QP, vP, [Pe]);
        return bP(Ne, ee) ? nP(ee, !0) : `${nP(ee,!1)}${be(Ne??Pe)}`
      } catch {
        return `${nP(ee,!1)}${be(void 0)}`
      }
    }

    function nP(ee, Pe) {
      let {
        code: Ne,
        key: Me
      } = ee;
      return `wh:${Ne}${Pe?"-dbg":""}:${Me}`
    }

    function UP(ee) {
      return Object.values(DP).flatMap((Pe => Pe.map((Pe => nP(Pe, ee)))))
    }
    const wP = new Set(UP(!0)),
      EP = new Set([...UP(!1), ...wP]),
      TP = nP(WP, !1);

    function oP(ee) {
      JP = DP[ee]
    }

    function gP(ee) {
      return pe(sP, EP, [ee])
    }

    function GP(ee) {
      return new Set(jP.filter((Pe => Pe.tier === ee)).map((ee => `wh:${ee.code}`)))
    }
    const rP = GP("punished"),
      BP = !1,
      CP = new Set(eP.c),
      fP = GP("weighted");

    function IP(ee) {
      return pe(sP, fP, [ee])
    }

    function iP(ee) {
      return pe(sP, CP, [ee])
    }

    function OP(ee) {
      return qP(ee) || pe(sP, rP, [ee])
    }

    function cP(ee) {
      const Pe = ne();
      try {
        return qP(ee) || BP && OP(ee)
      } finally {
        Ue(Pe)
      }
    }

    function aP(ee, Pe) {
      let {
        isGetter: Ne
      } = Pe;
      const Me = YP(ee, Ne ? "get" : "value");
      return void 0 === Me ? void 0 : Me.value
    }

    function bP(ee, Pe) {
      let {
        isConstructor: Ne,
        native: Me
      } = Pe;
      return "function" === typeof ee && (!(!Ne && pe(lP, ee, ["prototype"])) && null !== pe(tP, Me, [pe(yP, ee, [])]))
    }

    function eN(ee, Pe) {
      return bP(ee, uP("", (() => {}), Pe, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let PN = null,
      NN = null;
    const MN = {
      __proto__: null
    };
    let qN = 0,
      yN = null;
    const YN = 24,
      tN = 2e4;

    function lN() {
      try {
        return globalThis.WebAssembly === hP
      } catch {
        return !1
      }
    }

    function sN(ee) {
      try {
        return function(ee) {
          const {
            holder: Pe,
            key: Ne,
            onNamespace: Me,
            inSecureContext: qe
          } = ee, ye = Pe(), Ye = ZP(ye, Ne);
          if (!Ye) return !(qe && !0 === globalThis.isSecureContext);
          const te = aP(Ye, ee);
          if (!bP(te, ee)) return !1;
          if (Me) {
            const Pe = globalThis.WebAssembly;
            if (Pe !== ye && null !== Pe && ("object" === typeof Pe || "function" === typeof Pe)) {
              const Me = RP(Pe, Ne);
              return Me === te || void 0 === Me || bP(Me, ee)
            }
          }
          return !0
        }(ee)
      } catch {
        return !1
      }
    }

    function QN(ee) {
      const Pe = `wh:${ee.code}`;
      if ("punished" === ee.tier) return Pe;
      try {
        return `${Pe}${be(xN(ee))}`
      } catch {
        return `${Pe}${be(void 0)}`
      }
    }

    function xN(ee) {
      const Pe = ZP(ee.holder(), ee.key),
        Ne = void 0 === Pe ? void 0 : aP(Pe, ee);
      return ee.onNamespace && !lN() && bP(Ne, ee) ? RP(globalThis.WebAssembly, ee.key) : Ne
    }

    function RN(ee) {
      if (OP(ee)) return 5;
      const Pe = function(ee) {
        const Pe = pe(oe, ce, [ee]);
        return null === Pe ? ee : Pe[1]
      }(ee);
      return IP(Pe) ? 4 : iP(ee) ? 3 : gP(Pe) ? function(ee) {
        return pe(sP, wP, [ee])
      }(Pe) ? -1 : Pe === TP ? 0 : 1 : 2
    }

    function LN() {
      const ee = function() {
        const ee = Ae();
        return Ze === Xe || Ze === de ? (pe = ve, Je = ke) : pe = Ye, ee
      }();
      try {
        if (null === PN || !OP(PN)) {
          const ee = function() {
            if (void 0 === hP) return null;
            let ee = lN() ? null : "wh:wa";
            const Pe = Pe => {
              null !== Pe && (null === ee || RN(Pe) > RN(ee)) && (ee = Pe)
            };
            for (let Ne = 0; Ne < jP.length; Ne++) {
              const ee = jP[Ne];
              void 0 === ee || sN(ee) || Pe(QN(ee))
            }
            Pe((0, eP.o)());
            for (let Ne = 0; Ne < JP.length; Ne++) {
              const ee = JP[Ne];
              void 0 === ee || sN(ee) || Pe(AP(ee))
            }
            return ee
          }();
          (null === PN || null !== ee && RN(ee) > RN(PN)) && (PN = ee)
        }
      } finally {
        Ue(ee)
      }
    }

    function mN(ee, Pe) {
      if ("load" === Pe) return void(NN ??= PP(ee, Pe));
      const Ne = PP(ee, Pe);
      for (let Me = 0; Me < qN; Me++)
        if (MN[Me] === Ne) return;
      qN < YN && (MN[qN++] = Ne)
    }

    function hN() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== NN) return NN;
      if (ee && LN(), null !== PN) return PN;
      if (void 0 === hP) return "wn:unsupported";
      const Pe = (0, Me.p)();
      return null === Pe ? function(ee) {
        if (0 === qN) return null;
        if (ee || null === yN) {
          let ee = 0;
          try {
            ee = (mP() / tN | 0) % qN
          } catch {}
          yN = MN[ee] ?? MN[0]
        }
        return yN
      }(ee) : `wn:${Pe}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);