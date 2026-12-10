export const id = 328;
export const ids = [328];
export const modules = {
  44572: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      e: () => Us,
      h: () => bs,
      i: () => xs,
      j: () => os,
      m: () => Ks,
      q: () => Zs
    });
    var us = Gs(42727),
      ns = Gs(44575);

    function cs(ss, ws, Gs, us) {
      switch (ws) {
        case 5120: {
          let ws = ss.getInt8(Gs);
          return us && (ws = Math.max(ws / 127, -1)), ws
        }
        case 5121: {
          let ws = ss.getUint8(Gs);
          return us && (ws /= 255), ws
        }
        case 5122: {
          let ws = ss.getInt16(Gs, !0);
          return us && (ws = Math.max(ws / 32767, -1)), ws
        }
        case 5123: {
          let ws = ss.getUint16(Gs, !0);
          return us && (ws /= 65535), ws
        }
        case 5131:
          return (0, ns.b)(ss.getUint16(Gs, !0));
        case 5124:
          return ss.getInt32(Gs, !0);
        case 5125:
          return ss.getUint32(Gs, !0);
        case 5126:
          return ss.getFloat32(Gs, !0);
        default:
          throw new Error(`Invalid component type ${ws}`)
      }
    }

    function Es(ss, ws, Gs, us, cs) {
      switch (ws) {
        case 5120:
          us && (cs = Math.round(127 * cs)), ss.setInt8(Gs, cs);
          break;
        case 5121:
          us && (cs = Math.round(255 * cs)), ss.setUint8(Gs, cs);
          break;
        case 5122:
          us && (cs = Math.round(32767 * cs)), ss.setInt16(Gs, cs, !0);
          break;
        case 5123:
          us && (cs = Math.round(65535 * cs)), ss.setUint16(Gs, cs, !0);
          break;
        case 5131:
          ss.setUint16(Gs, (0, ns.i)(cs), !0);
          break;
        case 5124:
          ss.setInt32(Gs, cs, !0);
          break;
        case 5125:
          ss.setUint32(Gs, cs, !0);
          break;
        case 5126:
          ss.setFloat32(Gs, cs, !0);
          break;
        default:
          throw new Error(`Invalid component type ${ws}`)
      }
    }

    function Ks(ss) {
      switch (ss) {
        case 5120:
        case 5121:
          return 1;
        case 5122:
        case 5123:
        case 5131:
          return 2;
        case 5124:
        case 5125:
        case 5126:
          return 4;
        default:
          throw new Error(`Invalid type '${ss}'`)
      }
    }

    function bs(ss, ws, Gs, us, ns, bs, os, Zs) {
      const Us = new Array(us),
        Ps = new Array(us);
      if (ss instanceof Array) {
        let ns = ws / 4;
        const cs = Gs / 4;
        for (let ws = 0; ws < bs; ws += us) {
          for (let ws = 0; ws < us; ws++) Us[ws] = Ps[ws] = ss[ns + ws];
          Zs(Ps, ws);
          for (let ws = 0; ws < us; ws++) Us[ws] !== Ps[ws] && (ss[ns + ws] = Ps[ws]);
          ns += cs
        }
      } else {
        const xs = ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
          qs = Ks(ns);
        for (let ss = 0; ss < bs; ss += us) {
          for (let ss = 0, Gs = ws; ss < us; ss++, Gs += qs) Us[ss] = Ps[ss] = cs(xs, ns, Gs, os);
          Zs(Ps, ss);
          for (let ss = 0, Gs = ws; ss < us; ss++, Gs += qs) Us[ss] !== Ps[ss] && Es(xs, ns, Gs, os, Ps[ss]);
          ws += Gs
        }
      }
    }

    function os(ss, ws, Gs, ns, cs, Es, os, Zs) {
      const Us = ws * Ks(Gs),
        Ps = os * ws;
      if (5126 !== Gs || cs !== Us) {
        const us = new Float32Array(Ps);
        return bs(ss, ns, cs, ws, Gs, Ps, Es, ((ss, Gs) => {
          for (let ns = 0; ns < ws; ns++) us[Gs + ns] = ss[ns]
        })), us
      }
      if (!(ss instanceof Array || ss instanceof Float32Array) || 0 !== ns || ss.length !== Ps) {
        if (ss instanceof Array) {
          const ws = ns / 4;
          return ss.slice(ws, ws + Ps)
        }
        if (ArrayBuffer.isView(ss)) {
          const ws = ss.byteOffset + ns;
          return 0 !== (3 & ws) && (us.c.Warn("Float array must be aligned to 4-bytes border"), Zs = !0), Zs ? new Float32Array(ss.buffer.slice(ws, ws + Ps * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ss.buffer, ws, Ps)
        }
        return new Float32Array(ss, ns, Ps)
      }
      return Zs ? ss.slice() : ss
    }

    function Zs(ss, ws, Gs, ns, cs, Es, os) {
      const Zs = Ks(Gs),
        Us = function(ss) {
          switch (ss) {
            case 5120:
              return Int8Array;
            case 5121:
              return Uint8Array;
            case 5122:
              return Int16Array;
            case 5123:
            case 5131:
              return Uint16Array;
            case 5124:
              return Int32Array;
            case 5125:
              return Uint32Array;
            case 5126:
              return Float32Array;
            default:
              throw new Error(`Invalid component type '${ss}'`)
          }
        }(Gs),
        Ps = Es * ws;
      if (Array.isArray(ss)) {
        if (0 !== (3 & ns) || 0 !== (3 & cs)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const us = ns / 4,
          Ks = cs / 4;
        if (us + (Es - 1) * Ks + ws > ss.length) throw new Error("Last accessed index is out of bounds.");
        if (Ks < ws) throw new Error("Data stride cannot be smaller than the component size.");
        if (Ks !== ws) {
          const us = new Us(Ps);
          return bs(ss, ns, cs, ws, Gs, Ps, !1, ((ss, Gs) => {
            for (let ns = 0; ns < ws; ns++) us[Gs + ns] = ss[ns]
          })), us
        }
        return new Us(ss.slice(us, us + Ps))
      }
      let xs, qs = ns;
      ArrayBuffer.isView(ss) ? (xs = ss.buffer, qs += ss.byteOffset) : xs = ss;
      if (qs + (Es - 1) * cs + ws * Zs > xs.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const ks = ws * Zs;
      if (cs < ks) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (cs !== ks) {
        const ss = new Us(Ps),
          Gs = new Uint8Array(xs, qs),
          us = new Uint8Array(ss.buffer),
          ns = ws * Zs;
        for (let ws = 0, Ks = 0, bs = 0; ws < Es; ws++, Ks += cs, bs += ns) us.set(Gs.subarray(Ks, Ks + ns), bs);
        return ss
      }
      return 1 !== Zs && 0 !== (qs & Zs - 1) && (us.c.Warn("Array must be aligned to border of element size. Data will be copied."), os = !0), os ? new Us(xs.slice(qs, qs + Ps * Zs)) : new Us(xs, qs, Ps)
    }

    function Us(ss, ws, Gs, ns, cs, Es, os, Zs) {
      const Us = ws * Ks(Gs),
        Ps = os * ws;
      if (Zs.length !== Ps) throw new Error("Output length is not valid");
      if (5126 === Gs && cs === Us)
        if (ss instanceof Array) {
          const ws = ns / 4;
          Zs.set(ss, ws)
        } else if (ArrayBuffer.isView(ss)) {
        const ws = ss.byteOffset + ns;
        if (0 !== (3 & ws)) return us.c.Warn("Float array must be aligned to 4-bytes border"), void Zs.set(new Float32Array(ss.buffer.slice(ws, ws + Ps * Float32Array.BYTES_PER_ELEMENT)));
        const Gs = new Float32Array(ss.buffer, ws, Ps);
        Zs.set(Gs)
      } else {
        const ws = new Float32Array(ss, ns, Ps);
        Zs.set(ws)
      } else bs(ss, ns, cs, ws, Gs, Ps, Es, ((ss, Gs) => {
        for (let us = 0; us < ws; us++) Zs[Gs + us] = ss[us]
      }))
    }

    function Ps(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(ss)) {
        for (let ns = 0; ns < ws; ns++)
          if (ss[Gs + ns] - us > 65535) return !0;
        return !1
      }
      return 4 === ss.BYTES_PER_ELEMENT
    }

    function xs(ss) {
      const ws = ss.buffer;
      if (ws instanceof ArrayBuffer) return ss;
      const Gs = new ArrayBuffer(ss.byteLength);
      return new Uint8Array(Gs).set(new Uint8Array(ws, ss.byteOffset, ss.byteLength)), Gs
    }
  },
  44394: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ys,
      e: () => rs,
      j: () => Ds,
      h: () => Hs,
      l: () => Ts
    });
    class us {
      constructor() {
        this.children = []
      }
      isValid(ss) {
        return !0
      }
      process(ss, ws, Gs) {
        let us = "";
        if (this.line) {
          let Gs = this.line;
          const ns = ws.processor;
          if (ns) {
            ns.lineProcessor && (Gs = ns.lineProcessor(Gs, ws.isFragment, ws.processingContext));
            const us = ws.processor?.attributeKeywordName ?? "attribute",
              cs = ws.isFragment && ws.processor?.varyingFragmentKeywordName ? ws.processor?.varyingFragmentKeywordName : !ws.isFragment && ws.processor?.varyingVertexKeywordName ? ws.processor?.varyingVertexKeywordName : "varying";
            if (!ws.isFragment && ns.attributeProcessor && this.line.startsWith(us)) Gs = ns.attributeProcessor(this.line, ss, ws.processingContext);
            else if (ns.varyingProcessor && (ns.varyingCheck?.(this.line, ws.isFragment) || !ns.varyingCheck && this.line.startsWith(cs))) Gs = ns.varyingProcessor(this.line, ws.isFragment, ss, ws.processingContext);
            else if (ns.uniformProcessor && ns.uniformRegexp && ns.uniformRegexp.test(this.line)) ws.lookForClosingBracketForUniformBuffer || (Gs = ns.uniformProcessor(this.line, ws.isFragment, ss, ws.processingContext));
            else if (ns.uniformBufferProcessor && ns.uniformBufferRegexp && ns.uniformBufferRegexp.test(this.line)) ws.lookForClosingBracketForUniformBuffer || (Gs = ns.uniformBufferProcessor(this.line, ws.isFragment, ws.processingContext), ws.lookForClosingBracketForUniformBuffer = !0);
            else if (ns.textureProcessor && ns.textureRegexp && ns.textureRegexp.test(this.line)) Gs = ns.textureProcessor(this.line, ws.isFragment, ss, ws.processingContext);
            else if ((ns.uniformProcessor || ns.uniformBufferProcessor) && this.line.startsWith("uniform") && !ws.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? ns.uniformProcessor && (Gs = ns.uniformProcessor(this.line, ws.isFragment, ss, ws.processingContext)) : ns.uniformBufferProcessor && (Gs = ns.uniformBufferProcessor(this.line, ws.isFragment, ws.processingContext), ws.lookForClosingBracketForUniformBuffer = !0)
            }
            ws.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (ws.lookForClosingBracketForUniformBuffer = !1, ns.endOfUniformBufferProcessor && (Gs = ns.endOfUniformBufferProcessor(this.line, ws.isFragment, ws.processingContext)))
          }
          us += Gs + "\n"
        }
        for (const ns of this.children) us += ns.process(ss, ws, Gs);
        return this.additionalDefineKey && (ss[this.additionalDefineKey] = this.additionalDefineValue || "true", Gs[this.additionalDefineKey] = ss[this.additionalDefineKey]), us
      }
    }
    class ns {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(ss) {
        this._lines.length = 0;
        for (const ws of ss) {
          if (!ws || "\r" === ws) continue;
          if ("#" === ws[0]) {
            this._lines.push(ws);
            continue
          }
          const ss = ws.trim();
          if (!ss) continue;
          if (ss.startsWith("//")) {
            this._lines.push(ws);
            continue
          }
          const Gs = ss.indexOf(";");
          if (-1 === Gs) this._lines.push(ss);
          else if (Gs === ss.length - 1) ss.length > 1 && this._lines.push(ss);
          else {
            const ss = ws.split(";");
            for (let ws = 0; ws < ss.length; ws++) {
              let Gs = ss[ws];
              Gs && (Gs = Gs.trim(), Gs && this._lines.push(Gs + (ws !== ss.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class cs extends us {
      process(ss, ws, Gs) {
        for (let us = 0; us < this.children.length; us++) {
          const ns = this.children[us];
          if (ns.isValid(ss)) return ns.process(ss, ws, Gs)
        }
        return ""
      }
    }
    class Es extends us {
      isValid(ss) {
        return this.testExpression.isTrue(ss)
      }
    }
    class Ks {
      isTrue(ss) {
        return !0
      }
      static postfixToInfix(ss) {
        const ws = [];
        for (const Gs of ss)
          if (void 0 === Ks._OperatorPriority[Gs]) ws.push(Gs);
          else {
            const ss = ws[ws.length - 1],
              us = ws[ws.length - 2];
            ws.length -= 2, ws.push(`(${us}${Gs}${ss})`)
          } return ws[ws.length - 1]
      }
      static infixToPostfix(ss) {
        const ws = Ks._InfixToPostfixCache.get(ss);
        if (ws) return ws.accessTime = Date.now(), ws.result;
        if (!ss.includes("&&") && !ss.includes("||") && !ss.includes(")") && !ss.includes("(")) return [ss];
        const Gs = [];
        let us = -1;
        const ns = () => {
            Zs = Zs.trim(), "" !== Zs && (Gs.push(Zs), Zs = "")
          },
          cs = ss => {
            us < Ks._Stack.length - 1 && (Ks._Stack[++us] = ss)
          },
          Es = () => Ks._Stack[us],
          bs = () => -1 === us ? "!!INVALID EXPRESSION!!" : Ks._Stack[us--];
        let os = 0,
          Zs = "";
        for (; os < ss.length;) {
          const ws = ss.charAt(os),
            Us = os < ss.length - 1 ? ss.substring(os, 2 + os) : "";
          if ("(" === ws) Zs = "", cs(ws);
          else if (")" === ws) {
            for (ns(); - 1 !== us && "(" !== Es();) Gs.push(bs());
            bs()
          } else if (Ks._OperatorPriority[Us] > 1) {
            for (ns(); - 1 !== us && Ks._OperatorPriority[Es()] >= Ks._OperatorPriority[Us];) Gs.push(bs());
            cs(Us), os++
          } else Zs += ws;
          os++
        }
        for (ns(); - 1 !== us;) "(" === Es() ? bs() : Gs.push(bs());
        return Ks._InfixToPostfixCache.size >= Ks.InfixToPostfixCacheLimitSize && Ks.ClearCache(), Ks._InfixToPostfixCache.set(ss, {
          result: Gs,
          accessTime: Date.now()
        }), Gs
      }
      static ClearCache() {
        const ss = Array.from(Ks._InfixToPostfixCache.entries()).sort(((ss, ws) => ss[1].accessTime - ws[1].accessTime));
        for (let ws = 0; ws < Ks.InfixToPostfixCacheCleanupSize; ws++) Ks._InfixToPostfixCache.delete(ss[ws][0])
      }
    }
    Ks.InfixToPostfixCacheLimitSize = 5e4, Ks.InfixToPostfixCacheCleanupSize = 25e3, Ks._InfixToPostfixCache = new Map, Ks._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, Ks._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class bs extends Ks {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = ss, this.not = ws
      }
      isTrue(ss) {
        let ws = void 0 !== ss[this.define];
        return this.not && (ws = !ws), ws
      }
    }
    class os extends Ks {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) || this.rightOperand.isTrue(ss)
      }
    }
    class Zs extends Ks {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) && this.rightOperand.isTrue(ss)
      }
    }
    class Us extends Ks {
      constructor(ss, ws, Gs) {
        super(), this.define = ss, this.operand = ws, this.testValue = Gs
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(ss) {
        let ws = !1;
        const Gs = parseInt(void 0 != ss[this.define] ? ss[this.define] : this.define),
          us = parseInt(void 0 != ss[this.testValue] ? ss[this.testValue] : this.testValue);
        if (isNaN(Gs) || isNaN(us)) return !1;
        switch (this.operand) {
          case ">":
            ws = Gs > us;
            break;
          case "<":
            ws = Gs < us;
            break;
          case "<=":
            ws = Gs <= us;
            break;
          case ">=":
            ws = Gs >= us;
            break;
          case "==":
            ws = Gs === us;
            break;
          case "!=":
            ws = Gs !== us
        }
        return ws
      }
    }
    var Ps = Gs(44391),
      xs = Gs(44389);
    const qs = /defined\s*?\((.+?)\)/g,
      ks = /defined\s*?\[(.+?)\]/g,
      Qs = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      Ms = /__decl__/,
      ls = /light\{X\}.(\w*)/g,
      Cs = /\{X\}/g,
      ms = [],
      gs = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function rs(ss) {
      ss.processor && ss.processor.initializeShaders && ss.processor.initializeShaders(ss.processingContext)
    }

    function Ds(ss, ws, Gs, us) {
      ws.processor?.preProcessShaderCode && (ss = ws.processor.preProcessShaderCode(ss, ws.isFragment)), Hs(ss, ws, (ss => {
        ws.processCodeAfterIncludes && (ss = ws.processCodeAfterIncludes(ws.isFragment ? "fragment" : "vertex", ss, ws.defines));
        const ns = function(ss, ws, Gs) {
          let us = function(ss, ws) {
            if (ws.processor?.noPrecision) return ss;
            const Gs = ws.shouldUseHighPrecisionShader; - 1 === ss.indexOf("precision highp float") ? ss = Gs ? "precision highp float;\n" + ss : "precision mediump float;\n" + ss : Gs || (ss = ss.replace("precision highp float", "precision mediump float"));
            return ss
          }(ss, ws);
          if (!ws.processor) return us;
          if (0 === ws.processor.shaderLanguage && -1 !== us.indexOf("#version 3") && (us = us.replace("#version 300 es", ""), !ws.processor.parseGLES3)) return us;
          const ns = ws.defines,
            cs = Bs(ws, Gs);
          ws.processor.preProcessor && (us = ws.processor.preProcessor(us, ns, cs, ws.isFragment, ws.processingContext));
          const Es = {};
          us = es(us, cs, ws, Es), ws.processor.postProcessor && (us = ws.processor.postProcessor(us, ns, ws.isFragment, ws.processingContext, Gs ? {
            drawBuffersExtensionDisabled: !Gs.getCaps().drawBuffersExtension
          } : {}, cs, Es));
          Gs?._features.needShaderCodeInlining && (us = Gs.inlineShaderCode(us));
          return us
        }(ss, ws, us);
        Gs(ns, ss)
      }))
    }

    function ys(ss, ws, Gs) {
      return Gs.processor && Gs.processor.finalizeShaders ? Gs.processor.finalizeShaders(ss, ws, Gs.processingContext) : {
        vertexCode: ss,
        fragmentCode: ws
      }
    }

    function Fs(ss) {
      const ws = /defined\((.+)\)/.exec(ss);
      if (ws && ws.length) return new bs(ws[1].trim(), "!" === ss[0]);
      const Gs = ["==", "!=", ">=", "<=", "<", ">"];
      let us = "",
        ns = 0;
      for (us of Gs)
        if (ns = ss.indexOf(us), ns > -1) break;
      if (-1 === ns) return new bs(ss);
      const cs = ss.substring(0, ns).trim(),
        Es = ss.substring(ns + us.length).trim();
      return new Us(cs, us, Es)
    }

    function zs(ss, ws) {
      const Gs = new Es,
        us = ss.substring(0, ws);
      let ns = ss.substring(ws);
      return ns = ns.substring(0, (ns.indexOf("//") + 1 || ns.length + 1) - 1).trim(), Gs.testExpression = "#ifdef" === us ? new bs(ns) : "#ifndef" === us ? new bs(ns, !0) : function(ss) {
        ss = ss.replace(qs, "defined[$1]");
        const ws = Ks.infixToPostfix(ss),
          Gs = [];
        for (const ns of ws)
          if ("||" !== ns && "&&" !== ns) Gs.push(ns);
          else if (Gs.length >= 2) {
          let ss = Gs[Gs.length - 1],
            ws = Gs[Gs.length - 2];
          Gs.length -= 2;
          const us = "&&" == ns ? new Zs : new os;
          "string" === typeof ss && (ss = ss.replace(ks, "defined($1)")), "string" === typeof ws && (ws = ws.replace(ks, "defined($1)")), us.leftOperand = "string" === typeof ws ? Fs(ws) : ws, us.rightOperand = "string" === typeof ss ? Fs(ss) : ss, Gs.push(us)
        }
        let us = Gs[Gs.length - 1];
        return "string" === typeof us && (us = us.replace(ks, "defined($1)")), "string" === typeof us ? Fs(us) : us
      }(ns), Gs
    }

    function Os(ss, ws, Gs, ns) {
      let cs;
      for (; Is(ss, Gs, ns);) {
        cs = ss.currentLine;
        const Es = cs.substring(0, 5).toLowerCase();
        if ("#else" === Es) {
          const Gs = new us;
          return ws.children.push(Gs), void Is(ss, Gs, ns)
        }
        if ("#elif" === Es) {
          const ss = zs(cs, 5);
          ws.children.push(ss), Gs = ss
        }
      }
    }

    function Is(ss, ws, Gs) {
      for (; ss.canRead;) {
        ss.lineIndex++;
        const ns = ss.currentLine;
        if (ns.indexOf("#") >= 0) {
          const us = gs.exec(ns);
          if (us && us.length) {
            switch (us[0]) {
              case "#ifdef": {
                const us = new cs;
                ws.children.push(us);
                const Es = zs(ns, 6);
                us.children.push(Es), Os(ss, us, Es, Gs);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const us = new cs;
                ws.children.push(us);
                const Es = zs(ns, 7);
                us.children.push(Es), Os(ss, us, Es, Gs);
                break
              }
              case "#if": {
                const us = new cs,
                  Es = zs(ns, 3);
                ws.children.push(us), us.children.push(Es), Os(ss, us, Es, Gs);
                break
              }
            }
            continue
          }
        }
        const Es = new us;
        if (Es.line = ns, ws.children.push(Es), "#" === ns[0] && "d" === ns[1]) {
          const ss = ns.replace(";", "").split(" ");
          Es.additionalDefineKey = ss[1], 3 === ss.length && (Es.additionalDefineValue = ss[2])
        }
      }
      return !1
    }

    function es(ss, ws, Gs, cs) {
      const Es = new us,
        Ks = new ns;
      return Ks.lineIndex = -1, Ks.lines = ss.split("\n"), Is(Ks, Es, cs), Es.process(ws, Gs, cs)
    }

    function Bs(ss, ws) {
      const Gs = ss.defines,
        us = {};
      for (const ns of Gs) {
        const ss = ns.replace("#define", "").replace(";", "").trim().split(" ");
        us[ss[0]] = ss.length > 1 ? ss[1] : ""
      }
      return 0 === ss.processor?.shaderLanguage && (us.GL_ES = "true"), us.__VERSION__ = ss.version, us[ss.platformName] = "true", (0, xs.f)(us, ws?.isNDCHalfZRange, ws?.qJs, ws?.useExactSrgbConversions), us
    }

    function Hs(ss, ws, Gs) {
      let us;
      for (ms.length = 0; null !== (us = Qs.exec(ss));) ms.push(us);
      let ns = [ss],
        cs = !1;
      for (const Ks of ms) {
        let ss = Ks[1];
        if (-1 !== ss.indexOf("__decl__") && (ss = ss.replace(Ms, ""), ws.supportsUniformBuffers && (ss = ss.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ss += "Declaration"), !ws.includesShadersStore[ss]) {
          const us = ws.shadersRepository + "ShadersInclude/" + ss + ".fx";
          return void Ts.loadFile(us, (us => {
            ws.includesShadersStore[ss] = us, Hs(ns.join(""), ws, Gs)
          }))
        } {
          let Gs = ws.includesShadersStore[ss];
          if (Ks[2]) {
            const ss = Ks[3].split(",");
            for (let ws = 0; ws < ss.length; ws += 2) {
              const us = new RegExp(ss[ws], "g"),
                ns = ss[ws + 1];
              Gs = Gs.replace(us, ns)
            }
          }
          if (Ks[4]) {
            const ss = Ks[5];
            if (-1 !== ss.indexOf("..")) {
              const us = ss.split(".."),
                ns = parseInt(us[0]);
              let cs = parseInt(us[1]),
                Es = Gs.slice(0);
              Gs = "", isNaN(cs) && (cs = ws.indexParameters[us[1]]);
              for (let ss = ns; ss < cs; ss++) ws.supportsUniformBuffers || (Es = Es.replace(ls, ((ss, ws) => ws + "{X}"))), Gs += Es.replace(Cs, ss.toString()) + "\n"
            } else ws.supportsUniformBuffers || (Gs = Gs.replace(ls, ((ss, ws) => ws + "{X}"))), Gs = Gs.replace(Cs, ss)
          }
          const us = [];
          for (const ss of ns) {
            const ws = ss.split(Ks[0]);
            for (let ss = 0; ss < ws.length - 1; ss++) us.push(ws[ss]), us.push(Gs);
            us.push(ws[ws.length - 1])
          }
          ns = us, cs = cs || Gs.indexOf("#include<") >= 0 || Gs.indexOf("#include <") >= 0
        }
      }
      ms.length = 0;
      const Es = ns.join("");
      cs ? Hs(Es.toString(), ws, Gs) : Gs(Es)
    }
    const Ts = {
      loadFile: (ss, ws, Gs, us, ns, cs) => {
        throw (0, Ps.n)("FileTools")
      }
    }
  },
  44389: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => cs,
      f: () => Ks,
      i: () => Es,
      m: () => bs
    });
    var us = Gs(44391);
    const ns = {};

    function cs(ss, ws) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (ws ? ws + "\n" : "") + ss
    }

    function Es(ss, ws, Gs, cs, Es, Ks, bs) {
      const os = bs || ns.loadFile;
      if (!os) throw (0, us.n)("FileTools");
      return os(ss, ws, Gs, cs, Es, Ks)
    }

    function Ks(ss, ws, Gs, us) {
      if (ss) return ws ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, Gs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(us ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
      {
        let ss = "";
        return ws && (ss += "#define IS_NDC_HALF_ZRANGE"), Gs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), us && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
      }
    }

    function bs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        us = arguments.length > 3 ? arguments[3] : void 0;
      switch (ss) {
        case 3: {
          const ss = new Int8Array(ws);
          return us && ss.set(new Int8Array(us)), ss
        }
        case 0: {
          const ss = new Uint8Array(ws);
          return us && ss.set(new Uint8Array(us)), ss
        }
        case 4: {
          const ss = "number" !== typeof ws ? new Int16Array(ws) : new Int16Array(Gs ? ws / 2 : ws);
          return us && ss.set(new Int16Array(us)), ss
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const ss = "number" !== typeof ws ? new Uint16Array(ws) : new Uint16Array(Gs ? ws / 2 : ws);
          return us && ss.set(new Uint16Array(us)), ss
        }
        case 6: {
          const ss = "number" !== typeof ws ? new Int32Array(ws) : new Int32Array(Gs ? ws / 4 : ws);
          return us && ss.set(new Int32Array(us)), ss
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const ss = "number" !== typeof ws ? new Uint32Array(ws) : new Uint32Array(Gs ? ws / 4 : ws);
          return us && ss.set(new Uint32Array(us)), ss
        }
        case 1: {
          const ss = "number" !== typeof ws ? new Float32Array(ws) : new Float32Array(Gs ? ws / 4 : ws);
          return us && ss.set(new Float32Array(us)), ss
        }
      }
      const ns = new Uint8Array(ws);
      return us && ns.set(new Uint8Array(us)), ns
    }
  },
  44391: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      f: () => Zs,
      j: () => bs,
      n: () => ns
    });
    const us = {};

    function ns(ss) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !us[ss]) return us[ss] = !0, `${ss} needs to be imported before as it contains a side-effect required by your code.`
    }
    const cs = {};
    let Es = !1,
      Ks = 0;

    function bs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const us = function() {
        if ((Gs || Es) && 0 === Ks) {
          const Gs = `${ss}.${ws}`;
          cs[Gs] || (cs[Gs] = !0, console.warn(`[Babylon.js] ${Gs}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return us.__isSideEffectStub = !0, us
    }

    function os(ss) {
      return !!ss && !ss.__isSideEffectStub
    }

    function Zs(ss, ws) {
      return {
        get() {},
        set(ss) {
          Object.defineProperty(this, ws, {
            value: ss,
            writable: !0,
            configurable: !0,
            enumerable: !0
          })
        },
        configurable: !0,
        enumerable: !0
      }
    }
  },
  44384: (ss, ws, Gs) => {
    function us() {
      return "undefined" !== typeof window
    }

    function ns() {
      return "undefined" !== typeof navigator
    }

    function cs() {
      return "undefined" !== typeof document
    }

    function Es(ss) {
      let ws = "",
        Gs = ss.firstChild;
      for (; Gs;) 3 === Gs.nodeType && (ws += Gs.textContent), Gs = Gs.nextSibling;
      return ws
    }
    Gs.d(ws, {
      e: () => Es,
      f: () => cs,
      h: () => ns,
      i: () => us
    })
  },
  44562: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      f: () => ns,
      j: () => cs
    });
    class us extends Error {}
    us._setPrototypeOf = Object.setPrototypeOf || ((ss, ws) => (ss.__proto__ = ws, ss));
    const ns = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class cs extends us {
      constructor(ss, ws, Gs) {
        super(ss), this.errorCode = ws, this.innerError = Gs, this.name = "RuntimeError", us._setPrototypeOf(this, cs.prototype)
      }
    }
  },
  44550: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Bs,
      f: () => Cs,
      h: () => zs,
      l: () => Is,
      n: () => ys,
      q: () => rs,
      s: () => Ds,
      u: () => ts,
      v: () => Fs,
      x: () => ms
    });
    var us = Gs(44558),
      ns = Gs(44384),
      cs = Gs(41119);
    class Es {}
    Es.FilesToLoad = {};
    var Ks = Gs(44562),
      bs = Gs(44567),
      os = Gs(41116),
      Zs = Gs(44389),
      Us = Gs(44394),
      Ps = Gs(42727),
      xs = Gs(44398),
      qs = Gs(44572);
    const ks = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Qs extends Ks.j {
      constructor(ss, ws) {
        super(ss, Ks.f.LoadFileError), this.name = "LoadFileError", Ks.d._setPrototypeOf(this, Qs.prototype), ws instanceof us.e ? this.request = ws : this.file = ws
      }
    }
    class Ms extends Ks.j {
      constructor(ss, ws) {
        super(ss, Ks.f.RequestFileError), this.request = ws, this.name = "RequestFileError", Ks.d._setPrototypeOf(this, Ms.prototype)
      }
    }
    class ls extends Ks.j {
      constructor(ss, ws) {
        super(ss, Ks.f.ReadFileError), this.file = ws, this.name = "ReadFileError", Ks.d._setPrototypeOf(this, ls.prototype)
      }
    }
    const Cs = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (Gs, us, ns) => 0 !== us.status || ns >= ss || -1 !== Gs.indexOf("file:") ? -1 : Math.pow(2, ns) * ws
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: ss => ss,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: ss => ss,
        CleanUrl: ss => ss = ss.replace(/#/gm, "%23")
      },
      ms = (ss, ws) => {
        if ((!ss || 0 !== ss.indexOf("data:")) && Cs.CorsBehavior)
          if ("string" === typeof Cs.CorsBehavior || Cs.CorsBehavior instanceof String) ws.crossOrigin = Cs.CorsBehavior;
          else {
            const Gs = Cs.CorsBehavior(ss);
            Gs && (ws.crossOrigin = Gs)
          }
      },
      gs = {
        getRequiredSize: null
      },
      rs = function(ss, ws, Gs, ns) {
        let cs, Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          Zs = arguments.length > 5 ? arguments[5] : void 0,
          Us = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : os.c.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Us?._features.forceBitmapOverHTMLImageElement) return Gs("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Us?._features.forceBitmapOverHTMLImageElement && "string" !== typeof ss && "undefined" !== typeof Blob) {
          let us;
          if (ss instanceof Blob) us = ss;
          else {
            const ws = ss instanceof ArrayBuffer ? ss : (0, qs.i)(ss);
            us = new Blob([ws], {
              type: Ks
            })
          }
          return Us.createImageBitmap(us, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Zs
          }).then(ws).catch((ws => {
            Gs && Gs("Error while trying to load image: " + ss, ws)
          })), null
        }
        let Ps = !1;
        if (ss instanceof ArrayBuffer || ArrayBuffer.isView(ss))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let ws;
            ws = ss instanceof ArrayBuffer ? ss : (0, qs.i)(ss), cs = URL.createObjectURL(new Blob([ws], {
              type: Ks
            })), Ps = !0
          } else cs = `data:${Ks};base64,` + (0, bs.h)(ss);
        else ss instanceof Blob ? (cs = URL.createObjectURL(ss), Ps = !0) : (cs = Cs.CleanUrl(ss), cs = Cs.PreprocessUrl(cs));
        const xs = ws => {
          if (Gs) {
            const us = cs || ss.toString();
            Gs(`Error while trying to load image: ${0===us.indexOf("http")||us.length<=128?us:us.slice(0,128)+"..."}`, ws)
          }
        };
        if (Us?._features.forceBitmapOverHTMLImageElement) return ys(cs, (us => {
          Us.createImageBitmap(new Blob([us], {
            type: Ks
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Zs
          }).then((ss => {
            ws(ss), Ps && URL.revokeObjectURL(cs)
          })).catch((ws => {
            Gs && Gs("Error while trying to load image: " + ss, ws)
          }))
        }), void 0, ns || void 0, !0, ((ss, ws) => {
          xs(ws)
        })), null;
        const ks = new Image;
        if (gs.getRequiredSize) {
          const ws = gs.getRequiredSize(ss);
          ws.width && (ks.width = ws.width), ws.height && (ks.height = ws.height)
        }
        ms(cs, ks);
        const Qs = [],
          Ms = () => {
            for (const ss of Qs) ss.target.removeEventListener(ss.name, ss.handler);
            Qs.length = 0
          };
        Qs.push({
          target: ks,
          name: "load",
          handler: () => {
            Ms(), ws(ks), Ps && ks.src && URL.revokeObjectURL(ks.src)
          }
        }), Qs.push({
          target: ks,
          name: "error",
          handler: ss => {
            Ms(), xs(ss), Ps && ks.src && URL.revokeObjectURL(ks.src)
          }
        }), Qs.push({
          target: document,
          name: "securitypolicyviolation",
          handler: ss => {
            if (ss.blockedURI !== ks.src || "Qo" === ss.disposition) return;
            Ms();
            const ws = new Error(`CSP violation of policy ${ss.effectiveDirective} ${ss.blockedURI}. Current policy is ${ss.originalPolicy}`);
            os.c.UseFallbackTexture = !1, xs(ws), Ps && ks.src && URL.revokeObjectURL(ks.src), ks.src = ""
          }
        }), (() => {
          for (const ss of Qs) ss.target.addEventListener(ss.name, ss.handler)
        })();
        const ls = "blob:" === cs.substring(0, 5),
          rs = "data:" === cs.substring(0, 5),
          Ds = () => {
            ls || rs || !us.e.IsCustomRequestAvailable ? ks.src = cs : ys(cs, ((ss, ws, Gs) => {
              const us = new Blob([ss], {
                  type: !Ks && Gs ? Gs : Ks
                }),
                ns = URL.createObjectURL(us);
              Ps = !0, ks.src = ns
            }), void 0, ns || void 0, !0, ((ss, ws) => {
              xs(ws)
            }))
          },
          Fs = () => {
            ns && ns.loadImage(cs, ks)
          };
        if (!ls && !rs && ns && ns.enableTexturesOffline) ns.open(Fs, Ds);
        else {
          if (-1 !== cs.indexOf("file:")) {
            const ss = decodeURIComponent(cs.substring(5).toLowerCase());
            if (Es.FilesToLoad[ss] && "undefined" !== typeof URL) {
              try {
                let ws;
                try {
                  ws = URL.createObjectURL(Es.FilesToLoad[ss])
                } catch (zs) {
                  ws = URL.createObjectURL(Es.FilesToLoad[ss])
                }
                ks.src = ws, Ps = !0
              } catch (Os) {
                ks.src = ""
              }
              return ks
            }
          }
          Ds()
        }
        return ks
      },
      Ds = (ss, ws, Gs, us, ns) => {
        const Es = new FileReader,
          Ks = {
            onCompleteObservable: new cs.b,
            abort: () => Es.abort()
          };
        return Es.onloadend = () => Ks.onCompleteObservable.notifyObservers(Ks), ns && (Es.onerror = () => {
          ns(new ls(`Unable to read ${ss.name}`, ss))
        }), Es.onload = ss => {
          ws(ss.target.result)
        }, Gs && (Es.onprogress = Gs), us ? Es.readAsArrayBuffer(ss) : Es.readAsText(ss), Ks
      },
      ys = (ss, ws, Gs, us, ns, bs, os) => {
        if (ss.name) return Ds(ss, ws, Gs, ns, bs ? ss => {
          bs(void 0, ss)
        } : void 0);
        const Zs = ss;
        if (-1 !== Zs.indexOf("file:")) {
          let ss = decodeURIComponent(Zs.substring(5).toLowerCase());
          0 === ss.indexOf("./") && (ss = ss.substring(2));
          const us = Es.FilesToLoad[ss];
          if (us) return Ds(us, ws, Gs, ns, bs ? ss => bs(void 0, new Qs(ss.message, ss.file)) : void 0)
        }
        const {
          match: Us,
          type: qs
        } = es(Zs);
        if (Us) {
          const ss = {
            onCompleteObservable: new cs.b,
            abort: () => () => {}
          };
          try {
            const ss = ns ? Bs(Zs) : Hs(Zs);
            ws(ss, void 0, qs)
          } catch (Ks) {
            bs ? bs(void 0, Ks) : Ps.c.Error(Ks.message || "Failed to parse the Data URL")
          }
          return xs.b.SetImmediate((() => {
            ss.onCompleteObservable.notifyObservers(ss)
          })), ss
        }
        return Fs(Zs, ((ss, Gs) => {
          ws(ss, Gs?.responseURL, Gs?.getResponseHeader("content-type"))
        }), Gs, us, ns, bs ? ss => {
          bs(ss.request, new Qs(ss.message, ss.request))
        } : void 0, os)
      },
      Fs = (ss, ws, Gs, Es, Ks, bs, Zs) => {
        null !== Es && (Es ?? (Es = os.c.LastCreatedScene?.offlineProvider)), ss = Cs.CleanUrl(ss), ss = Cs.PreprocessUrl(ss);
        const Us = Cs.BaseUrl + ss;
        let xs = !1;
        const qs = {
            onCompleteObservable: new cs.b,
            abort: () => xs = !0
          },
          ks = () => {
            let ss, cs = new us.e,
              Es = null;
            const os = () => {
              cs && (Gs && cs.removeEventListener("progress", Gs), ss && cs.removeEventListener("readystatechange", ss), cs.removeEventListener("loadend", ks))
            };
            let ks = () => {
              os(), qs.onCompleteObservable.notifyObservers(qs), qs.onCompleteObservable.clear(), Gs = void 0, ss = null, ks = null, bs = void 0, Zs = void 0, ws = void 0
            };
            qs.abort = () => {
              xs = !0, ks && ks(), cs && cs.readyState !== (XMLHttpRequest.DONE || 4) && cs.abort(), null !== Es && (clearTimeout(Es), Es = null), cs = null
            };
            const Qs = ss => {
                const ws = ss.message || "Unknown error";
                bs && cs ? bs(new Ms(ws, cs)) : Ps.c.Error(ws)
              },
              ls = Ps => {
                if (cs) {
                  if (cs.open("GET", Us), Zs) try {
                    Zs(cs)
                  } catch (qs) {
                    return void Qs(qs)
                  }
                  Ks && (cs.responseType = "arraybuffer"), Gs && cs.addEventListener("progress", Gs), ks && cs.addEventListener("loadend", ks), ss = () => {
                    if (!xs && cs && cs.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (ss && cs.removeEventListener("readystatechange", ss), cs.status >= 200 && cs.status < 300 || 0 === cs.status && (!(0, ns.i)() || Os())) {
                        const ss = Ks ? cs.response : cs.responseText;
                        if (null !== ss) {
                          try {
                            ws && ws(ss, cs)
                          } catch (qs) {
                            Qs(qs)
                          }
                          return
                        }
                      }
                      const Gs = Cs.DefaultRetryStrategy;
                      if (Gs) {
                        const ss = Gs(Us, cs, Ps);
                        if (-1 !== ss) return os(), cs = new us.e, void(Es = setTimeout((() => ls(Ps + 1)), ss))
                      }
                      const Zs = new Ms("Error status: " + cs.status + " " + cs.statusText + " - Unable to load " + Us, cs);
                      bs && bs(Zs)
                    }
                  }, cs.addEventListener("readystatechange", ss), cs.send()
                }
              };
            ls(0)
          };
        if (Es && Es.enableSceneOffline && !ss.startsWith("blob:")) {
          const us = ss => {
              ss && ss.status > 400 ? bs && bs(ss) : ks()
            },
            ns = () => {
              Es && Es.loadFile(Cs.BaseUrl + ss, (ss => {
                !xs && ws && ws(ss), qs.onCompleteObservable.notifyObservers(qs)
              }), Gs ? ss => {
                !xs && Gs && Gs(ss)
              } : void 0, us, Ks)
            };
          Es.open(ns, us)
        } else ks();
        return qs
      },
      zs = ss => {
        const {
          match: ws,
          type: Gs
        } = es(ss);
        if (ws) return Gs || void 0;
        const us = ss.lastIndexOf(".");
        switch (ss.substring(us + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "iL":
            return "model/gltf+json";
          case "jpg":
          case "jpeg":
            return "image/jpeg";
          case "png":
            return "image/png";
          case "webp":
            return "image/webp";
          case "ktx":
            return "image/ktx";
          case "ktx2":
            return "image/ktx2";
          case "avif":
            return "image/avif";
          default:
            return
        }
      },
      Os = () => "undefined" !== typeof location && "file:" === location.protocol,
      Is = ss => ks.test(ss),
      es = ss => {
        const ws = ks.exec(ss);
        if (null === ws || 0 === ws.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: ws[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function Bs(ss) {
      return (0, bs.c)(ss.split(",")[1])
    }
    const Hs = ss => (0, bs.g)(ss.split(",")[1]);
    let Ts;
    const hs = (ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) => {
      Ts = {
        DecodeBase64UrlToBinary: ss,
        DecodeBase64UrlToString: ws,
        DefaultRetryStrategy: Gs.DefaultRetryStrategy,
        BaseUrl: Gs.BaseUrl,
        CorsBehavior: Gs.CorsBehavior,
        PreprocessUrl: Gs.PreprocessUrl,
        IsBase64DataUrl: us,
        IsFileURL: ns,
        LoadFile: cs,
        LoadImage: Es,
        ReadFile: Ks,
        RequestFile: bs,
        SetCorsBehavior: os
      }, Object.defineProperty(Ts, "DefaultRetryStrategy", {
        get: function() {
          return Gs.DefaultRetryStrategy
        },
        set: function(ss) {
          Gs.DefaultRetryStrategy = ss
        }
      }), Object.defineProperty(Ts, "BaseUrl", {
        get: function() {
          return Gs.BaseUrl
        },
        set: function(ss) {
          Gs.BaseUrl = ss
        }
      }), Object.defineProperty(Ts, "PreprocessUrl", {
        get: function() {
          return Gs.PreprocessUrl
        },
        set: function(ss) {
          Gs.PreprocessUrl = ss
        }
      }), Object.defineProperty(Ts, "CorsBehavior", {
        get: function() {
          return Gs.CorsBehavior
        },
        set: function(ss) {
          Gs.CorsBehavior = ss
        }
      })
    };
    let Ss = !1;

    function ts() {
      Ss || (Ss = !0, hs(Bs, Hs, Cs, Is, Os, ys, rs, Ds, Fs, ms), Zs.c.loadFile = ys, Zs.c.loadImage = rs, Us.l.loadFile = ys)
    }
  },
  44575: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      f: () => cs,
      i: () => Es
    });
    let us = null;

    function ns() {
      if (us) return us;
      const ss = new ArrayBuffer(4),
        ws = new Float32Array(ss),
        Gs = new Uint32Array(ss),
        ns = new Uint32Array(512),
        cs = new Uint32Array(512);
      for (let us = 0; us < 256; ++us) {
        const ss = us - 127;
        ss < -24 ? (ns[us] = 0, ns[256 | us] = 32768, cs[us] = 24, cs[256 | us] = 24) : ss < -14 ? (ns[us] = 1024 >> -ss - 14, ns[256 | us] = 1024 >> -ss - 14 | 32768, cs[us] = -ss - 1, cs[256 | us] = -ss - 1) : ss <= 15 ? (ns[us] = ss + 15 << 10, ns[256 | us] = ss + 15 << 10 | 32768, cs[us] = 13, cs[256 | us] = 13) : ss < 128 ? (ns[us] = 31744, ns[256 | us] = 64512, cs[us] = 24, cs[256 | us] = 24) : (ns[us] = 31744, ns[256 | us] = 64512, cs[us] = 13, cs[256 | us] = 13)
      }
      const Es = new Uint32Array(2048),
        Ks = new Uint32Array(64),
        bs = new Uint32Array(64);
      for (let us = 1; us < 1024; ++us) {
        let ss = us << 13,
          ws = 0;
        for (; 0 === (8388608 & ss);) ss <<= 1, ws -= 8388608;
        ss &= -8388609, ws += 947912704, Es[us] = ss | ws
      }
      for (let us = 1024; us < 2048; ++us) Es[us] = 939524096 + (us - 1024 << 13);
      for (let us = 1; us < 31; ++us) Ks[us] = us << 23;
      Ks[31] = 1199570944, Ks[32] = 2147483648;
      for (let us = 33; us < 63; ++us) Ks[us] = 2147483648 + (us - 32 << 23);
      Ks[63] = 3347054592;
      for (let us = 1; us < 64; ++us) 32 !== us && (bs[us] = 1024);
      return us = {
        floatView: ws,
        uint32View: Gs,
        baseTable: ns,
        shiftTable: cs,
        mantissaTable: Es,
        exponentTable: Ks,
        offsetTable: bs
      }, us
    }
    const cs = 65504;

    function Es(ss) {
      const ws = ns();
      ws.floatView[0] = ss;
      const Gs = ws.uint32View[0],
        us = Gs >> 23 & 511;
      return ws.baseTable[us] + ((8388607 & Gs) >> ws.shiftTable[us])
    }

    function Ks(ss) {
      const ws = ns();
      return ws.uint32View[0] = ws.mantissaTable[ws.offsetTable[ss >> 10] + (1023 & ss)] + ws.exponentTable[ss >> 10], ws.floatView[0]
    }
  },
  44567: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      g: () => ns,
      h: () => us
    });
    const us = ss => {
        const ws = ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss);
        return "function" === typeof ws.toBase64 ? ws.toBase64() : function(ss) {
          const ws = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let Gs, us, ns, cs, Es, Ks, bs, os = "",
            Zs = 0;
          for (; Zs < ss.length;) Gs = ss[Zs++], us = Zs < ss.length ? ss[Zs++] : Number.NaN, ns = Zs < ss.length ? ss[Zs++] : Number.NaN, cs = Gs >> 2, Es = (3 & Gs) << 4 | us >> 4, Ks = (15 & us) << 2 | ns >> 6, bs = 63 & ns, isNaN(us) ? Ks = bs = 64 : isNaN(ns) && (bs = 64), os += ws.charAt(cs) + ws.charAt(Es) + ws.charAt(Ks) + ws.charAt(bs);
          return os
        }(ws)
      },
      ns = ss => atob(ss),
      cs = ss => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(ss).buffer : function(ss) {
        const ws = ns(ss),
          Gs = ws.length,
          us = new Uint8Array(new ArrayBuffer(Gs));
        for (let ns = 0; ns < Gs; ns++) us[ns] = ws.charCodeAt(ns);
        return us.buffer
      }(ss)
  },
  44398: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      d: () => Es
    });
    let us = [];
    class ns {
      static SetImmediate(ss) {
        0 === us.length && setTimeout((() => {
          const ss = us;
          us = [];
          for (const ws of ss) ws()
        }), 1), us.push(ss)
      }
    }

    function cs(ss, ws, Gs) {
      try {
        if (ss()) return ws(), !0
      } catch (us) {
        return Gs?.(us), !0
      }
      return !1
    }
    const Es = function(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Es = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && cs(ss, ws, Gs)) return null;
      const Ks = setInterval((() => {
        cs(ss, ws, Gs) ? clearInterval(Ks) : (ns -= us, ns < 0 && (clearInterval(Ks), Gs?.(new Error("Operation timed out after maximum retries. " + (Es || "")), !0)))
      }), us);
      return () => clearInterval(Ks)
    }
  },
  44558: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(us.CustomRequestHeaders).length > 0 || us.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(ss) {
        return ss = (ss = ss.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(ss) {
        return us.SkipRequestModificationForBabylonCDN && (ss.includes("preview.babylonjs.com") || ss.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(ss) {
        const ws = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (us._ShouldSkipRequestModifications(ss)) return {
          url: ss,
          headers: ws
        };
        for (const ns in us.CustomRequestHeaders) {
          const ss = us.CustomRequestHeaders[ns];
          ss && (ws[ns] = ss)
        }
        const Gs = {
          setRequestHeader: (ss, Gs) => {
            ws[ss] = Gs
          }
        };
        for (const ns of us.CustomRequestModifiers) {
          if (us._ShouldSkipRequestModifications(ss)) break;
          const ws = ns(Gs, ss);
          "string" === typeof ws && (ss = ws)
        }
        return {
          url: ss,
          headers: ws
        }
      }
      static async FetchAsync(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gs = ws.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: ns,
            headers: cs
          } = us._CollectCustomizations(us._CleanUrl(ss), ws.headers ?? {});
          return await fetch(ns, {
            method: Gs,
            headers: cs,
            body: ws.body ?? void 0
          })
        }
        return await new Promise(((ns, cs) => {
          const Es = new us;
          Es.responseType = "arraybuffer", Es.addEventListener("readystatechange", (() => {
            if (4 === Es.readyState)
              if (Es.status >= 200 && Es.status < 300) {
                const ss = "undefined" !== typeof Headers ? new Headers : void 0,
                  ws = Es.getResponseHeader("Content-Type");
                ws && ss && ss.set("Content-Type", ws), "undefined" !== typeof Response ? ns(new Response(Es.response, {
                  status: Es.status,
                  statusText: Es.statusText,
                  headers: ss
                })) : ns({
                  ok: !0,
                  status: Es.status,
                  statusText: Es.statusText,
                  headers: {
                    get: ss => Es.getResponseHeader(ss)
                  },
                  arrayBuffer: async () => await Promise.resolve(Es.response)
                })
              } else cs(new Error(`HTTP ${Es.status} loading '${Es.requestURL}': ${Es.statusText}`))
          })), Es.open(Gs, ss, ws.headers), Es.send(ws.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(ss) {
        this._xhr.onprogress = ss
      }
      get readyState() {
        return this._xhr.readyState
      }
      get status() {
        return this._xhr.status
      }
      get statusText() {
        return this._xhr.statusText
      }
      get response() {
        return this._xhr.response
      }
      get responseURL() {
        return this._xhr.responseURL
      }
      get responseText() {
        return this._xhr.responseText
      }
      get responseType() {
        return this._xhr.responseType
      }
      set responseType(ss) {
        this._xhr.responseType = ss
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(ss) {
        this._xhr.timeout = ss
      }
      addEventListener(ss, ws, Gs) {
        this._xhr.addEventListener(ss, ws, Gs)
      }
      removeEventListener(ss, ws, Gs) {
        this._xhr.removeEventListener(ss, ws, Gs)
      }
      abort() {
        this._xhr.abort()
      }
      send(ss) {
        this._xhr.send(ss)
      }
      open(ss, ws, Gs) {
        const {
          url: ns,
          headers: cs
        } = us._CollectCustomizations(ws, Gs);
        this._requestURL = us._CleanUrl(ns), this._xhr.open(ss, this._requestURL, !0);
        for (const us in cs) this._xhr.setRequestHeader(us, cs[us])
      }
      setRequestHeader(ss, ws) {
        this._xhr.setRequestHeader(ss, ws)
      }
      getResponseHeader(ss) {
        return this._xhr.getResponseHeader(ss)
      }
    }
    us.CustomRequestHeaders = {}, us.CustomRequestModifiers = new Array, us.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);