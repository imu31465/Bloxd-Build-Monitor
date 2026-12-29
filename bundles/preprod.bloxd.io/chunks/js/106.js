export const id = 106;
export const ids = [106];
export const modules = {
  8340: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => JC,
      c: () => eC,
      e: () => Be,
      h: () => Me,
      k: () => QC,
      m: () => KC,
      o: () => se
    });
    var Xk = Ck(3568);
    const Sk = Function.prototype.toString,
      Tk = RegExp.prototype.exec,
      wk = Reflect.apply,
      ik = Function.prototype.call,
      Gk = Function.prototype.apply,
      Vk = Function.prototype.bind,
      Yk = Object.defineProperty,
      dk = Uint8Array;
    let uk, Kk;
    try {
      uk = globalThis.crypto, Kk = void 0 === uk || null === uk ? void 0 : uk.getRandomValues
    } catch {}
    const Qk = "bloxdBindApply";
    let Jk;
    try {
      const kk = ik;
      Yk(kk, Qk, {
        __proto__: null,
        value: Vk,
        configurable: !0
      });
      try {
        Jk = kk[Qk](Gk)
      } finally {
        delete kk[Qk]
      }
    } catch {}
    const Pk = 16,
      xk = 256,
      ck = 0,
      Ak = 1,
      yk = 2,
      Uk = 3;
    let Rk, lk = ck,
      pk = wk,
      nk = 0;

    function fk(kk, ek) {
      return kk === `function ${ek}() { [native code] }` || kk === `function ${ek}() {\n    [native code]\n}`
    }
    const Zk = 0,
      ak = 1,
      qk = 2;
    let bk = Zk;

    function rk(kk, ek, Ck) {
      if (bk === qk && lk === Ak && ! function() {
          const kk = Rk;
          return nk >= xk && (pk(Kk, uk, [kk]), nk = 0), kk[nk++] < 256 / Pk
        }()) return function(kk, ek, Ck) {
        return pk(kk, ek, Ck ?? 0)
      }(...arguments);
      if (bk === Zk || lk === yk) return wk(kk, ek, Ck);
      let Xk;
      bk = Zk;
      try {
        lk === ck && (lk = Uk, lk = function() {
          const kk = wk(Sk, wk, []);
          if (fk(kk, "apply")) return yk;
          if (null === wk(Tk, /\(\.\.\.arguments\)/, [kk]) && null === wk(Tk, /^function\s*\(\.\.\.[\w$]+\)/, [kk])) return yk;
          if ("function" !== typeof Jk || "function" !== typeof ik || "function" !== typeof Gk || "function" !== typeof Vk || "function" !== typeof Yk || "function" !== typeof Kk || "function" !== typeof dk || !fk(wk(Sk, ik, []), "call") || !fk(wk(Sk, Gk, []), "apply") || !fk(wk(Sk, Vk, []), "bind") || !fk(wk(Sk, Yk, []), "defineProperty") || !fk(wk(Sk, Kk, []), "getRandomValues") || !fk(wk(Sk, dk, []), "Uint8Array")) return yk;
          const ek = Jk,
            Ck = {},
            Xk = function(kk) {
              return this === Ck && kk === Ck
            };
          try {
            if (!0 !== ek(Xk, Ck, [Ck])) return yk;
            const kk = new dk(xk);
            ek(Kk, uk, [kk]), Rk = kk
          } catch {
            return yk
          }
          return pk = ek, Ak
        }()), Xk = wk(kk, ek, Ck)
      } catch (Qk) {
        throw lk = yk, Qk
      }
      return bk = qk, Xk
    }
    let Mk = wk;

    function jk() {
      return (Mk === wk ? 0 : 3) + bk
    }

    function Lk() {
      const kk = jk();
      return Mk = wk, kk
    }

    function zk(kk) {
      Mk = kk >= 3 ? rk : wk, bk = kk % 3
    }
    const hk = Function.prototype.toString,
      Dk = Object.getOwnPropertyDescriptor,
      Ek = Object.prototype.hasOwnProperty,
      sk = RegExp.prototype.exec,
      Ik = TextEncoder.prototype.encodeInto,
      tk = String.prototype.startsWith,
      Wk = Number.prototype.toString,
      Hk = WeakMap.prototype.get,
      vk = WeakMap.prototype.set,
      mk = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Ok = new TextEncoder,
      gk = new Uint8Array(1024),
      Nk = 9999999,
      Bk = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Fk = new WeakMap;

    function ke(kk) {
      if ("function" !== typeof kk) return "#a0.0";
      const ek = Mk(Hk, Fk, [kk]);
      if (void 0 !== ek) return ek;
      const Ck = Mk(hk, kk, []),
        Xk = Ck.length > Nk ? Nk : Ck.length,
        Sk = `#${function(kk,ek){const Ck=Mk(sk,mk,[ek]);if(null===Ck)return"s";const Xk=Ck[1];if("ProxyObject"===Xk)return"p";if(""!==Xk)return Mk(tk,Xk,["bound "])?"b":"n";try{const ek=Dk(kk,"name"),Ck=void 0!==ek&&Mk(Ek,ek,["value"])?ek.value:void 0;return"string"===typeof Ck&&Mk(tk,Ck,["bound "])?"b":"p"}catch{return"p"}}(kk,Ck)}${Xk}.${function(kk){const{written:ek}=Mk(Ik,Ok,[kk,gk]);let Ck=2166136261;for(let Xk=0;Xk<ek;Xk++)Ck=(Ck^gk[Xk])>>>0,Ck=Ck+(Ck<<1)+(Ck<<4)+(Ck<<7)+(Ck<<8)+(Ck<<24)>>>0;return Mk(Wk,Ck,[36])}(Ck)}`;
      return Mk(vk, Fk, [kk, Sk]), Sk
    }
    var ee = Ck(3589);

    function Ce(kk, ek) {
      return "load" === ek ? `wb:${kk}` : `wb:${kk}:${ek}`
    }

    function Xe(kk) {
      if (kk.length < 2 || "w" !== kk[0] || "b" !== kk[1]) return null;
      if (2 === kk.length) return "load";
      if (3 === kk.length || ":" !== kk[2]) return null;
      let ek = 3;
      for (; ek < kk.length && ":" !== kk[ek];) ek++;
      return ek === kk.length ? "load" : Se(kk, ek + 1, "ahead") ? "ahead" : Se(kk, ek + 1, "reload") ? "reload" : "optional"
    }

    function Se(kk, ek, Ck) {
      if (kk.length - ek !== Ck.length) return !1;
      for (let Xk = 0; Xk < Ck.length; Xk++)
        if (kk[ek + Xk] !== Ck[Xk]) return !1;
      return !0
    }

    function oe(kk) {
      return "load" === Xe(kk)
    }
    const Te = Function.prototype.toString,
      we = Object.getOwnPropertyDescriptor,
      ie = RegExp.prototype.exec,
      Ge = Object.prototype.hasOwnProperty,
      Ve = Set.prototype.has,
      Ye = WeakMap.prototype.get,
      de = WeakMap.prototype.set,
      ue = Reflect.get,
      Ke = Object.getPrototypeOf,
      Qe = Date.now,
      Je = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Pe(kk, ek, Ck) {
      return {
        code: kk,
        holder: ek,
        key: Ck,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Ck}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function xe() {
      return Je
    }
    const ce = Je?.Instance.prototype,
      Ae = Je?.Memory.prototype;

    function ye() {
      return Ae
    }
    let Ue, Re;
    try {
      const kk = globalThis.crypto,
        ek = kk?.subtle;
      Ue = kk ? Ke(kk) : void 0, Re = ek ? Ke(ek) : void 0
    } catch {}

    function le(kk, ek) {
      for (let Ck = kk; void 0 !== Ck && null !== Ck; Ck = Ke(Ck)) {
        const kk = we(Ck, ek);
        if (kk) return kk
      }
    }
    const pe = [Pe("in", xe, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Pe("is", xe, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Pe("co", xe, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Pe("cs", xe, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Pe("mo", xe, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Pe("it", xe, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Pe("me", xe, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Pe("ex", (function() {
      return ce
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Pe("bu", ye, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Pe("gr", ye, "grow", {
      tier: "punished"
    }), Pe("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Pe("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Pe("su", (function() {
      return Ue
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Pe("dg", (function() {
      return Re
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function ne(kk) {
      let ek;
      try {
        const Ck = ue(globalThis, kk);
        ek = "function" === typeof Ck ? Ck.prototype : void 0
      } catch {}
      return () => ek
    }

    function fe(kk, ek, Ck) {
      return Ck.map((Ck => Pe(kk, ek, Ck)))
    }
    const Ze = Pe("rx", ne("HTMLCanvasElement"), "getContext"),
      ae = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      qe = {
        webgpu: [...fe("gd", ne("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...fe("gq", ne("GPUQueue"), ["submit", "writeBuffer"]), ...fe("ge", ne("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...fe("gp", ne("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Ze],
        webgl: [...fe("g2", ne("WebGL2RenderingContext"), [...ae, "drawArraysInstanced", "drawElementsInstanced"]), Ze],
        webgl1: [...fe("g1", ne("WebGLRenderingContext"), ae), Ze]
      };
    let be = [];
    const re = new WeakMap;

    function Me(kk, ek) {
      const Ck = Lk();
      try {
        Mk(de, re, [kk, ek])
      } finally {
        zk(Ck)
      }
    }

    function je(kk) {
      try {
        const ek = dC(kk),
          Ck = Mk(Ye, re, [ek]);
        return kC(Ck, kk) ? Le(kk, !0) : `${Le(kk,!1)}${ke(Ck??ek)}`
      } catch {
        return `${Le(kk,!1)}${ke(void 0)}`
      }
    }

    function Le(kk, ek) {
      let {
        code: Ck,
        key: Xk
      } = kk;
      return `wh:${Ck}${ek?"-dbg":""}:${Xk}`
    }

    function ze(kk) {
      return Object.values(qe).flatMap((ek => ek.map((ek => Le(ek, kk)))))
    }
    const he = new Set(ze(!0)),
      De = new Set([...ze(!1), ...he]),
      Ee = Le(Ze, !1);

    function se(kk) {
      be = qe[kk]
    }

    function Ie(kk) {
      return Mk(Ve, De, [kk])
    }

    function te(kk) {
      return new Set(pe.filter((ek => ek.tier === kk)).map((kk => `wh:${kk.code}`)))
    }
    const We = te("punished"),
      He = !1,
      ve = new Set(ee.e),
      me = te("weighted");

    function Oe(kk) {
      return Mk(Ve, me, [kk])
    }

    function ge(kk) {
      return Mk(Ve, ve, [kk])
    }

    function Ne(kk) {
      return oe(kk) || Mk(Ve, We, [kk])
    }

    function Be(kk) {
      const ek = Lk();
      try {
        return oe(kk) || He && Ne(kk)
      } finally {
        zk(ek)
      }
    }

    function Fe(kk, ek) {
      let {
        isGetter: Ck
      } = ek;
      const Xk = we(kk, Ck ? "get" : "value");
      return void 0 === Xk ? void 0 : Xk.value
    }

    function kC(kk, ek) {
      let {
        isConstructor: Ck,
        native: Xk
      } = ek;
      return "function" === typeof kk && (!(!Ck && Mk(Ge, kk, ["prototype"])) && null !== Mk(ie, Xk, [Mk(Te, kk, [])]))
    }

    function eC(kk, ek) {
      return kC(kk, Pe("", (() => {}), ek, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let CC = null,
      XC = null;
    const SC = {
      __proto__: null
    };
    let oC = 0,
      TC = null;
    const wC = 24,
      iC = 2e4;

    function GC() {
      try {
        return globalThis.WebAssembly === Je
      } catch {
        return !1
      }
    }

    function VC(kk) {
      try {
        return function(kk) {
          const {
            holder: ek,
            key: Ck,
            onNamespace: Xk,
            inSecureContext: Sk
          } = kk, Tk = ek(), wk = le(Tk, Ck);
          if (!wk) return !(Sk && !0 === globalThis.isSecureContext);
          const ik = Fe(wk, kk);
          if (!kC(ik, kk)) return !1;
          if (Xk) {
            const ek = globalThis.WebAssembly;
            if (ek !== Tk && null !== ek && ("object" === typeof ek || "function" === typeof ek)) {
              const Xk = ue(ek, Ck);
              return Xk === ik || void 0 === Xk || kC(Xk, kk)
            }
          }
          return !0
        }(kk)
      } catch {
        return !1
      }
    }

    function YC(kk) {
      const ek = `wh:${kk.code}`;
      if ("punished" === kk.tier) return ek;
      try {
        return `${ek}${ke(dC(kk))}`
      } catch {
        return `${ek}${ke(void 0)}`
      }
    }

    function dC(kk) {
      const ek = le(kk.holder(), kk.key),
        Ck = void 0 === ek ? void 0 : Fe(ek, kk);
      return kk.onNamespace && !GC() && kC(Ck, kk) ? ue(globalThis.WebAssembly, kk.key) : Ck
    }

    function uC(kk) {
      if (Ne(kk)) return 5;
      const ek = function(kk) {
        const ek = Mk(sk, Bk, [kk]);
        return null === ek ? kk : ek[1]
      }(kk);
      return Oe(ek) ? 4 : ge(kk) ? 3 : Ie(ek) ? function(kk) {
        return Mk(Ve, he, [kk])
      }(ek) ? -1 : ek === Ee ? 0 : 1 : 2
    }

    function KC() {
      const kk = function() {
        const kk = jk();
        return lk === ck || lk === Ak ? (Mk = rk, bk = ak) : Mk = wk, kk
      }();
      try {
        if (null === CC || !Ne(CC)) {
          const kk = function() {
            if (void 0 === Je) return null;
            let kk = GC() ? null : "wh:wa";
            const ek = ek => {
              null !== ek && (null === kk || uC(ek) > uC(kk)) && (kk = ek)
            };
            for (let Ck = 0; Ck < pe.length; Ck++) {
              const kk = pe[Ck];
              void 0 === kk || VC(kk) || ek(YC(kk))
            }
            ek((0, ee.r)());
            for (let Ck = 0; Ck < be.length; Ck++) {
              const kk = be[Ck];
              void 0 === kk || VC(kk) || ek(je(kk))
            }
            return kk
          }();
          (null === CC || null !== kk && uC(kk) > uC(CC)) && (CC = kk)
        }
      } finally {
        zk(kk)
      }
    }

    function QC(kk, ek) {
      if ("load" === ek) return void(XC ??= Ce(kk, ek));
      const Ck = Ce(kk, ek);
      for (let Xk = 0; Xk < oC; Xk++)
        if (SC[Xk] === Ck) return;
      oC < wC && (SC[oC++] = Ck)
    }

    function JC() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== XC) return XC;
      if (kk && KC(), null !== CC) return CC;
      if (void 0 === Je) return "wn:unsupported";
      const ek = (0, Xk.l)();
      return null === ek ? function(kk) {
        if (0 === oC) return null;
        if (kk || null === TC) {
          let kk = 0;
          try {
            kk = (Qe() / iC | 0) % oC
          } catch {}
          TC = SC[kk] ?? SC[0]
        }
        return TC
      }(kk) : `wn:${ek}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);