export const id = 92;
export const ids = [92];
export const modules = {
  5844: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => UH,
      d: () => oO,
      f: () => kH,
      i: () => HO,
      k: () => ZH,
      o: () => yH,
      r: () => eH,
      s: () => VH,
      u: () => GH,
      y: () => DO,
      B: () => SO,
      E: () => wH,
      H: () => lH
    });
    var rx = Ox(2671);
    const Kx = Function.prototype.toString,
      hx = RegExp.prototype.exec,
      cx = Reflect.apply,
      Jx = Function.prototype.call,
      tx = Function.prototype.apply,
      Sx = Function.prototype.bind,
      Dx = Object.defineProperty,
      ox = Uint8Array;
    let ix, Xx;
    try {
      ix = globalThis.crypto, Xx = void 0 === ix || null === ix ? void 0 : ix.getRandomValues
    } catch {}
    const Ix = "bloxdBindApply";
    let jx;
    try {
      const xx = Jx;
      Dx(xx, Ix, {
        __proto__: null,
        value: Sx,
        configurable: !0
      });
      try {
        jx = xx[Ix](tx)
      } finally {
        delete xx[Ix]
      }
    } catch {}
    const Nx = 16,
      Ax = 256,
      fx = 0,
      Tx = 1,
      ax = 2,
      Px = 3;
    let zx, Wx = fx,
      Yx = cx,
      Fx = 0;

    function ux(xx, Hx) {
      return xx === `function ${Hx}() { [native code] }` || xx === `function ${Hx}() {\n    [native code]\n}`
    }
    const dx = 0,
      Gx = 1,
      bx = 2;
    let Mx = dx;

    function Qx(xx, Hx, Ox) {
      if (Mx === bx && Wx === Tx && ! function() {
          const xx = zx;
          return Fx >= Ax && (Yx(Xx, ix, [xx]), Fx = 0), xx[Fx++] < 256 / Nx
        }()) return function(xx, Hx, Ox) {
        return Yx(xx, Hx, Ox ?? 0)
      }(...arguments);
      if (Mx === dx || Wx === ax) return cx(xx, Hx, Ox);
      let rx;
      Mx = dx;
      try {
        Wx === fx && (Wx = Px, Wx = function() {
          const xx = cx(Kx, cx, []);
          if (ux(xx, "apply")) return ax;
          if (null === cx(hx, /\(\.\.\.arguments\)/, [xx]) && null === cx(hx, /^function\s*\(\.\.\.[\w$]+\)/, [xx])) return ax;
          if ("function" !== typeof jx || "function" !== typeof Jx || "function" !== typeof tx || "function" !== typeof Sx || "function" !== typeof Dx || "function" !== typeof Xx || "function" !== typeof ox || !ux(cx(Kx, Jx, []), "call") || !ux(cx(Kx, tx, []), "apply") || !ux(cx(Kx, Sx, []), "bind") || !ux(cx(Kx, Dx, []), "defineProperty") || !ux(cx(Kx, Xx, []), "getRandomValues") || !ux(cx(Kx, ox, []), "Uint8Array")) return ax;
          const Hx = jx,
            Ox = {},
            rx = function(xx) {
              return this === Ox && xx === Ox
            };
          try {
            if (!0 !== Hx(rx, Ox, [Ox])) return ax;
            const xx = new ox(Ax);
            Hx(Xx, ix, [xx]), zx = xx
          } catch {
            return ax
          }
          return Yx = Hx, Tx
        }()), rx = cx(xx, Hx, Ox)
      } catch (Ix) {
        throw Wx = ax, Ix
      }
      return Mx = bx, rx
    }
    let mx = cx;

    function sx() {
      return (mx === cx ? 0 : 3) + Mx
    }

    function nx() {
      const xx = sx();
      return mx = cx, xx
    }

    function lx(xx) {
      mx = xx >= 3 ? Qx : cx, Mx = xx % 3
    }
    const ex = Function.prototype.toString,
      px = Object.getOwnPropertyDescriptor,
      Ex = Object.prototype.hasOwnProperty,
      Rx = RegExp.prototype.exec,
      Ux = TextEncoder.prototype.encodeInto,
      qx = String.prototype.startsWith,
      Lx = Number.prototype.toString,
      Vx = WeakMap.prototype.get,
      wx = WeakMap.prototype.set,
      Bx = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Zx = new TextEncoder,
      gx = new Uint8Array(1024),
      Cx = 9999999,
      kx = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      yx = new WeakMap;

    function vx(xx) {
      if ("function" !== typeof xx) return "#a0.0";
      const Hx = mx(Vx, yx, [xx]);
      if (void 0 !== Hx) return Hx;
      const Ox = mx(ex, xx, []),
        rx = Ox.length > Cx ? Cx : Ox.length,
        Kx = `#${function(xx,Hx){const Ox=mx(Rx,Bx,[Hx]);if(null===Ox)return"s";const rx=Ox[1];if("ProxyObject"===rx)return"p";if(""!==rx)return mx(qx,rx,["bound "])?"b":"n";try{const Hx=px(xx,"name"),Ox=void 0!==Hx&&mx(Ex,Hx,["value"])?Hx.value:void 0;return"string"===typeof Ox&&mx(qx,Ox,["bound "])?"b":"p"}catch{return"p"}}(xx,Ox)}${rx}.${function(xx){const{written:Hx}=mx(Ux,Zx,[xx,gx]);let Ox=2166136261;for(let rx=0;rx<Hx;rx++)Ox=(Ox^gx[rx])>>>0,Ox=Ox+(Ox<<1)+(Ox<<4)+(Ox<<7)+(Ox<<8)+(Ox<<24)>>>0;return mx(Lx,Ox,[36])}(Ox)}`;
      return mx(wx, yx, [xx, Kx]), Kx
    }

    function xH(xx) {
      const Hx = mx(Rx, kx, [xx]);
      return null === Hx ? xx : Hx[1]
    }
    var HH = Ox(2687);
    const OH = Function.prototype.toString,
      rH = Object.getOwnPropertyDescriptor,
      KH = RegExp.prototype.exec,
      hH = Object.prototype.hasOwnProperty,
      cH = Set.prototype.has,
      JH = WeakMap.prototype.get,
      tH = WeakMap.prototype.set,
      SH = Reflect.get,
      DH = Object.getPrototypeOf,
      oH = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function iH(xx, Hx, Ox) {
      return {
        code: xx,
        holder: Hx,
        key: Ox,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Ox}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function XH() {
      return oH
    }
    const IH = oH?.Instance.prototype,
      jH = oH?.Memory.prototype;

    function NH() {
      return jH
    }
    let AH, fH;
    try {
      const xx = globalThis.crypto,
        Hx = xx?.subtle;
      AH = xx ? DH(xx) : void 0, fH = Hx ? DH(Hx) : void 0
    } catch {}

    function TH(xx, Hx) {
      for (let Ox = xx; void 0 !== Ox && null !== Ox; Ox = DH(Ox)) {
        const xx = rH(Ox, Hx);
        if (xx) return xx
      }
    }
    const aH = [iH("in", XH, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), iH("is", XH, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), iH("co", XH, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), iH("cs", XH, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), iH("mo", XH, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), iH("it", XH, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), iH("me", XH, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), iH("ex", (function() {
      return IH
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), iH("bu", NH, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), iH("gr", NH, "grow", {
      tier: "punished"
    }), iH("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), iH("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), iH("su", (function() {
      return AH
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), iH("dg", (function() {
      return fH
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function PH(xx) {
      let Hx;
      try {
        const Ox = SH(globalThis, xx);
        Hx = "function" === typeof Ox ? Ox.prototype : void 0
      } catch {}
      return () => Hx
    }

    function zH(xx, Hx, Ox) {
      return Ox.map((Ox => iH(xx, Hx, Ox)))
    }
    const WH = iH("rx", PH("HTMLCanvasElement"), "getContext"),
      YH = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      FH = {
        webgpu: [...zH("gd", PH("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...zH("gq", PH("GPUQueue"), ["submit", "writeBuffer"]), ...zH("ge", PH("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...zH("gp", PH("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), WH],
        webgl: [...zH("g2", PH("WebGL2RenderingContext"), [...YH, "drawArraysInstanced", "drawElementsInstanced"]), WH],
        webgl1: [...zH("g1", PH("WebGLRenderingContext"), YH), WH]
      };
    let uH = [];
    const dH = new WeakMap;

    function GH(xx, Hx) {
      const Ox = nx();
      try {
        mx(tH, dH, [xx, Hx])
      } finally {
        lx(Ox)
      }
    }

    function bH(xx) {
      try {
        const Hx = JO(xx),
          Ox = mx(JH, dH, [Hx]);
        return xO(Ox, xx) ? MH(xx, !0) : `${MH(xx,!1)}${vx(Ox??Hx)}`
      } catch {
        return `${MH(xx,!1)}${vx(void 0)}`
      }
    }

    function MH(xx, Hx) {
      let {
        code: Ox,
        key: rx
      } = xx;
      return `wh:${Ox}${Hx?"-dbg":""}:${rx}`
    }

    function QH(xx) {
      return Object.values(FH).flatMap((Hx => Hx.map((Hx => MH(Hx, xx)))))
    }
    const mH = new Set(QH(!0)),
      sH = new Set([...QH(!1), ...mH]),
      nH = MH(WH, !1);

    function lH(xx) {
      uH = FH[xx]
    }

    function eH(xx) {
      const Hx = nx();
      try {
        return pH(xx) || pH(xH(xx))
      } finally {
        lx(Hx)
      }
    }

    function pH(xx) {
      return mx(cH, sH, [xx])
    }

    function EH(xx) {
      return new Set(aH.filter((Hx => Hx.tier === xx)).map((xx => `wh:${xx.code}`)))
    }
    const RH = EH("punished"),
      UH = !1,
      qH = new Set(HH.e),
      LH = EH("weighted");

    function VH(xx) {
      const Hx = nx();
      try {
        return BH(xH(xx))
      } finally {
        lx(Hx)
      }
    }

    function wH(xx) {
      const Hx = nx();
      try {
        return xH(xx)
      } finally {
        lx(Hx)
      }
    }

    function BH(xx) {
      return mx(cH, LH, [xx])
    }

    function ZH(xx) {
      const Hx = nx();
      try {
        return gH(xx)
      } finally {
        lx(Hx)
      }
    }

    function gH(xx) {
      return mx(cH, qH, [xx])
    }

    function CH(xx) {
      return "wb" === xx || mx(cH, RH, [xx])
    }

    function kH(xx) {
      const Hx = nx();
      try {
        return CH(xx) || gH(xx)
      } finally {
        lx(Hx)
      }
    }

    function yH(xx) {
      const Hx = nx();
      try {
        return "wb" === xx || UH && CH(xx)
      } finally {
        lx(Hx)
      }
    }

    function vH(xx, Hx) {
      let {
        isGetter: Ox
      } = Hx;
      const rx = rH(xx, Ox ? "get" : "value");
      return void 0 === rx ? void 0 : rx.value
    }

    function xO(xx, Hx) {
      let {
        isConstructor: Ox,
        native: rx
      } = Hx;
      return "function" === typeof xx && (!(!Ox && mx(hH, xx, ["prototype"])) && null !== mx(KH, rx, [mx(OH, xx, [])]))
    }

    function HO(xx, Hx) {
      return xO(xx, iH("", (() => {}), Hx, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let OO = null,
      rO = !1;

    function KO() {
      try {
        return globalThis.WebAssembly === oH
      } catch {
        return !1
      }
    }

    function hO(xx) {
      try {
        return function(xx) {
          const {
            holder: Hx,
            key: Ox,
            onNamespace: rx,
            inSecureContext: Kx
          } = xx, hx = Hx(), cx = TH(hx, Ox);
          if (!cx) return !(Kx && !0 === globalThis.isSecureContext);
          const Jx = vH(cx, xx);
          if (!xO(Jx, xx)) return !1;
          if (rx) {
            const Hx = globalThis.WebAssembly;
            if (Hx !== hx && null !== Hx && ("object" === typeof Hx || "function" === typeof Hx)) {
              const rx = SH(Hx, Ox);
              return rx === Jx || void 0 === rx || xO(rx, xx)
            }
          }
          return !0
        }(xx)
      } catch {
        return !1
      }
    }

    function cO(xx) {
      const Hx = `wh:${xx.code}`;
      if ("punished" === xx.tier) return Hx;
      try {
        return `${Hx}${vx(JO(xx))}`
      } catch {
        return `${Hx}${vx(void 0)}`
      }
    }

    function JO(xx) {
      const Hx = TH(xx.holder(), xx.key),
        Ox = void 0 === Hx ? void 0 : vH(Hx, xx);
      return xx.onNamespace && !KO() && xO(Ox, xx) ? SH(globalThis.WebAssembly, xx.key) : Ox
    }

    function tO(xx) {
      if (CH(xx)) return 5;
      const Hx = xH(xx);
      return BH(Hx) ? 4 : gH(xx) ? 3 : pH(Hx) ? function(xx) {
        return mx(cH, mH, [xx])
      }(Hx) ? -1 : Hx === nH ? 0 : 1 : 2
    }

    function SO() {
      const xx = function() {
        const xx = sx();
        return Wx === fx || Wx === Tx ? (mx = Qx, Mx = Gx) : mx = cx, xx
      }();
      try {
        if (null === OO || !CH(OO)) {
          const xx = function() {
            if (void 0 === oH) return null;
            let xx = KO() ? null : "wh:wa";
            const Hx = Hx => {
              null !== Hx && (null === xx || tO(Hx) > tO(xx)) && (xx = Hx)
            };
            for (let Ox = 0; Ox < aH.length; Ox++) {
              const xx = aH[Ox];
              void 0 === xx || hO(xx) || Hx(cO(xx))
            }
            Hx((0, HH.p)());
            for (let Ox = 0; Ox < uH.length; Ox++) {
              const xx = uH[Ox];
              void 0 === xx || hO(xx) || Hx(bH(xx))
            }
            return xx
          }();
          (null === OO || null !== xx && tO(xx) > tO(OO)) && (OO = xx)
        }
      } finally {
        lx(xx)
      }
    }

    function DO() {
      rO = !0
    }

    function oO() {
      if (rO) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && SO(), null !== OO) return OO;
      if (void 0 === oH) return "wn:unsupported";
      const xx = (0, rx.p)();
      return null === xx ? null : `wn:${xx}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);