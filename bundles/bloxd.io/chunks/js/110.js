export const id = 110;
export const ids = [110];
export const modules = {
  7623: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dj,
      i: () => Rj,
      j: () => OR,
      l: () => tR,
      o: () => Lj,
      r: () => Gj,
      s: () => iR
    });
    var rk = jk(3369);
    const Yk = Function.prototype.toString,
      Qk = RegExp.prototype.exec,
      wk = Reflect.apply,
      Tk = Function.prototype.call,
      ck = Function.prototype.apply,
      yk = Function.prototype.bind,
      Uk = Object.defineProperty,
      Ak = Uint8Array;
    let Ck, Ek;
    try {
      Ck = globalThis.crypto, Ek = void 0 === Ck || null === Ck ? void 0 : Ck.getRandomValues
    } catch {}
    const Gk = "bloxdBindApply";
    let Lk;
    try {
      const kk = Tk;
      Uk(kk, Gk, {
        __proto__: null,
        value: yk,
        configurable: !0
      });
      try {
        Lk = kk[Gk](ck)
      } finally {
        delete kk[Gk]
      }
    } catch {}
    const Dk = 16,
      bk = 256,
      Bk = 0,
      Ik = 1,
      dk = 2,
      lk = 3;
    let Sk, qk = Bk,
      nk = wk,
      Kk = 0;

    function ak(kk, Rk) {
      return kk === `function ${Rk}() { [native code] }` || kk === `function ${Rk}() {\n    [native code]\n}`
    }
    const pk = 0,
      zk = 1,
      Fk = 2;
    let Hk = pk;

    function Zk(kk, Rk, jk) {
      if (Hk === Fk && qk === Ik && ! function() {
          const kk = Sk;
          return Kk >= bk && (nk(Ek, Ck, [kk]), Kk = 0), kk[Kk++] < 256 / Dk
        }()) return function(kk, Rk, jk) {
        return nk(kk, Rk, jk ?? 0)
      }(...arguments);
      if (Hk === pk || qk === dk) return wk(kk, Rk, jk);
      let rk;
      Hk = pk;
      try {
        qk === Bk && (qk = lk, qk = function() {
          const kk = wk(Yk, wk, []);
          if (ak(kk, "apply")) return dk;
          if (null === wk(Qk, /\(\.\.\.arguments\)/, [kk]) && null === wk(Qk, /^function\s*\(\.\.\.[\w$]+\)/, [kk])) return dk;
          if ("function" !== typeof Lk || "function" !== typeof Tk || "function" !== typeof ck || "function" !== typeof yk || "function" !== typeof Uk || "function" !== typeof Ek || "function" !== typeof Ak || !ak(wk(Yk, Tk, []), "call") || !ak(wk(Yk, ck, []), "apply") || !ak(wk(Yk, yk, []), "bind") || !ak(wk(Yk, Uk, []), "defineProperty") || !ak(wk(Yk, Ek, []), "getRandomValues") || !ak(wk(Yk, Ak, []), "Uint8Array")) return dk;
          const Rk = Lk,
            jk = {},
            rk = function(kk) {
              return this === jk && kk === jk
            };
          try {
            if (!0 !== Rk(rk, jk, [jk])) return dk;
            const kk = new Ak(bk);
            Rk(Ek, Ck, [kk]), Sk = kk
          } catch {
            return dk
          }
          return nk = Rk, Ik
        }()), rk = wk(kk, Rk, jk)
      } catch (Gk) {
        throw qk = dk, Gk
      }
      return Hk = Fk, rk
    }
    let tk = wk;

    function Xk() {
      return (tk === wk ? 0 : 3) + Hk
    }

    function xk() {
      const kk = Xk();
      return tk = wk, kk
    }

    function Jk(kk) {
      tk = kk >= 3 ? Zk : wk, Hk = kk % 3
    }
    const Nk = Function.prototype.toString,
      vk = Object.getOwnPropertyDescriptor,
      fk = Object.prototype.hasOwnProperty,
      ik = RegExp.prototype.exec,
      Vk = TextEncoder.prototype.encodeInto,
      sk = String.prototype.startsWith,
      uk = Number.prototype.toString,
      Pk = WeakMap.prototype.get,
      mk = WeakMap.prototype.set,
      hk = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      gk = new TextEncoder,
      ek = new Uint8Array(1024),
      Wk = 9999999,
      Ok = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Mk = new WeakMap;

    function kR(kk) {
      if ("function" !== typeof kk) return "#a0.0";
      const Rk = tk(Pk, Mk, [kk]);
      if (void 0 !== Rk) return Rk;
      const jk = tk(Nk, kk, []),
        rk = jk.length > Wk ? Wk : jk.length,
        Yk = `#${function(kk,Rk){const jk=tk(ik,hk,[Rk]);if(null===jk)return"s";const rk=jk[1];if("ProxyObject"===rk)return"p";if(""!==rk)return tk(sk,rk,["bound "])?"b":"n";try{const Rk=vk(kk,"name"),jk=void 0!==Rk&&tk(fk,Rk,["value"])?Rk.value:void 0;return"string"===typeof jk&&tk(sk,jk,["bound "])?"b":"p"}catch{return"p"}}(kk,jk)}${rk}.${function(kk){const{written:Rk}=tk(Vk,gk,[kk,ek]);let jk=2166136261;for(let rk=0;rk<Rk;rk++)jk=(jk^ek[rk])>>>0,jk=jk+(jk<<1)+(jk<<4)+(jk<<7)+(jk<<8)+(jk<<24)>>>0;return tk(uk,jk,[36])}(jk)}`;
      return tk(mk, Mk, [kk, Yk]), Yk
    }
    var RR = jk(3390);

    function jR(kk, Rk) {
      return "load" === Rk ? `wb:${kk}` : `wb:${kk}:${Rk}`
    }

    function rR(kk) {
      if (kk.length < 2 || "w" !== kk[0] || "b" !== kk[1]) return null;
      if (2 === kk.length) return "load";
      if (3 === kk.length || ":" !== kk[2]) return null;
      let Rk = 3;
      for (; Rk < kk.length && ":" !== kk[Rk];) Rk++;
      return Rk === kk.length ? "load" : YR(kk, Rk + 1, "ahead") ? "ahead" : YR(kk, Rk + 1, "reload") ? "reload" : "optional"
    }

    function YR(kk, Rk, jk) {
      if (kk.length - Rk !== jk.length) return !1;
      for (let rk = 0; rk < jk.length; rk++)
        if (kk[Rk + rk] !== jk[rk]) return !1;
      return !0
    }

    function QR(kk) {
      return "load" === rR(kk)
    }
    const wR = Function.prototype.toString,
      TR = Object.getOwnPropertyDescriptor,
      cR = RegExp.prototype.exec,
      yR = Object.prototype.hasOwnProperty,
      UR = Set.prototype.has,
      AR = WeakMap.prototype.get,
      CR = WeakMap.prototype.set,
      ER = Reflect.get,
      GR = Object.getPrototypeOf,
      LR = Date.now,
      DR = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function bR(kk, Rk, jk) {
      return {
        code: kk,
        holder: Rk,
        key: jk,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${jk}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function BR() {
      return DR
    }
    const IR = DR?.Instance.prototype,
      dR = DR?.Memory.prototype;

    function lR() {
      return dR
    }
    let SR, qR;
    try {
      const kk = globalThis.crypto,
        Rk = kk?.subtle;
      SR = kk ? GR(kk) : void 0, qR = Rk ? GR(Rk) : void 0
    } catch {}

    function nR(kk, Rk) {
      for (let jk = kk; void 0 !== jk && null !== jk; jk = GR(jk)) {
        const kk = TR(jk, Rk);
        if (kk) return kk
      }
    }
    const KR = [bR("in", BR, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), bR("is", BR, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), bR("co", BR, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), bR("cs", BR, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), bR("mo", BR, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), bR("it", BR, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), bR("me", BR, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), bR("ex", (function() {
      return IR
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), bR("bu", lR, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), bR("gr", lR, "grow", {
      tier: "punished"
    }), bR("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), bR("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), bR("su", (function() {
      return SR
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), bR("dg", (function() {
      return qR
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function aR(kk) {
      let Rk;
      try {
        const jk = ER(globalThis, kk);
        Rk = "function" === typeof jk ? jk.prototype : void 0
      } catch {}
      return () => Rk
    }

    function pR(kk, Rk, jk) {
      return jk.map((jk => bR(kk, Rk, jk)))
    }
    const zR = bR("rx", aR("HTMLCanvasElement"), "getContext"),
      FR = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      HR = {
        webgpu: [...pR("gd", aR("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...pR("gq", aR("GPUQueue"), ["submit", "writeBuffer"]), ...pR("ge", aR("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...pR("gp", aR("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), zR],
        webgl: [...pR("g2", aR("WebGL2RenderingContext"), [...FR, "drawArraysInstanced", "drawElementsInstanced"]), zR],
        webgl1: [...pR("g1", aR("WebGLRenderingContext"), FR), zR]
      };
    let ZR = [];
    const oR = new WeakMap;

    function tR(kk, Rk) {
      const jk = xk();
      try {
        tk(CR, oR, [kk, Rk])
      } finally {
        Jk(jk)
      }
    }

    function XR(kk) {
      try {
        const Rk = Cj(kk),
          jk = tk(AR, oR, [Rk]);
        return kj(jk, kk) ? xR(kk, !0) : `${xR(kk,!1)}${kR(jk??Rk)}`
      } catch {
        return `${xR(kk,!1)}${kR(void 0)}`
      }
    }

    function xR(kk, Rk) {
      let {
        code: jk,
        key: rk
      } = kk;
      return `wh:${jk}${Rk?"-dbg":""}:${rk}`
    }

    function JR(kk) {
      return Object.values(HR).flatMap((Rk => Rk.map((Rk => xR(Rk, kk)))))
    }
    const NR = new Set(JR(!0)),
      vR = new Set([...JR(!1), ...NR]),
      fR = xR(zR, !1);

    function iR(kk) {
      ZR = HR[kk]
    }

    function VR(kk) {
      return tk(UR, vR, [kk])
    }

    function sR(kk) {
      return new Set(KR.filter((Rk => Rk.tier === kk)).map((kk => `wh:${kk.code}`)))
    }
    const uR = sR("punished"),
      PR = !1,
      mR = new Set(RR.b),
      hR = sR("weighted");

    function gR(kk) {
      return tk(UR, hR, [kk])
    }

    function eR(kk) {
      return tk(UR, mR, [kk])
    }

    function WR(kk) {
      return QR(kk) || tk(UR, uR, [kk])
    }

    function OR(kk) {
      const Rk = xk();
      try {
        return QR(kk) || PR && WR(kk)
      } finally {
        Jk(Rk)
      }
    }

    function MR(kk, Rk) {
      let {
        isGetter: jk
      } = Rk;
      const rk = TR(kk, jk ? "get" : "value");
      return void 0 === rk ? void 0 : rk.value
    }

    function kj(kk, Rk) {
      let {
        isConstructor: jk,
        native: rk
      } = Rk;
      return "function" === typeof kk && (!(!jk && tk(yR, kk, ["prototype"])) && null !== tk(cR, rk, [tk(wR, kk, [])]))
    }

    function Rj(kk, Rk) {
      return kj(kk, bR("", (() => {}), Rk, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let jj = null,
      rj = null;
    const Yj = {
      __proto__: null
    };
    let Qj = 0,
      wj = null;
    const Tj = 24,
      cj = 2e4;

    function yj() {
      try {
        return globalThis.WebAssembly === DR
      } catch {
        return !1
      }
    }

    function Uj(kk) {
      try {
        return function(kk) {
          const {
            holder: Rk,
            key: jk,
            onNamespace: rk,
            inSecureContext: Yk
          } = kk, Qk = Rk(), wk = nR(Qk, jk);
          if (!wk) return !(Yk && !0 === globalThis.isSecureContext);
          const Tk = MR(wk, kk);
          if (!kj(Tk, kk)) return !1;
          if (rk) {
            const Rk = globalThis.WebAssembly;
            if (Rk !== Qk && null !== Rk && ("object" === typeof Rk || "function" === typeof Rk)) {
              const rk = ER(Rk, jk);
              return rk === Tk || void 0 === rk || kj(rk, kk)
            }
          }
          return !0
        }(kk)
      } catch {
        return !1
      }
    }

    function Aj(kk) {
      const Rk = `wh:${kk.code}`;
      if ("punished" === kk.tier) return Rk;
      try {
        return `${Rk}${kR(Cj(kk))}`
      } catch {
        return `${Rk}${kR(void 0)}`
      }
    }

    function Cj(kk) {
      const Rk = nR(kk.holder(), kk.key),
        jk = void 0 === Rk ? void 0 : MR(Rk, kk);
      return kk.onNamespace && !yj() && kj(jk, kk) ? ER(globalThis.WebAssembly, kk.key) : jk
    }

    function Ej(kk) {
      if (WR(kk)) return 5;
      const Rk = function(kk) {
        const Rk = tk(ik, Ok, [kk]);
        return null === Rk ? kk : Rk[1]
      }(kk);
      return gR(Rk) ? 4 : eR(kk) ? 3 : VR(Rk) ? function(kk) {
        return tk(UR, NR, [kk])
      }(Rk) ? -1 : Rk === fR ? 0 : 1 : 2
    }

    function Gj() {
      const kk = function() {
        const kk = Xk();
        return qk === Bk || qk === Ik ? (tk = Zk, Hk = zk) : tk = wk, kk
      }();
      try {
        if (null === jj || !WR(jj)) {
          const kk = function() {
            if (void 0 === DR) return null;
            let kk = yj() ? null : "wh:wa";
            const Rk = Rk => {
              null !== Rk && (null === kk || Ej(Rk) > Ej(kk)) && (kk = Rk)
            };
            for (let jk = 0; jk < KR.length; jk++) {
              const kk = KR[jk];
              void 0 === kk || Uj(kk) || Rk(Aj(kk))
            }
            Rk((0, RR.h)());
            for (let jk = 0; jk < ZR.length; jk++) {
              const kk = ZR[jk];
              void 0 === kk || Uj(kk) || Rk(XR(kk))
            }
            return kk
          }();
          (null === jj || null !== kk && Ej(kk) > Ej(jj)) && (jj = kk)
        }
      } finally {
        Jk(kk)
      }
    }

    function Lj(kk, Rk) {
      if ("load" === Rk) return void(rj ??= jR(kk, Rk));
      const jk = jR(kk, Rk);
      for (let rk = 0; rk < Qj; rk++)
        if (Yj[rk] === jk) return;
      Qj < Tj && (Yj[Qj++] = jk)
    }

    function Dj() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== rj) return rj;
      if (kk && Gj(), null !== jj) return jj;
      if (void 0 === DR) return "wn:unsupported";
      const Rk = (0, rk.m)();
      return null === Rk ? function(kk) {
        if (0 === Qj) return null;
        if (kk || null === wj) {
          let kk = 0;
          try {
            kk = (LR() / cj | 0) % Qj
          } catch {}
          wj = Yj[kk] ?? Yj[0]
        }
        return wj
      }(kk) : `wn:${Rk}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);