export const id = 104;
export const ids = [104];
export const modules = {
  7247: (pp, op, gp) => {
    gp.d(op, {
      e: () => rg,
      g: () => Zg,
      j: () => pg,
      n: () => Wo,
      q: () => Ug,
      r: () => ig,
      u: () => Yo
    });
    var Zp = gp(3339);
    const Tp = Function.prototype.toString,
      zp = RegExp.prototype.exec,
      Op = Reflect.apply,
      Dp = Function.prototype.call,
      ap = Function.prototype.apply,
      Bp = Function.prototype.bind,
      Ip = Object.defineProperty,
      lp = Uint8Array;
    let bp, jp;
    try {
      bp = globalThis.crypto, jp = void 0 === bp || null === bp ? void 0 : bp.getRandomValues
    } catch {}
    const qp = "bloxdBindApply";
    let Cp;
    try {
      const pp = Dp;
      Ip(pp, qp, {
        __proto__: null,
        value: Bp,
        configurable: !0
      });
      try {
        Cp = pp[qp](ap)
      } finally {
        delete pp[qp]
      }
    } catch {}
    const ip = 16,
      Up = 256,
      rp = 0,
      dp = 1,
      Vp = 2,
      vp = 3;
    let Sp, Rp = rp,
      Fp = Op,
      Ap = 0;

    function yp(pp, op) {
      return pp === `function ${op}() { [native code] }` || pp === `function ${op}() {\n    [native code]\n}`
    }
    const sp = 0,
      Jp = 1,
      Lp = 2;
    let kp = sp;

    function Mp(pp, op, gp) {
      if (kp === Lp && Rp === dp && ! function() {
          const pp = Sp;
          return Ap >= Up && (Fp(jp, bp, [pp]), Ap = 0), pp[Ap++] < 256 / ip
        }()) return function(pp, op, gp) {
        return Fp(pp, op, gp ?? 0)
      }(...arguments);
      if (kp === sp || Rp === Vp) return Op(pp, op, gp);
      let Zp;
      kp = sp;
      try {
        Rp === rp && (Rp = vp, Rp = function() {
          const pp = Op(Tp, Op, []);
          if (yp(pp, "apply")) return Vp;
          if (null === Op(zp, /\(\.\.\.arguments\)/, [pp]) && null === Op(zp, /^function\s*\(\.\.\.[\w$]+\)/, [pp])) return Vp;
          if ("function" !== typeof Cp || "function" !== typeof Dp || "function" !== typeof ap || "function" !== typeof Bp || "function" !== typeof Ip || "function" !== typeof jp || "function" !== typeof lp || !yp(Op(Tp, Dp, []), "call") || !yp(Op(Tp, ap, []), "apply") || !yp(Op(Tp, Bp, []), "bind") || !yp(Op(Tp, Ip, []), "defineProperty") || !yp(Op(Tp, jp, []), "getRandomValues") || !yp(Op(Tp, lp, []), "Uint8Array")) return Vp;
          const op = Cp,
            gp = {},
            Zp = function(pp) {
              return this === gp && pp === gp
            };
          try {
            if (!0 !== op(Zp, gp, [gp])) return Vp;
            const pp = new lp(Up);
            op(jp, bp, [pp]), Sp = pp
          } catch {
            return Vp
          }
          return Fp = op, dp
        }()), Zp = Op(pp, op, gp)
      } catch (qp) {
        throw Rp = Vp, qp
      }
      return kp = Lp, Zp
    }
    let np = Op;

    function Xp() {
      return (np === Op ? 0 : 3) + kp
    }

    function mp() {
      const pp = Xp();
      return np = Op, pp
    }

    function Wp(pp) {
      np = pp >= 3 ? Mp : Op, kp = pp % 3
    }
    const cp = Function.prototype.toString,
      Gp = Object.getOwnPropertyDescriptor,
      wp = Object.prototype.hasOwnProperty,
      Pp = RegExp.prototype.exec,
      Hp = TextEncoder.prototype.encodeInto,
      Yp = String.prototype.startsWith,
      xp = Number.prototype.toString,
      Qp = WeakMap.prototype.get,
      Ep = WeakMap.prototype.set,
      hp = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      tp = new TextEncoder,
      ep = new Uint8Array(1024),
      fp = 9999999,
      Kp = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Np = new WeakMap;

    function po(pp) {
      if ("function" !== typeof pp) return "#a0.0";
      const op = np(Qp, Np, [pp]);
      if (void 0 !== op) return op;
      const gp = np(cp, pp, []),
        Zp = gp.length > fp ? fp : gp.length,
        Tp = `#${function(pp,op){const gp=np(Pp,hp,[op]);if(null===gp)return"s";const Zp=gp[1];if("ProxyObject"===Zp)return"p";if(""!==Zp)return np(Yp,Zp,["bound "])?"b":"n";try{const op=Gp(pp,"name"),gp=void 0!==op&&np(wp,op,["value"])?op.value:void 0;return"string"===typeof gp&&np(Yp,gp,["bound "])?"b":"p"}catch{return"p"}}(pp,gp)}${Zp}.${function(pp){const{written:op}=np(Hp,tp,[pp,ep]);let gp=2166136261;for(let Zp=0;Zp<op;Zp++)gp=(gp^ep[Zp])>>>0,gp=gp+(gp<<1)+(gp<<4)+(gp<<7)+(gp<<8)+(gp<<24)>>>0;return np(xp,gp,[36])}(gp)}`;
      return np(Ep, Np, [pp, Tp]), Tp
    }
    var oo = gp(3350);

    function go(pp, op) {
      return "load" === op ? `wb:${pp}` : `wb:${pp}:${op}`
    }

    function Zo(pp) {
      if (pp.length < 2 || "w" !== pp[0] || "b" !== pp[1]) return null;
      if (2 === pp.length) return "load";
      if (3 === pp.length || ":" !== pp[2]) return null;
      let op = 3;
      for (; op < pp.length && ":" !== pp[op];) op++;
      return op === pp.length ? "load" : To(pp, op + 1, "ahead") ? "ahead" : To(pp, op + 1, "reload") ? "reload" : "optional"
    }

    function To(pp, op, gp) {
      if (pp.length - op !== gp.length) return !1;
      for (let Zp = 0; Zp < gp.length; Zp++)
        if (pp[op + Zp] !== gp[Zp]) return !1;
      return !0
    }

    function zo(pp) {
      return "load" === Zo(pp)
    }
    const Oo = Function.prototype.toString,
      Do = Object.getOwnPropertyDescriptor,
      ao = RegExp.prototype.exec,
      Bo = Object.prototype.hasOwnProperty,
      Io = Set.prototype.has,
      bo = WeakMap.prototype.get,
      jo = WeakMap.prototype.set,
      qo = Reflect.get,
      Co = Object.getPrototypeOf,
      io = Date.now,
      Uo = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function ro(pp, op, gp) {
      return {
        code: pp,
        holder: op,
        key: gp,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${gp}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Vo() {
      return Uo
    }
    const vo = Uo?.Instance.prototype,
      So = Uo?.Memory.prototype;

    function Ro() {
      return So
    }
    let Fo, Ao;
    try {
      const pp = globalThis.crypto,
        op = pp?.subtle;
      Fo = pp ? Co(pp) : void 0, Ao = op ? Co(op) : void 0
    } catch {}

    function yo(pp, op) {
      for (let gp = pp; void 0 !== gp && null !== gp; gp = Co(gp)) {
        const pp = Do(gp, op);
        if (pp) return pp
      }
    }
    const so = [ro("in", Vo, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), ro("is", Vo, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), ro("co", Vo, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), ro("cs", Vo, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), ro("mo", Vo, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), ro("it", Vo, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), ro("me", Vo, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), ro("ex", (function() {
      return vo
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), ro("bu", Ro, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), ro("gr", Ro, "grow", {
      tier: "punished"
    }), ro("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), ro("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), ro("su", (function() {
      return Fo
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), ro("dg", (function() {
      return Ao
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Jo(pp) {
      let op;
      try {
        const gp = qo(globalThis, pp);
        op = "function" === typeof gp ? gp.prototype : void 0
      } catch {}
      return () => op
    }

    function Lo(pp, op, gp) {
      return gp.map((gp => ro(pp, op, gp)))
    }
    const ko = ro("rx", Jo("HTMLCanvasElement"), "getContext"),
      Mo = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      no = {
        webgpu: [...Lo("gd", Jo("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Lo("gq", Jo("GPUQueue"), ["submit", "writeBuffer"]), ...Lo("ge", Jo("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Lo("gp", Jo("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), ko],
        webgl: [...Lo("g2", Jo("WebGL2RenderingContext"), [...Mo, "drawArraysInstanced", "drawElementsInstanced"]), ko],
        webgl1: [...Lo("g1", Jo("WebGLRenderingContext"), Mo), ko]
      };
    let Xo = [];
    const mo = new WeakMap;

    function Wo(pp, op) {
      const gp = mp();
      try {
        np(jo, mo, [pp, op])
      } finally {
        Wp(gp)
      }
    }

    function co(pp) {
      try {
        const op = qg(pp),
          gp = np(bo, mo, [op]);
        return gg(gp, pp) ? Go(pp, !0) : `${Go(pp,!1)}${po(gp??op)}`
      } catch {
        return `${Go(pp,!1)}${po(void 0)}`
      }
    }

    function Go(pp, op) {
      let {
        code: gp,
        key: Zp
      } = pp;
      return `wh:${gp}${op?"-dbg":""}:${Zp}`
    }

    function wo(pp) {
      return Object.values(no).flatMap((op => op.map((op => Go(op, pp)))))
    }
    const Po = new Set(wo(!0)),
      Ho = new Set([...wo(!1), ...Po]),
      uo = Go(ko, !1);

    function Yo(pp) {
      Xo = no[pp]
    }

    function xo(pp) {
      return np(Io, Ho, [pp])
    }

    function Qo(pp) {
      return new Set(so.filter((op => op.tier === pp)).map((pp => `wh:${pp.code}`)))
    }
    const Eo = Qo("punished"),
      ho = !1,
      to = new Set(oo.b),
      eo = Qo("weighted");

    function fo(pp) {
      return np(Io, eo, [pp])
    }

    function Ko(pp) {
      return np(Io, to, [pp])
    }

    function No(pp) {
      return zo(pp) || np(Io, Eo, [pp])
    }

    function pg(pp) {
      const op = mp();
      try {
        return zo(pp) || ho && No(pp)
      } finally {
        Wp(op)
      }
    }

    function og(pp, op) {
      let {
        isGetter: gp
      } = op;
      const Zp = Do(pp, gp ? "get" : "value");
      return void 0 === Zp ? void 0 : Zp.value
    }

    function gg(pp, op) {
      let {
        isConstructor: gp,
        native: Zp
      } = op;
      return "function" === typeof pp && (!(!gp && np(Bo, pp, ["prototype"])) && null !== np(ao, Zp, [np(Oo, pp, [])]))
    }

    function Zg(pp, op) {
      return gg(pp, ro("", (() => {}), op, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Tg = null,
      zg = null;
    const Og = {
      __proto__: null
    };
    let Dg = 0,
      ag = null;
    const Bg = 24,
      Ig = 2e4;

    function lg() {
      try {
        return globalThis.WebAssembly === Uo
      } catch {
        return !1
      }
    }

    function bg(pp) {
      try {
        return function(pp) {
          const {
            holder: op,
            key: gp,
            onNamespace: Zp,
            inSecureContext: Tp
          } = pp, zp = op(), Op = yo(zp, gp);
          if (!Op) return !(Tp && !0 === globalThis.isSecureContext);
          const Dp = og(Op, pp);
          if (!gg(Dp, pp)) return !1;
          if (Zp) {
            const op = globalThis.WebAssembly;
            if (op !== zp && null !== op && ("object" === typeof op || "function" === typeof op)) {
              const Zp = qo(op, gp);
              return Zp === Dp || void 0 === Zp || gg(Zp, pp)
            }
          }
          return !0
        }(pp)
      } catch {
        return !1
      }
    }

    function jg(pp) {
      const op = `wh:${pp.code}`;
      if ("punished" === pp.tier) return op;
      try {
        return `${op}${po(qg(pp))}`
      } catch {
        return `${op}${po(void 0)}`
      }
    }

    function qg(pp) {
      const op = yo(pp.holder(), pp.key),
        gp = void 0 === op ? void 0 : og(op, pp);
      return pp.onNamespace && !lg() && gg(gp, pp) ? qo(globalThis.WebAssembly, pp.key) : gp
    }

    function Cg(pp) {
      if (No(pp)) return 5;
      const op = function(pp) {
        const op = np(Pp, Kp, [pp]);
        return null === op ? pp : op[1]
      }(pp);
      return fo(op) ? 4 : Ko(pp) ? 3 : xo(op) ? function(pp) {
        return np(Io, Po, [pp])
      }(op) ? -1 : op === uo ? 0 : 1 : 2
    }

    function ig() {
      const pp = function() {
        const pp = Xp();
        return Rp === rp || Rp === dp ? (np = Mp, kp = Jp) : np = Op, pp
      }();
      try {
        if (null === Tg || !No(Tg)) {
          const pp = function() {
            if (void 0 === Uo) return null;
            let pp = lg() ? null : "wh:wa";
            const op = op => {
              null !== op && (null === pp || Cg(op) > Cg(pp)) && (pp = op)
            };
            for (let gp = 0; gp < so.length; gp++) {
              const pp = so[gp];
              void 0 === pp || bg(pp) || op(jg(pp))
            }
            op((0, oo.m)());
            for (let gp = 0; gp < Xo.length; gp++) {
              const pp = Xo[gp];
              void 0 === pp || bg(pp) || op(co(pp))
            }
            return pp
          }();
          (null === Tg || null !== pp && Cg(pp) > Cg(Tg)) && (Tg = pp)
        }
      } finally {
        Wp(pp)
      }
    }

    function Ug(pp, op) {
      if ("load" === op) return void(zg ??= go(pp, op));
      const gp = go(pp, op);
      for (let Zp = 0; Zp < Dg; Zp++)
        if (Og[Zp] === gp) return;
      Dg < Bg && (Og[Dg++] = gp)
    }

    function rg() {
      let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== zg) return zg;
      if (pp && ig(), null !== Tg) return Tg;
      if (void 0 === Uo) return "wn:unsupported";
      const op = (0, Zp.n)();
      return null === op ? function(pp) {
        if (0 === Dg) return null;
        if (pp || null === ag) {
          let pp = 0;
          try {
            pp = (io() / Ig | 0) % Dg
          } catch {}
          ag = Og[pp] ?? Og[0]
        }
        return ag
      }(pp) : `wn:${op}`
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);