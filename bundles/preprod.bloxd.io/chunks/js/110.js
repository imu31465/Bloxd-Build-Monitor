export const id = 110;
export const ids = [110];
export const modules = {
  7561: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PM,
      f: () => OM,
      j: () => bD,
      k: () => WD,
      l: () => EM,
      m: () => zM,
      q: () => rD
    });
    var TO = MO(3330);
    const SO = Function.prototype.toString,
      HO = RegExp.prototype.exec,
      IO = Reflect.apply,
      uO = Function.prototype.call,
      kO = Function.prototype.apply,
      aO = Function.prototype.bind,
      QO = Object.defineProperty,
      LO = Uint8Array;
    let gO, zO;
    try {
      gO = globalThis.crypto, zO = void 0 === gO || null === gO ? void 0 : gO.getRandomValues
    } catch {}
    const EO = "bloxdBindApply";
    let PO;
    try {
      const OO = uO;
      QO(OO, EO, {
        __proto__: null,
        value: aO,
        configurable: !0
      });
      try {
        PO = OO[EO](kO)
      } finally {
        delete OO[EO]
      }
    } catch {}
    const xO = 16,
      XO = 256,
      pO = 0,
      wO = 1,
      CO = 2,
      ZO = 3;
    let KO, UO = pO,
      sO = IO,
      AO = 0;

    function RO(OO, DO) {
      return OO === `function ${DO}() { [native code] }` || OO === `function ${DO}() {\n    [native code]\n}`
    }
    const jO = 0,
      eO = 1,
      yO = 2;
    let iO = jO;

    function YO(OO, DO, MO) {
      if (iO === yO && UO === wO && ! function() {
          const OO = KO;
          return AO >= XO && (sO(zO, gO, [OO]), AO = 0), OO[AO++] < 256 / xO
        }()) return function(OO, DO, MO) {
        return sO(OO, DO, MO ?? 0)
      }(...arguments);
      if (iO === jO || UO === CO) return IO(OO, DO, MO);
      let TO;
      iO = jO;
      try {
        UO === pO && (UO = ZO, UO = function() {
          const OO = IO(SO, IO, []);
          if (RO(OO, "apply")) return CO;
          if (null === IO(HO, /\(\.\.\.arguments\)/, [OO]) && null === IO(HO, /^function\s*\(\.\.\.[\w$]+\)/, [OO])) return CO;
          if ("function" !== typeof PO || "function" !== typeof uO || "function" !== typeof kO || "function" !== typeof aO || "function" !== typeof QO || "function" !== typeof zO || "function" !== typeof LO || !RO(IO(SO, uO, []), "call") || !RO(IO(SO, kO, []), "apply") || !RO(IO(SO, aO, []), "bind") || !RO(IO(SO, QO, []), "defineProperty") || !RO(IO(SO, zO, []), "getRandomValues") || !RO(IO(SO, LO, []), "Uint8Array")) return CO;
          const DO = PO,
            MO = {},
            TO = function(OO) {
              return this === MO && OO === MO
            };
          try {
            if (!0 !== DO(TO, MO, [MO])) return CO;
            const OO = new LO(XO);
            DO(zO, gO, [OO]), KO = OO
          } catch {
            return CO
          }
          return sO = DO, wO
        }()), TO = IO(OO, DO, MO)
      } catch (EO) {
        throw UO = CO, EO
      }
      return iO = yO, TO
    }
    let WO = IO;

    function fO() {
      return (WO === IO ? 0 : 3) + iO
    }

    function NO() {
      const OO = fO();
      return WO = IO, OO
    }

    function lO(OO) {
      WO = OO >= 3 ? YO : IO, iO = OO % 3
    }
    const dO = Function.prototype.toString,
      qO = Object.getOwnPropertyDescriptor,
      hO = Object.prototype.hasOwnProperty,
      rO = RegExp.prototype.exec,
      cO = TextEncoder.prototype.encodeInto,
      JO = String.prototype.startsWith,
      BO = Number.prototype.toString,
      mO = WeakMap.prototype.get,
      FO = WeakMap.prototype.set,
      tO = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      oO = new TextEncoder,
      vO = new Uint8Array(1024),
      VO = 9999999,
      bO = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      GO = new WeakMap;

    function nO(OO) {
      if ("function" !== typeof OO) return "#a0.0";
      const DO = WO(mO, GO, [OO]);
      if (void 0 !== DO) return DO;
      const MO = WO(dO, OO, []),
        TO = MO.length > VO ? VO : MO.length,
        SO = `#${function(OO,DO){const MO=WO(rO,tO,[DO]);if(null===MO)return"s";const TO=MO[1];if("ProxyObject"===TO)return"p";if(""!==TO)return WO(JO,TO,["bound "])?"b":"n";try{const DO=qO(OO,"name"),MO=void 0!==DO&&WO(hO,DO,["value"])?DO.value:void 0;return"string"===typeof MO&&WO(JO,MO,["bound "])?"b":"p"}catch{return"p"}}(OO,MO)}${TO}.${function(OO){const{written:DO}=WO(cO,oO,[OO,vO]);let MO=2166136261;for(let TO=0;TO<DO;TO++)MO=(MO^vO[TO])>>>0,MO=MO+(MO<<1)+(MO<<4)+(MO<<7)+(MO<<8)+(MO<<24)>>>0;return WO(BO,MO,[36])}(MO)}`;
      return WO(FO, GO, [OO, SO]), SO
    }
    var OD = MO(3353);

    function DD(OO, DO) {
      return "load" === DO ? `wb:${OO}` : `wb:${OO}:${DO}`
    }

    function MD(OO) {
      if (OO.length < 2 || "w" !== OO[0] || "b" !== OO[1]) return null;
      if (2 === OO.length) return "load";
      if (3 === OO.length || ":" !== OO[2]) return null;
      let DO = 3;
      for (; DO < OO.length && ":" !== OO[DO];) DO++;
      return DO === OO.length ? "load" : TD(OO, DO + 1, "ahead") ? "ahead" : TD(OO, DO + 1, "reload") ? "reload" : "optional"
    }

    function TD(OO, DO, MO) {
      if (OO.length - DO !== MO.length) return !1;
      for (let TO = 0; TO < MO.length; TO++)
        if (OO[DO + TO] !== MO[TO]) return !1;
      return !0
    }

    function SD(OO) {
      return "load" === MD(OO)
    }
    const HD = Function.prototype.toString,
      ID = Object.getOwnPropertyDescriptor,
      uD = RegExp.prototype.exec,
      kD = Object.prototype.hasOwnProperty,
      aD = Set.prototype.has,
      QD = WeakMap.prototype.get,
      LD = WeakMap.prototype.set,
      gD = Reflect.get,
      zD = Object.getPrototypeOf,
      ED = Date.now,
      PD = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function xD(OO, DO, MO) {
      return {
        code: OO,
        holder: DO,
        key: MO,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${MO}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function XD() {
      return PD
    }
    const pD = PD?.Instance.prototype,
      wD = PD?.Memory.prototype;

    function CD() {
      return wD
    }
    let ZD, KD;
    try {
      const OO = globalThis.crypto,
        DO = OO?.subtle;
      ZD = OO ? zD(OO) : void 0, KD = DO ? zD(DO) : void 0
    } catch {}

    function UD(OO, DO) {
      for (let MO = OO; void 0 !== MO && null !== MO; MO = zD(MO)) {
        const OO = ID(MO, DO);
        if (OO) return OO
      }
    }
    const sD = [xD("in", XD, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), xD("is", XD, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), xD("co", XD, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), xD("cs", XD, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), xD("mo", XD, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), xD("it", XD, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), xD("me", XD, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), xD("ex", (function() {
      return pD
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), xD("bu", CD, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), xD("gr", CD, "grow", {
      tier: "punished"
    }), xD("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), xD("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), xD("su", (function() {
      return ZD
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), xD("dg", (function() {
      return KD
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function AD(OO) {
      let DO;
      try {
        const MO = gD(globalThis, OO);
        DO = "function" === typeof MO ? MO.prototype : void 0
      } catch {}
      return () => DO
    }

    function RD(OO, DO, MO) {
      return MO.map((MO => xD(OO, DO, MO)))
    }
    const jD = xD("rx", AD("HTMLCanvasElement"), "getContext"),
      eD = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      yD = {
        webgpu: [...RD("gd", AD("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...RD("gq", AD("GPUQueue"), ["submit", "writeBuffer"]), ...RD("ge", AD("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...RD("gp", AD("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), jD],
        webgl: [...RD("g2", AD("WebGL2RenderingContext"), [...eD, "drawArraysInstanced", "drawElementsInstanced"]), jD],
        webgl1: [...RD("g1", AD("WebGLRenderingContext"), eD), jD]
      };
    let iD = [];
    const YD = new WeakMap;

    function WD(OO, DO) {
      const MO = NO();
      try {
        WO(LD, YD, [OO, DO])
      } finally {
        lO(MO)
      }
    }

    function fD(OO) {
      try {
        const DO = LM(OO),
          MO = WO(QD, YD, [DO]);
        return nD(MO, OO) ? ND(OO, !0) : `${ND(OO,!1)}${nO(MO??DO)}`
      } catch {
        return `${ND(OO,!1)}${nO(void 0)}`
      }
    }

    function ND(OO, DO) {
      let {
        code: MO,
        key: TO
      } = OO;
      return `wh:${MO}${DO?"-dbg":""}:${TO}`
    }

    function lD(OO) {
      return Object.values(yD).flatMap((DO => DO.map((DO => ND(DO, OO)))))
    }
    const dD = new Set(lD(!0)),
      qD = new Set([...lD(!1), ...dD]),
      hD = ND(jD, !1);

    function rD(OO) {
      iD = yD[OO]
    }

    function cD(OO) {
      return WO(aD, qD, [OO])
    }

    function JD(OO) {
      return new Set(sD.filter((DO => DO.tier === OO)).map((OO => `wh:${OO.code}`)))
    }
    const BD = JD("punished"),
      mD = !1,
      FD = new Set(OD.c),
      tD = JD("weighted");

    function oD(OO) {
      return WO(aD, tD, [OO])
    }

    function vD(OO) {
      return WO(aD, FD, [OO])
    }

    function VD(OO) {
      return SD(OO) || WO(aD, BD, [OO])
    }

    function bD(OO) {
      const DO = NO();
      try {
        return SD(OO) || mD && VD(OO)
      } finally {
        lO(DO)
      }
    }

    function GD(OO, DO) {
      let {
        isGetter: MO
      } = DO;
      const TO = ID(OO, MO ? "get" : "value");
      return void 0 === TO ? void 0 : TO.value
    }

    function nD(OO, DO) {
      let {
        isConstructor: MO,
        native: TO
      } = DO;
      return "function" === typeof OO && (!(!MO && WO(kD, OO, ["prototype"])) && null !== WO(uD, TO, [WO(HD, OO, [])]))
    }

    function OM(OO, DO) {
      return nD(OO, xD("", (() => {}), DO, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let DM = null,
      MM = null;
    const TM = {
      __proto__: null
    };
    let SM = 0,
      HM = null;
    const IM = 24,
      uM = 2e4;

    function kM() {
      try {
        return globalThis.WebAssembly === PD
      } catch {
        return !1
      }
    }

    function aM(OO) {
      try {
        return function(OO) {
          const {
            holder: DO,
            key: MO,
            onNamespace: TO,
            inSecureContext: SO
          } = OO, HO = DO(), IO = UD(HO, MO);
          if (!IO) return !(SO && !0 === globalThis.isSecureContext);
          const uO = GD(IO, OO);
          if (!nD(uO, OO)) return !1;
          if (TO) {
            const DO = globalThis.WebAssembly;
            if (DO !== HO && null !== DO && ("object" === typeof DO || "function" === typeof DO)) {
              const TO = gD(DO, MO);
              return TO === uO || void 0 === TO || nD(TO, OO)
            }
          }
          return !0
        }(OO)
      } catch {
        return !1
      }
    }

    function QM(OO) {
      const DO = `wh:${OO.code}`;
      if ("punished" === OO.tier) return DO;
      try {
        return `${DO}${nO(LM(OO))}`
      } catch {
        return `${DO}${nO(void 0)}`
      }
    }

    function LM(OO) {
      const DO = UD(OO.holder(), OO.key),
        MO = void 0 === DO ? void 0 : GD(DO, OO);
      return OO.onNamespace && !kM() && nD(MO, OO) ? gD(globalThis.WebAssembly, OO.key) : MO
    }

    function gM(OO) {
      if (VD(OO)) return 5;
      const DO = function(OO) {
        const DO = WO(rO, bO, [OO]);
        return null === DO ? OO : DO[1]
      }(OO);
      return oD(DO) ? 4 : vD(OO) ? 3 : cD(DO) ? function(OO) {
        return WO(aD, dD, [OO])
      }(DO) ? -1 : DO === hD ? 0 : 1 : 2
    }

    function zM() {
      const OO = function() {
        const OO = fO();
        return UO === pO || UO === wO ? (WO = YO, iO = eO) : WO = IO, OO
      }();
      try {
        if (null === DM || !VD(DM)) {
          const OO = function() {
            if (void 0 === PD) return null;
            let OO = kM() ? null : "wh:wa";
            const DO = DO => {
              null !== DO && (null === OO || gM(DO) > gM(OO)) && (OO = DO)
            };
            for (let MO = 0; MO < sD.length; MO++) {
              const OO = sD[MO];
              void 0 === OO || aM(OO) || DO(QM(OO))
            }
            DO((0, OD.m)());
            for (let MO = 0; MO < iD.length; MO++) {
              const OO = iD[MO];
              void 0 === OO || aM(OO) || DO(fD(OO))
            }
            return OO
          }();
          (null === DM || null !== OO && gM(OO) > gM(DM)) && (DM = OO)
        }
      } finally {
        lO(OO)
      }
    }

    function EM(OO, DO) {
      if ("load" === DO) return void(MM ??= DD(OO, DO));
      const MO = DD(OO, DO);
      for (let TO = 0; TO < SM; TO++)
        if (TM[TO] === MO) return;
      SM < IM && (TM[SM++] = MO)
    }

    function PM() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== MM) return MM;
      if (OO && zM(), null !== DM) return DM;
      if (void 0 === PD) return "wn:unsupported";
      const DO = (0, TO.q)();
      return null === DO ? function(OO) {
        if (0 === SM) return null;
        if (OO || null === HM) {
          let OO = 0;
          try {
            OO = (ED() / uM | 0) % SM
          } catch {}
          HM = TM[OO] ?? TM[0]
        }
        return HM
      }(OO) : `wn:${DO}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);