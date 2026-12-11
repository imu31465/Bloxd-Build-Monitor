export const id = 104;
export const ids = [104];
export const modules = {
  6999: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => jH,
      e: () => xH,
      f: () => NE,
      i: () => qE,
      k: () => ZH,
      o: () => PH,
      r: () => kE
    });
    var Kx = Hx(3139);
    const rx = Function.prototype.toString,
      vx = RegExp.prototype.exec,
      Bx = Reflect.apply,
      ox = Function.prototype.call,
      fx = Function.prototype.apply,
      cx = Function.prototype.bind,
      Tx = Object.defineProperty,
      px = Uint8Array;
    let hx, Px;
    try {
      hx = globalThis.crypto, Px = void 0 === hx || null === hx ? void 0 : hx.getRandomValues
    } catch {}
    const Zx = "bloxdBindApply";
    let jx;
    try {
      const xx = ox;
      Tx(xx, Zx, {
        __proto__: null,
        value: cx,
        configurable: !0
      });
      try {
        jx = xx[Zx](fx)
      } finally {
        delete xx[Zx]
      }
    } catch {}
    const Yx = 16,
      Sx = 256,
      dx = 0,
      Gx = 1,
      ux = 2,
      ax = 3;
    let Rx, tx = dx,
      Ax = Bx,
      bx = 0;

    function Qx(xx, Ex) {
      return xx === `function ${Ex}() { [native code] }` || xx === `function ${Ex}() {\n    [native code]\n}`
    }
    const nx = 0,
      wx = 1,
      Dx = 2;
    let Fx = nx;

    function Xx(xx, Ex, Hx) {
      if (Fx === Dx && tx === Gx && ! function() {
          const xx = Rx;
          return bx >= Sx && (Ax(Px, hx, [xx]), bx = 0), xx[bx++] < 256 / Yx
        }()) return function(xx, Ex, Hx) {
        return Ax(xx, Ex, Hx ?? 0)
      }(...arguments);
      if (Fx === nx || tx === ux) return Bx(xx, Ex, Hx);
      let Kx;
      Fx = nx;
      try {
        tx === dx && (tx = ax, tx = function() {
          const xx = Bx(rx, Bx, []);
          if (Qx(xx, "apply")) return ux;
          if (null === Bx(vx, /\(\.\.\.arguments\)/, [xx]) && null === Bx(vx, /^function\s*\(\.\.\.[\w$]+\)/, [xx])) return ux;
          if ("function" !== typeof jx || "function" !== typeof ox || "function" !== typeof fx || "function" !== typeof cx || "function" !== typeof Tx || "function" !== typeof Px || "function" !== typeof px || !Qx(Bx(rx, ox, []), "call") || !Qx(Bx(rx, fx, []), "apply") || !Qx(Bx(rx, cx, []), "bind") || !Qx(Bx(rx, Tx, []), "defineProperty") || !Qx(Bx(rx, Px, []), "getRandomValues") || !Qx(Bx(rx, px, []), "Uint8Array")) return ux;
          const Ex = jx,
            Hx = {},
            Kx = function(xx) {
              return this === Hx && xx === Hx
            };
          try {
            if (!0 !== Ex(Kx, Hx, [Hx])) return ux;
            const xx = new px(Sx);
            Ex(Px, hx, [xx]), Rx = xx
          } catch {
            return ux
          }
          return Ax = Ex, Gx
        }()), Kx = Bx(xx, Ex, Hx)
      } catch (Zx) {
        throw tx = ux, Zx
      }
      return Fx = Dx, Kx
    }
    let qx = Bx;

    function gx() {
      return (qx === Bx ? 0 : 3) + Fx
    }

    function Vx() {
      const xx = gx();
      return qx = Bx, xx
    }

    function Ix(xx) {
      qx = xx >= 3 ? Xx : Bx, Fx = xx % 3
    }
    const lx = Function.prototype.toString,
      yx = Object.getOwnPropertyDescriptor,
      Ux = Object.prototype.hasOwnProperty,
      kx = RegExp.prototype.exec,
      Mx = TextEncoder.prototype.encodeInto,
      Jx = String.prototype.startsWith,
      ex = Number.prototype.toString,
      mx = WeakMap.prototype.get,
      Lx = WeakMap.prototype.set,
      Ox = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Wx = new TextEncoder,
      ix = new Uint8Array(1024),
      zx = 9999999,
      Nx = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Cx = new WeakMap;

    function sx(xx) {
      if ("function" !== typeof xx) return "#a0.0";
      const Ex = qx(mx, Cx, [xx]);
      if (void 0 !== Ex) return Ex;
      const Hx = qx(lx, xx, []),
        Kx = Hx.length > zx ? zx : Hx.length,
        rx = `#${function(xx,Ex){const Hx=qx(kx,Ox,[Ex]);if(null===Hx)return"s";const Kx=Hx[1];if("ProxyObject"===Kx)return"p";if(""!==Kx)return qx(Jx,Kx,["bound "])?"b":"n";try{const Ex=yx(xx,"name"),Hx=void 0!==Ex&&qx(Ux,Ex,["value"])?Ex.value:void 0;return"string"===typeof Hx&&qx(Jx,Hx,["bound "])?"b":"p"}catch{return"p"}}(xx,Hx)}${Kx}.${function(xx){const{written:Ex}=qx(Mx,Wx,[xx,ix]);let Hx=2166136261;for(let Kx=0;Kx<Ex;Kx++)Hx=(Hx^ix[Kx])>>>0,Hx=Hx+(Hx<<1)+(Hx<<4)+(Hx<<7)+(Hx<<8)+(Hx<<24)>>>0;return qx(ex,Hx,[36])}(Hx)}`;
      return qx(Lx, Cx, [xx, rx]), rx
    }
    var xE = Hx(3152);

    function EE(xx, Ex) {
      return "load" === Ex ? `wb:${xx}` : `wb:${xx}:${Ex}`
    }

    function HE(xx) {
      if (xx.length < 2 || "w" !== xx[0] || "b" !== xx[1]) return null;
      if (2 === xx.length) return "load";
      if (3 === xx.length || ":" !== xx[2]) return null;
      let Ex = 3;
      for (; Ex < xx.length && ":" !== xx[Ex];) Ex++;
      return Ex === xx.length ? "load" : KE(xx, Ex + 1, "ahead") ? "ahead" : KE(xx, Ex + 1, "reload") ? "reload" : "optional"
    }

    function KE(xx, Ex, Hx) {
      if (xx.length - Ex !== Hx.length) return !1;
      for (let Kx = 0; Kx < Hx.length; Kx++)
        if (xx[Ex + Kx] !== Hx[Kx]) return !1;
      return !0
    }

    function rE(xx) {
      return "load" === HE(xx)
    }
    const vE = Function.prototype.toString,
      BE = Object.getOwnPropertyDescriptor,
      oE = RegExp.prototype.exec,
      fE = Object.prototype.hasOwnProperty,
      cE = Set.prototype.has,
      TE = WeakMap.prototype.get,
      pE = WeakMap.prototype.set,
      hE = Reflect.get,
      PE = Object.getPrototypeOf,
      ZE = Date.now,
      jE = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function YE(xx, Ex, Hx) {
      return {
        code: xx,
        holder: Ex,
        key: Hx,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Hx}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function SE() {
      return jE
    }
    const dE = jE?.Instance.prototype,
      GE = jE?.Memory.prototype;

    function uE() {
      return GE
    }
    let aE, RE;
    try {
      const xx = globalThis.crypto,
        Ex = xx?.subtle;
      aE = xx ? PE(xx) : void 0, RE = Ex ? PE(Ex) : void 0
    } catch {}

    function tE(xx, Ex) {
      for (let Hx = xx; void 0 !== Hx && null !== Hx; Hx = PE(Hx)) {
        const xx = BE(Hx, Ex);
        if (xx) return xx
      }
    }
    const AE = [YE("in", SE, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), YE("is", SE, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), YE("co", SE, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), YE("cs", SE, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), YE("mo", SE, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), YE("it", SE, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), YE("me", SE, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), YE("ex", (function() {
      return dE
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), YE("bu", uE, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), YE("gr", uE, "grow", {
      tier: "punished"
    }), YE("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), YE("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), YE("su", (function() {
      return aE
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), YE("dg", (function() {
      return RE
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function bE(xx) {
      let Ex;
      try {
        const Hx = hE(globalThis, xx);
        Ex = "function" === typeof Hx ? Hx.prototype : void 0
      } catch {}
      return () => Ex
    }

    function QE(xx, Ex, Hx) {
      return Hx.map((Hx => YE(xx, Ex, Hx)))
    }
    const nE = YE("rx", bE("HTMLCanvasElement"), "getContext"),
      wE = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      DE = {
        webgpu: [...QE("gd", bE("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...QE("gq", bE("GPUQueue"), ["submit", "writeBuffer"]), ...QE("ge", bE("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...QE("gp", bE("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), nE],
        webgl: [...QE("g2", bE("WebGL2RenderingContext"), [...wE, "drawArraysInstanced", "drawElementsInstanced"]), nE],
        webgl1: [...QE("g1", bE("WebGLRenderingContext"), wE), nE]
      };
    let FE = [];
    const XE = new WeakMap;

    function qE(xx, Ex) {
      const Hx = Vx();
      try {
        qx(pE, XE, [xx, Ex])
      } finally {
        Ix(Hx)
      }
    }

    function gE(xx) {
      try {
        const Ex = pH(xx),
          Hx = qx(TE, XE, [Ex]);
        return sE(Hx, xx) ? VE(xx, !0) : `${VE(xx,!1)}${sx(Hx??Ex)}`
      } catch {
        return `${VE(xx,!1)}${sx(void 0)}`
      }
    }

    function VE(xx, Ex) {
      let {
        code: Hx,
        key: Kx
      } = xx;
      return `wh:${Hx}${Ex?"-dbg":""}:${Kx}`
    }

    function IE(xx) {
      return Object.values(DE).flatMap((Ex => Ex.map((Ex => VE(Ex, xx)))))
    }
    const lE = new Set(IE(!0)),
      yE = new Set([...IE(!1), ...lE]),
      UE = VE(nE, !1);

    function kE(xx) {
      FE = DE[xx]
    }

    function ME(xx) {
      return qx(cE, yE, [xx])
    }

    function JE(xx) {
      return new Set(AE.filter((Ex => Ex.tier === xx)).map((xx => `wh:${xx.code}`)))
    }
    const eE = JE("punished"),
      mE = !1,
      LE = new Set(xE.d),
      OE = JE("weighted");

    function WE(xx) {
      return qx(cE, OE, [xx])
    }

    function iE(xx) {
      return qx(cE, LE, [xx])
    }

    function zE(xx) {
      return rE(xx) || qx(cE, eE, [xx])
    }

    function NE(xx) {
      const Ex = Vx();
      try {
        return rE(xx) || mE && zE(xx)
      } finally {
        Ix(Ex)
      }
    }

    function CE(xx, Ex) {
      let {
        isGetter: Hx
      } = Ex;
      const Kx = BE(xx, Hx ? "get" : "value");
      return void 0 === Kx ? void 0 : Kx.value
    }

    function sE(xx, Ex) {
      let {
        isConstructor: Hx,
        native: Kx
      } = Ex;
      return "function" === typeof xx && (!(!Hx && qx(fE, xx, ["prototype"])) && null !== qx(oE, Kx, [qx(vE, xx, [])]))
    }

    function xH(xx, Ex) {
      return sE(xx, YE("", (() => {}), Ex, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let EH = null,
      HH = null;
    const KH = {
      __proto__: null
    };
    let rH = 0,
      vH = null;
    const BH = 24,
      oH = 2e4;

    function fH() {
      try {
        return globalThis.WebAssembly === jE
      } catch {
        return !1
      }
    }

    function cH(xx) {
      try {
        return function(xx) {
          const {
            holder: Ex,
            key: Hx,
            onNamespace: Kx,
            inSecureContext: rx
          } = xx, vx = Ex(), Bx = tE(vx, Hx);
          if (!Bx) return !(rx && !0 === globalThis.isSecureContext);
          const ox = CE(Bx, xx);
          if (!sE(ox, xx)) return !1;
          if (Kx) {
            const Ex = globalThis.WebAssembly;
            if (Ex !== vx && null !== Ex && ("object" === typeof Ex || "function" === typeof Ex)) {
              const Kx = hE(Ex, Hx);
              return Kx === ox || void 0 === Kx || sE(Kx, xx)
            }
          }
          return !0
        }(xx)
      } catch {
        return !1
      }
    }

    function TH(xx) {
      const Ex = `wh:${xx.code}`;
      if ("punished" === xx.tier) return Ex;
      try {
        return `${Ex}${sx(pH(xx))}`
      } catch {
        return `${Ex}${sx(void 0)}`
      }
    }

    function pH(xx) {
      const Ex = tE(xx.holder(), xx.key),
        Hx = void 0 === Ex ? void 0 : CE(Ex, xx);
      return xx.onNamespace && !fH() && sE(Hx, xx) ? hE(globalThis.WebAssembly, xx.key) : Hx
    }

    function hH(xx) {
      if (zE(xx)) return 5;
      const Ex = function(xx) {
        const Ex = qx(kx, Nx, [xx]);
        return null === Ex ? xx : Ex[1]
      }(xx);
      return WE(Ex) ? 4 : iE(xx) ? 3 : ME(Ex) ? function(xx) {
        return qx(cE, lE, [xx])
      }(Ex) ? -1 : Ex === UE ? 0 : 1 : 2
    }

    function PH() {
      const xx = function() {
        const xx = gx();
        return tx === dx || tx === Gx ? (qx = Xx, Fx = wx) : qx = Bx, xx
      }();
      try {
        if (null === EH || !zE(EH)) {
          const xx = function() {
            if (void 0 === jE) return null;
            let xx = fH() ? null : "wh:wa";
            const Ex = Ex => {
              null !== Ex && (null === xx || hH(Ex) > hH(xx)) && (xx = Ex)
            };
            for (let Hx = 0; Hx < AE.length; Hx++) {
              const xx = AE[Hx];
              void 0 === xx || cH(xx) || Ex(TH(xx))
            }
            Ex((0, xE.j)());
            for (let Hx = 0; Hx < FE.length; Hx++) {
              const xx = FE[Hx];
              void 0 === xx || cH(xx) || Ex(gE(xx))
            }
            return xx
          }();
          (null === EH || null !== xx && hH(xx) > hH(EH)) && (EH = xx)
        }
      } finally {
        Ix(xx)
      }
    }

    function ZH(xx, Ex) {
      if ("load" === Ex) return void(HH ??= EE(xx, Ex));
      const Hx = EE(xx, Ex);
      for (let Kx = 0; Kx < rH; Kx++)
        if (KH[Kx] === Hx) return;
      rH < BH && (KH[rH++] = Hx)
    }

    function jH() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== HH) return HH;
      if (xx && PH(), null !== EH) return EH;
      if (void 0 === jE) return "wn:unsupported";
      const Ex = (0, Kx.q)();
      return null === Ex ? function(xx) {
        if (0 === rH) return null;
        if (xx || null === vH) {
          let xx = 0;
          try {
            xx = (ZE() / oH | 0) % rH
          } catch {}
          vH = KH[xx] ?? KH[0]
        }
        return vH
      }(xx) : `wn:${Ex}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);