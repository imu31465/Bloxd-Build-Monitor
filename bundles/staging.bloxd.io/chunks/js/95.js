export const id = 95;
export const ids = [95];
export const modules = {
  5943: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => AL,
      f: () => Nt,
      g: () => VL,
      j: () => Lt,
      n: () => mL,
      r: () => zL,
      t: () => WL,
      v: () => XL,
      z: () => EL,
      C: () => Rt,
      D: () => St,
      E: () => ML,
      F: () => JL
    });
    var pr = tr(2622);
    const sr = Function.prototype.toString,
      Kr = RegExp.prototype.exec,
      Cr = Reflect.apply,
      br = Function.prototype.call,
      kr = Function.prototype.apply,
      Sr = Function.prototype.bind,
      Rr = Object.defineProperty,
      Nr = Uint8Array;
    let yr, qr;
    try {
      yr = globalThis.crypto, qr = void 0 === yr || null === yr ? void 0 : yr.getRandomValues
    } catch {}
    const Br = "bloxdBindApply";
    let ar;
    try {
      const rr = br;
      Rr(rr, Br, {
        __proto__: null,
        value: Sr,
        configurable: !0
      });
      try {
        ar = rr[Br](kr)
      } finally {
        delete rr[Br]
      }
    } catch {}
    const er = 16,
      Zr = 256,
      vr = 0,
      wr = 1,
      xr = 2,
      jr = 3;
    let gr, cr = vr,
      lr = Cr,
      fr = 0;

    function ur(rr, Lr) {
      return rr === `function ${Lr}() { [native code] }` || rr === `function ${Lr}() {\n    [native code]\n}`
    }
    const Hr = 0,
      Er = 1,
      Yr = 2;
    let Fr = Hr;

    function ir(rr, Lr, tr) {
      if (Fr === Yr && cr === wr && ! function() {
          const rr = gr;
          return fr >= Zr && (lr(qr, yr, [rr]), fr = 0), rr[fr++] < 256 / er
        }()) return function(rr, Lr, tr) {
        return lr(rr, Lr, tr ?? 0)
      }(...arguments);
      if (Fr === Hr || cr === xr) return Cr(rr, Lr, tr);
      let pr;
      Fr = Hr;
      try {
        cr === vr && (cr = jr, cr = function() {
          const rr = Cr(sr, Cr, []);
          if (ur(rr, "apply")) return xr;
          if (null === Cr(Kr, /\(\.\.\.arguments\)/, [rr]) && null === Cr(Kr, /^function\s*\(\.\.\.[\w$]+\)/, [rr])) return xr;
          if ("function" !== typeof ar || "function" !== typeof br || "function" !== typeof kr || "function" !== typeof Sr || "function" !== typeof Rr || "function" !== typeof qr || "function" !== typeof Nr || !ur(Cr(sr, br, []), "call") || !ur(Cr(sr, kr, []), "apply") || !ur(Cr(sr, Sr, []), "bind") || !ur(Cr(sr, Rr, []), "defineProperty") || !ur(Cr(sr, qr, []), "getRandomValues") || !ur(Cr(sr, Nr, []), "Uint8Array")) return xr;
          const Lr = ar,
            tr = {},
            pr = function(rr) {
              return this === tr && rr === tr
            };
          try {
            if (!0 !== Lr(pr, tr, [tr])) return xr;
            const rr = new Nr(Zr);
            Lr(qr, yr, [rr]), gr = rr
          } catch {
            return xr
          }
          return lr = Lr, wr
        }()), pr = Cr(rr, Lr, tr)
      } catch (Br) {
        throw cr = xr, Br
      }
      return Fr = Yr, pr
    }
    let nr = Cr;

    function Dr() {
      return (nr === Cr ? 0 : 3) + Fr
    }

    function Tr() {
      const rr = Dr();
      return nr = Cr, rr
    }

    function Jr(rr) {
      nr = rr >= 3 ? ir : Cr, Fr = rr % 3
    }
    const Wr = Function.prototype.toString,
      Pr = Object.getOwnPropertyDescriptor,
      or = Object.prototype.hasOwnProperty,
      Or = RegExp.prototype.exec,
      Ar = TextEncoder.prototype.encodeInto,
      dr = String.prototype.startsWith,
      Ir = Number.prototype.toString,
      Xr = WeakMap.prototype.get,
      Mr = WeakMap.prototype.set,
      hr = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      mr = new TextEncoder,
      Gr = new Uint8Array(1024),
      Qr = 9999999,
      Vr = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      zr = new WeakMap;

    function Ur(rr) {
      if ("function" !== typeof rr) return "#a0.0";
      const Lr = nr(Xr, zr, [rr]);
      if (void 0 !== Lr) return Lr;
      const tr = nr(Wr, rr, []),
        pr = tr.length > Qr ? Qr : tr.length,
        sr = `#${function(rr,Lr){const tr=nr(Or,hr,[Lr]);if(null===tr)return"s";const pr=tr[1];if("ProxyObject"===pr)return"p";if(""!==pr)return nr(dr,pr,["bound "])?"b":"n";try{const Lr=Pr(rr,"name"),tr=void 0!==Lr&&nr(or,Lr,["value"])?Lr.value:void 0;return"string"===typeof tr&&nr(dr,tr,["bound "])?"b":"p"}catch{return"p"}}(rr,tr)}${pr}.${function(rr){const{written:Lr}=nr(Ar,mr,[rr,Gr]);let tr=2166136261;for(let pr=0;pr<Lr;pr++)tr=(tr^Gr[pr])>>>0,tr=tr+(tr<<1)+(tr<<4)+(tr<<7)+(tr<<8)+(tr<<24)>>>0;return nr(Ir,tr,[36])}(tr)}`;
      return nr(Mr, zr, [rr, sr]), sr
    }

    function rL(rr) {
      const Lr = nr(Or, Vr, [rr]);
      return null === Lr ? rr : Lr[1]
    }
    var LL = tr(2636);
    const tL = Function.prototype.toString,
      pL = Object.getOwnPropertyDescriptor,
      sL = RegExp.prototype.exec,
      KL = Object.prototype.hasOwnProperty,
      CL = Set.prototype.has,
      bL = WeakMap.prototype.get,
      kL = WeakMap.prototype.set,
      SL = Reflect.get,
      RL = Object.getPrototypeOf,
      NL = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function yL(rr, Lr, tr) {
      return {
        code: rr,
        holder: Lr,
        key: tr,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${tr}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function qL() {
      return NL
    }
    const BL = NL?.Instance.prototype,
      aL = NL?.Memory.prototype;

    function eL() {
      return aL
    }
    let ZL, vL;
    try {
      const rr = globalThis.crypto,
        Lr = rr?.subtle;
      ZL = rr ? RL(rr) : void 0, vL = Lr ? RL(Lr) : void 0
    } catch {}

    function wL(rr, Lr) {
      for (let tr = rr; void 0 !== tr && null !== tr; tr = RL(tr)) {
        const rr = pL(tr, Lr);
        if (rr) return rr
      }
    }
    const xL = [yL("in", qL, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), yL("is", qL, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), yL("co", qL, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), yL("cs", qL, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), yL("mo", qL, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), yL("it", qL, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), yL("me", qL, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), yL("ex", (function() {
      return BL
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), yL("bu", eL, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), yL("gr", eL, "grow", {
      tier: "punished"
    }), yL("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), yL("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), yL("su", (function() {
      return ZL
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), yL("dg", (function() {
      return vL
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function jL(rr) {
      let Lr;
      try {
        const tr = SL(globalThis, rr);
        Lr = "function" === typeof tr ? tr.prototype : void 0
      } catch {}
      return () => Lr
    }

    function gL(rr, Lr, tr) {
      return tr.map((tr => yL(rr, Lr, tr)))
    }
    const cL = yL("rx", jL("HTMLCanvasElement"), "getContext"),
      lL = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      fL = {
        webgpu: [...gL("gd", jL("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...gL("gq", jL("GPUQueue"), ["submit", "writeBuffer"]), ...gL("ge", jL("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...gL("gp", jL("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), cL],
        webgl: [...gL("g2", jL("WebGL2RenderingContext"), [...lL, "drawArraysInstanced", "drawElementsInstanced"]), cL],
        webgl1: [...gL("g1", jL("WebGLRenderingContext"), lL), cL]
      };
    let uL = [];
    const HL = new WeakMap;

    function EL(rr, Lr) {
      const tr = Tr();
      try {
        nr(kL, HL, [rr, Lr])
      } finally {
        Jr(tr)
      }
    }

    function YL(rr) {
      try {
        const Lr = bt(rr),
          tr = nr(bL, HL, [Lr]);
        return rt(tr, rr) ? FL(rr, !0) : `${FL(rr,!1)}${Ur(tr??Lr)}`
      } catch {
        return `${FL(rr,!1)}${Ur(void 0)}`
      }
    }

    function FL(rr, Lr) {
      let {
        code: tr,
        key: pr
      } = rr;
      return `wh:${tr}${Lr?"-dbg":""}:${pr}`
    }

    function iL(rr) {
      return Object.values(fL).flatMap((Lr => Lr.map((Lr => FL(Lr, rr)))))
    }
    const nL = new Set(iL(!0)),
      DL = new Set([...iL(!1), ...nL]),
      TL = FL(cL, !1);

    function JL(rr) {
      uL = fL[rr]
    }

    function WL(rr) {
      const Lr = Tr();
      try {
        return PL(rr) || PL(rL(rr))
      } finally {
        Jr(Lr)
      }
    }

    function PL(rr) {
      return nr(CL, DL, [rr])
    }

    function oL(rr) {
      return new Set(xL.filter((Lr => Lr.tier === rr)).map((rr => `wh:${rr.code}`)))
    }
    const OL = oL("punished"),
      AL = !1,
      dL = new Set(LL.d),
      IL = oL("weighted");

    function XL(rr) {
      const Lr = Tr();
      try {
        return hL(rL(rr))
      } finally {
        Jr(Lr)
      }
    }

    function ML(rr) {
      const Lr = Tr();
      try {
        return rL(rr)
      } finally {
        Jr(Lr)
      }
    }

    function hL(rr) {
      return nr(CL, IL, [rr])
    }

    function mL(rr) {
      const Lr = Tr();
      try {
        return GL(rr)
      } finally {
        Jr(Lr)
      }
    }

    function GL(rr) {
      return nr(CL, dL, [rr])
    }

    function QL(rr) {
      return "wb" === rr || nr(CL, OL, [rr])
    }

    function VL(rr) {
      const Lr = Tr();
      try {
        return QL(rr) || GL(rr)
      } finally {
        Jr(Lr)
      }
    }

    function zL(rr) {
      const Lr = Tr();
      try {
        return "wb" === rr || AL && QL(rr)
      } finally {
        Jr(Lr)
      }
    }

    function UL(rr, Lr) {
      let {
        isGetter: tr
      } = Lr;
      const pr = pL(rr, tr ? "get" : "value");
      return void 0 === pr ? void 0 : pr.value
    }

    function rt(rr, Lr) {
      let {
        isConstructor: tr,
        native: pr
      } = Lr;
      return "function" === typeof rr && (!(!tr && nr(KL, rr, ["prototype"])) && null !== nr(sL, pr, [nr(tL, rr, [])]))
    }

    function Lt(rr, Lr) {
      return rt(rr, yL("", (() => {}), Lr, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let tt = null,
      pt = !1;

    function st() {
      try {
        return globalThis.WebAssembly === NL
      } catch {
        return !1
      }
    }

    function Kt(rr) {
      try {
        return function(rr) {
          const {
            holder: Lr,
            key: tr,
            onNamespace: pr,
            inSecureContext: sr
          } = rr, Kr = Lr(), Cr = wL(Kr, tr);
          if (!Cr) return !(sr && !0 === globalThis.isSecureContext);
          const br = UL(Cr, rr);
          if (!rt(br, rr)) return !1;
          if (pr) {
            const Lr = globalThis.WebAssembly;
            if (Lr !== Kr && null !== Lr && ("object" === typeof Lr || "function" === typeof Lr)) {
              const pr = SL(Lr, tr);
              return pr === br || void 0 === pr || rt(pr, rr)
            }
          }
          return !0
        }(rr)
      } catch {
        return !1
      }
    }

    function Ct(rr) {
      const Lr = `wh:${rr.code}`;
      if ("punished" === rr.tier) return Lr;
      try {
        return `${Lr}${Ur(bt(rr))}`
      } catch {
        return `${Lr}${Ur(void 0)}`
      }
    }

    function bt(rr) {
      const Lr = wL(rr.holder(), rr.key),
        tr = void 0 === Lr ? void 0 : UL(Lr, rr);
      return rr.onNamespace && !st() && rt(tr, rr) ? SL(globalThis.WebAssembly, rr.key) : tr
    }

    function kt(rr) {
      if (QL(rr)) return 5;
      const Lr = rL(rr);
      return hL(Lr) ? 4 : GL(rr) ? 3 : PL(Lr) ? function(rr) {
        return nr(CL, nL, [rr])
      }(Lr) ? -1 : Lr === TL ? 0 : 1 : 2
    }

    function St() {
      const rr = function() {
        const rr = Dr();
        return cr === vr || cr === wr ? (nr = ir, Fr = Er) : nr = Cr, rr
      }();
      try {
        if (null === tt || !QL(tt)) {
          const rr = function() {
            if (void 0 === NL) return null;
            let rr = st() ? null : "wh:wa";
            const Lr = Lr => {
              null !== Lr && (null === rr || kt(Lr) > kt(rr)) && (rr = Lr)
            };
            for (let tr = 0; tr < xL.length; tr++) {
              const rr = xL[tr];
              void 0 === rr || Kt(rr) || Lr(Ct(rr))
            }
            Lr((0, LL.o)());
            for (let tr = 0; tr < uL.length; tr++) {
              const rr = uL[tr];
              void 0 === rr || Kt(rr) || Lr(YL(rr))
            }
            return rr
          }();
          (null === tt || null !== rr && kt(rr) > kt(tt)) && (tt = rr)
        }
      } finally {
        Jr(rr)
      }
    }

    function Rt() {
      pt = !0
    }

    function Nt() {
      if (pt) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && St(), null !== tt) return tt;
      if (void 0 === NL) return "wn:unsupported";
      const rr = (0, pr.s)();
      return null === rr ? null : `wn:${rr}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);