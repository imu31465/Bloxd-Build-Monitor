export const id = 104;
export const ids = [104];
export const modules = {
  6820: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Uo,
      h: () => ro,
      j: () => iW,
      k: () => hW,
      n: () => No,
      p: () => Bo,
      t: () => vW
    });
    var mr = or(3042);
    const xr = Function.prototype.toString,
      Vr = RegExp.prototype.exec,
      Zr = Reflect.apply,
      dr = Function.prototype.call,
      Rr = Function.prototype.apply,
      gr = Function.prototype.bind,
      Xr = Object.defineProperty,
      nr = Uint8Array;
    let Sr, Er;
    try {
      Sr = globalThis.crypto, Er = void 0 === Sr || null === Sr ? void 0 : Sr.getRandomValues
    } catch {}
    const Br = "bloxdBindApply";
    let Nr;
    try {
      const rr = dr;
      Xr(rr, Br, {
        __proto__: null,
        value: gr,
        configurable: !0
      });
      try {
        Nr = rr[Br](Rr)
      } finally {
        delete rr[Br]
      }
    } catch {}
    const Ur = 16,
      zr = 256,
      Dr = 0,
      pr = 1,
      Kr = 2,
      Lr = 3;
    let lr, Qr = Dr,
      Fr = Zr,
      ar = 0;

    function Cr(rr, Wr) {
      return rr === `function ${Wr}() { [native code] }` || rr === `function ${Wr}() {\n    [native code]\n}`
    }
    const Ar = 0,
      fr = 1,
      wr = 2;
    let Or = Ar;

    function kr(rr, Wr, or) {
      if (Or === wr && Qr === pr && ! function() {
          const rr = lr;
          return ar >= zr && (Fr(Er, Sr, [rr]), ar = 0), rr[ar++] < 256 / Ur
        }()) return function(rr, Wr, or) {
        return Fr(rr, Wr, or ?? 0)
      }(...arguments);
      if (Or === Ar || Qr === Kr) return Zr(rr, Wr, or);
      let mr;
      Or = Ar;
      try {
        Qr === Dr && (Qr = Lr, Qr = function() {
          const rr = Zr(xr, Zr, []);
          if (Cr(rr, "apply")) return Kr;
          if (null === Zr(Vr, /\(\.\.\.arguments\)/, [rr]) && null === Zr(Vr, /^function\s*\(\.\.\.[\w$]+\)/, [rr])) return Kr;
          if ("function" !== typeof Nr || "function" !== typeof dr || "function" !== typeof Rr || "function" !== typeof gr || "function" !== typeof Xr || "function" !== typeof Er || "function" !== typeof nr || !Cr(Zr(xr, dr, []), "call") || !Cr(Zr(xr, Rr, []), "apply") || !Cr(Zr(xr, gr, []), "bind") || !Cr(Zr(xr, Xr, []), "defineProperty") || !Cr(Zr(xr, Er, []), "getRandomValues") || !Cr(Zr(xr, nr, []), "Uint8Array")) return Kr;
          const Wr = Nr,
            or = {},
            mr = function(rr) {
              return this === or && rr === or
            };
          try {
            if (!0 !== Wr(mr, or, [or])) return Kr;
            const rr = new nr(zr);
            Wr(Er, Sr, [rr]), lr = rr
          } catch {
            return Kr
          }
          return Fr = Wr, pr
        }()), mr = Zr(rr, Wr, or)
      } catch (Br) {
        throw Qr = Kr, Br
      }
      return Or = wr, mr
    }
    let hr = Zr;

    function cr() {
      return (hr === Zr ? 0 : 3) + Or
    }

    function br() {
      const rr = cr();
      return hr = Zr, rr
    }

    function Gr(rr) {
      hr = rr >= 3 ? kr : Zr, Or = rr % 3
    }
    const tr = Function.prototype.toString,
      er = Object.getOwnPropertyDescriptor,
      Ir = Object.prototype.hasOwnProperty,
      vr = RegExp.prototype.exec,
      Mr = TextEncoder.prototype.encodeInto,
      Jr = String.prototype.startsWith,
      qr = Number.prototype.toString,
      Hr = WeakMap.prototype.get,
      ur = WeakMap.prototype.set,
      Tr = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Yr = new TextEncoder,
      sr = new Uint8Array(1024),
      yr = 9999999,
      ir = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Pr = new WeakMap;

    function jr(rr) {
      if ("function" !== typeof rr) return "#a0.0";
      const Wr = hr(Hr, Pr, [rr]);
      if (void 0 !== Wr) return Wr;
      const or = hr(tr, rr, []),
        mr = or.length > yr ? yr : or.length,
        xr = `#${function(rr,Wr){const or=hr(vr,Tr,[Wr]);if(null===or)return"s";const mr=or[1];if("ProxyObject"===mr)return"p";if(""!==mr)return hr(Jr,mr,["bound "])?"b":"n";try{const Wr=er(rr,"name"),or=void 0!==Wr&&hr(Ir,Wr,["value"])?Wr.value:void 0;return"string"===typeof or&&hr(Jr,or,["bound "])?"b":"p"}catch{return"p"}}(rr,or)}${mr}.${function(rr){const{written:Wr}=hr(Mr,Yr,[rr,sr]);let or=2166136261;for(let mr=0;mr<Wr;mr++)or=(or^sr[mr])>>>0,or=or+(or<<1)+(or<<4)+(or<<7)+(or<<8)+(or<<24)>>>0;return hr(qr,or,[36])}(or)}`;
      return hr(ur, Pr, [rr, xr]), xr
    }
    var rW = or(3063);

    function WW(rr, Wr) {
      return "load" === Wr ? `wb:${rr}` : `wb:${rr}:${Wr}`
    }

    function oW(rr) {
      if (rr.length < 2 || "w" !== rr[0] || "b" !== rr[1]) return null;
      if (2 === rr.length) return "load";
      if (3 === rr.length || ":" !== rr[2]) return null;
      let Wr = 3;
      for (; Wr < rr.length && ":" !== rr[Wr];) Wr++;
      return Wr === rr.length ? "load" : mW(rr, Wr + 1, "ahead") ? "ahead" : mW(rr, Wr + 1, "reload") ? "reload" : "optional"
    }

    function mW(rr, Wr, or) {
      if (rr.length - Wr !== or.length) return !1;
      for (let mr = 0; mr < or.length; mr++)
        if (rr[Wr + mr] !== or[mr]) return !1;
      return !0
    }

    function xW(rr) {
      return "load" === oW(rr)
    }
    const VW = Function.prototype.toString,
      ZW = Object.getOwnPropertyDescriptor,
      dW = RegExp.prototype.exec,
      RW = Object.prototype.hasOwnProperty,
      gW = Set.prototype.has,
      XW = WeakMap.prototype.get,
      nW = WeakMap.prototype.set,
      SW = Reflect.get,
      EW = Object.getPrototypeOf,
      BW = Date.now,
      NW = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function UW(rr, Wr, or) {
      return {
        code: rr,
        holder: Wr,
        key: or,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${or}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function zW() {
      return NW
    }
    const DW = NW?.Instance.prototype,
      pW = NW?.Memory.prototype;

    function KW() {
      return pW
    }
    let LW, lW;
    try {
      const rr = globalThis.crypto,
        Wr = rr?.subtle;
      LW = rr ? EW(rr) : void 0, lW = Wr ? EW(Wr) : void 0
    } catch {}

    function QW(rr, Wr) {
      for (let or = rr; void 0 !== or && null !== or; or = EW(or)) {
        const rr = ZW(or, Wr);
        if (rr) return rr
      }
    }
    const FW = [UW("in", zW, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), UW("is", zW, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), UW("co", zW, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), UW("cs", zW, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), UW("mo", zW, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), UW("it", zW, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), UW("me", zW, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), UW("ex", (function() {
      return DW
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), UW("bu", KW, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), UW("gr", KW, "grow", {
      tier: "punished"
    }), UW("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), UW("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), UW("su", (function() {
      return LW
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), UW("dg", (function() {
      return lW
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function aW(rr) {
      let Wr;
      try {
        const or = SW(globalThis, rr);
        Wr = "function" === typeof or ? or.prototype : void 0
      } catch {}
      return () => Wr
    }

    function CW(rr, Wr, or) {
      return or.map((or => UW(rr, Wr, or)))
    }
    const AW = UW("rx", aW("HTMLCanvasElement"), "getContext"),
      fW = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      wW = {
        webgpu: [...CW("gd", aW("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CW("gq", aW("GPUQueue"), ["submit", "writeBuffer"]), ...CW("ge", aW("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CW("gp", aW("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), AW],
        webgl: [...CW("g2", aW("WebGL2RenderingContext"), [...fW, "drawArraysInstanced", "drawElementsInstanced"]), AW],
        webgl1: [...CW("g1", aW("WebGLRenderingContext"), fW), AW]
      };
    let OW = [];
    const kW = new WeakMap;

    function hW(rr, Wr) {
      const or = br();
      try {
        hr(nW, kW, [rr, Wr])
      } finally {
        Gr(or)
      }
    }

    function cW(rr) {
      try {
        const Wr = So(rr),
          or = hr(XW, kW, [Wr]);
        return jW(or, rr) ? bW(rr, !0) : `${bW(rr,!1)}${jr(or??Wr)}`
      } catch {
        return `${bW(rr,!1)}${jr(void 0)}`
      }
    }

    function bW(rr, Wr) {
      let {
        code: or,
        key: mr
      } = rr;
      return `wh:${or}${Wr?"-dbg":""}:${mr}`
    }

    function GW(rr) {
      return Object.values(wW).flatMap((Wr => Wr.map((Wr => bW(Wr, rr)))))
    }
    const tW = new Set(GW(!0)),
      eW = new Set([...GW(!1), ...tW]),
      IW = bW(AW, !1);

    function vW(rr) {
      OW = wW[rr]
    }

    function MW(rr) {
      return hr(gW, eW, [rr])
    }

    function JW(rr) {
      return new Set(FW.filter((Wr => Wr.tier === rr)).map((rr => `wh:${rr.code}`)))
    }
    const qW = JW("punished"),
      HW = !1,
      uW = new Set(rW.e),
      TW = JW("weighted");

    function YW(rr) {
      return hr(gW, TW, [rr])
    }

    function sW(rr) {
      return hr(gW, uW, [rr])
    }

    function yW(rr) {
      return xW(rr) || hr(gW, qW, [rr])
    }

    function iW(rr) {
      const Wr = br();
      try {
        return xW(rr) || HW && yW(rr)
      } finally {
        Gr(Wr)
      }
    }

    function PW(rr, Wr) {
      let {
        isGetter: or
      } = Wr;
      const mr = ZW(rr, or ? "get" : "value");
      return void 0 === mr ? void 0 : mr.value
    }

    function jW(rr, Wr) {
      let {
        isConstructor: or,
        native: mr
      } = Wr;
      return "function" === typeof rr && (!(!or && hr(RW, rr, ["prototype"])) && null !== hr(dW, mr, [hr(VW, rr, [])]))
    }

    function ro(rr, Wr) {
      return jW(rr, UW("", (() => {}), Wr, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Wo = null,
      oo = null;
    const mo = {
      __proto__: null
    };
    let xo = 0,
      Vo = null;
    const Zo = 24,
      Ro = 2e4;

    function go() {
      try {
        return globalThis.WebAssembly === NW
      } catch {
        return !1
      }
    }

    function Xo(rr) {
      try {
        return function(rr) {
          const {
            holder: Wr,
            key: or,
            onNamespace: mr,
            inSecureContext: xr
          } = rr, Vr = Wr(), Zr = QW(Vr, or);
          if (!Zr) return !(xr && !0 === globalThis.isSecureContext);
          const dr = PW(Zr, rr);
          if (!jW(dr, rr)) return !1;
          if (mr) {
            const Wr = globalThis.WebAssembly;
            if (Wr !== Vr && null !== Wr && ("object" === typeof Wr || "function" === typeof Wr)) {
              const mr = SW(Wr, or);
              return mr === dr || void 0 === mr || jW(mr, rr)
            }
          }
          return !0
        }(rr)
      } catch {
        return !1
      }
    }

    function no(rr) {
      const Wr = `wh:${rr.code}`;
      if ("punished" === rr.tier) return Wr;
      try {
        return `${Wr}${jr(So(rr))}`
      } catch {
        return `${Wr}${jr(void 0)}`
      }
    }

    function So(rr) {
      const Wr = QW(rr.holder(), rr.key),
        or = void 0 === Wr ? void 0 : PW(Wr, rr);
      return rr.onNamespace && !go() && jW(or, rr) ? SW(globalThis.WebAssembly, rr.key) : or
    }

    function Eo(rr) {
      if (yW(rr)) return 5;
      const Wr = function(rr) {
        const Wr = hr(vr, ir, [rr]);
        return null === Wr ? rr : Wr[1]
      }(rr);
      return YW(Wr) ? 4 : sW(rr) ? 3 : MW(Wr) ? function(rr) {
        return hr(gW, tW, [rr])
      }(Wr) ? -1 : Wr === IW ? 0 : 1 : 2
    }

    function Bo() {
      const rr = function() {
        const rr = cr();
        return Qr === Dr || Qr === pr ? (hr = kr, Or = fr) : hr = Zr, rr
      }();
      try {
        if (null === Wo || !yW(Wo)) {
          const rr = function() {
            if (void 0 === NW) return null;
            let rr = go() ? null : "wh:wa";
            const Wr = Wr => {
              null !== Wr && (null === rr || Eo(Wr) > Eo(rr)) && (rr = Wr)
            };
            for (let or = 0; or < FW.length; or++) {
              const rr = FW[or];
              void 0 === rr || Xo(rr) || Wr(no(rr))
            }
            Wr((0, rW.o)());
            for (let or = 0; or < OW.length; or++) {
              const rr = OW[or];
              void 0 === rr || Xo(rr) || Wr(cW(rr))
            }
            return rr
          }();
          (null === Wo || null !== rr && Eo(rr) > Eo(Wo)) && (Wo = rr)
        }
      } finally {
        Gr(rr)
      }
    }

    function No(rr, Wr) {
      if ("load" === Wr) return void(oo ??= WW(rr, Wr));
      const or = WW(rr, Wr);
      for (let mr = 0; mr < xo; mr++)
        if (mo[mr] === or) return;
      xo < Zo && (mo[xo++] = or)
    }

    function Uo() {
      let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== oo) return oo;
      if (rr && Bo(), null !== Wo) return Wo;
      if (void 0 === NW) return "wn:unsupported";
      const Wr = (0, mr.r)();
      return null === Wr ? function(rr) {
        if (0 === xo) return null;
        if (rr || null === Vo) {
          let rr = 0;
          try {
            rr = (BW() / Ro | 0) % xo
          } catch {}
          Vo = mo[rr] ?? mo[0]
        }
        return Vo
      }(rr) : `wn:${Wr}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);