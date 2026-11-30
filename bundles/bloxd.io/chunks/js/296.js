export const id = 296;
export const ids = [296];
export const modules = {
  42466: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      g: () => Hs,
      j: () => Fs,
      k: () => Bs,
      o: () => vs,
      p: () => ls,
      r: () => Us
    });
    var Ts = fs(40759),
      ws = fs(42472);

    function Ds(ss, Qs, fs, Ts) {
      switch (Qs) {
        case 5120: {
          let Qs = ss.getInt8(fs);
          return Ts && (Qs = Math.max(Qs / 127, -1)), Qs
        }
        case 5121: {
          let Qs = ss.getUint8(fs);
          return Ts && (Qs /= 255), Qs
        }
        case 5122: {
          let Qs = ss.getInt16(fs, !0);
          return Ts && (Qs = Math.max(Qs / 32767, -1)), Qs
        }
        case 5123: {
          let Qs = ss.getUint16(fs, !0);
          return Ts && (Qs /= 65535), Qs
        }
        case 5131:
          return (0, ws.c)(ss.getUint16(fs, !0));
        case 5124:
          return ss.getInt32(fs, !0);
        case 5125:
          return ss.getUint32(fs, !0);
        case 5126:
          return ss.getFloat32(fs, !0);
        default:
          throw new Error(`Invalid component type ${Qs}`)
      }
    }

    function Ks(ss, Qs, fs, Ts, Ds) {
      switch (Qs) {
        case 5120:
          Ts && (Ds = Math.round(127 * Ds)), ss.setInt8(fs, Ds);
          break;
        case 5121:
          Ts && (Ds = Math.round(255 * Ds)), ss.setUint8(fs, Ds);
          break;
        case 5122:
          Ts && (Ds = Math.round(32767 * Ds)), ss.setInt16(fs, Ds, !0);
          break;
        case 5123:
          Ts && (Ds = Math.round(65535 * Ds)), ss.setUint16(fs, Ds, !0);
          break;
        case 5131:
          ss.setUint16(fs, (0, ws.e)(Ds), !0);
          break;
        case 5124:
          ss.setInt32(fs, Ds, !0);
          break;
        case 5125:
          ss.setUint32(fs, Ds, !0);
          break;
        case 5126:
          ss.setFloat32(fs, Ds, !0);
          break;
        default:
          throw new Error(`Invalid component type ${Qs}`)
      }
    }

    function ls(ss) {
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

    function Fs(ss, Qs, fs, Ts, ws, Fs, vs, Us) {
      const Hs = new Array(Ts),
        as = new Array(Ts);
      if (ss instanceof Array) {
        let ws = Qs / 4;
        const Ds = fs / 4;
        for (let Qs = 0; Qs < Fs; Qs += Ts) {
          for (let Qs = 0; Qs < Ts; Qs++) Hs[Qs] = as[Qs] = ss[ws + Qs];
          Us(as, Qs);
          for (let Qs = 0; Qs < Ts; Qs++) Hs[Qs] !== as[Qs] && (ss[ws + Qs] = as[Qs]);
          ws += Ds
        }
      } else {
        const Bs = ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
          Os = ls(ws);
        for (let ss = 0; ss < Fs; ss += Ts) {
          for (let ss = 0, fs = Qs; ss < Ts; ss++, fs += Os) Hs[ss] = as[ss] = Ds(Bs, ws, fs, vs);
          Us(as, ss);
          for (let ss = 0, fs = Qs; ss < Ts; ss++, fs += Os) Hs[ss] !== as[ss] && Ks(Bs, ws, fs, vs, as[ss]);
          Qs += fs
        }
      }
    }

    function vs(ss, Qs, fs, ws, Ds, Ks, vs, Us) {
      const Hs = Qs * ls(fs),
        as = vs * Qs;
      if (5126 !== fs || Ds !== Hs) {
        const Ts = new Float32Array(as);
        return Fs(ss, ws, Ds, Qs, fs, as, Ks, ((ss, fs) => {
          for (let ws = 0; ws < Qs; ws++) Ts[fs + ws] = ss[ws]
        })), Ts
      }
      if (!(ss instanceof Array || ss instanceof Float32Array) || 0 !== ws || ss.length !== as) {
        if (ss instanceof Array) {
          const Qs = ws / 4;
          return ss.slice(Qs, Qs + as)
        }
        if (ArrayBuffer.isView(ss)) {
          const Qs = ss.byteOffset + ws;
          return 0 !== (3 & Qs) && (Ts.e.Warn("Float array must be aligned to 4-bytes border"), Us = !0), Us ? new Float32Array(ss.buffer.slice(Qs, Qs + as * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ss.buffer, Qs, as)
        }
        return new Float32Array(ss, ws, as)
      }
      return Us ? ss.slice() : ss
    }

    function Us(ss, Qs, fs, ws, Ds, Ks, vs) {
      const Us = ls(fs),
        Hs = function(ss) {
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
        }(fs),
        as = Ks * Qs;
      if (Array.isArray(ss)) {
        if (0 !== (3 & ws) || 0 !== (3 & Ds)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const Ts = ws / 4,
          ls = Ds / 4;
        if (Ts + (Ks - 1) * ls + Qs > ss.length) throw new Error("Last accessed index is out of bounds.");
        if (ls < Qs) throw new Error("Data stride cannot be smaller than the component size.");
        if (ls !== Qs) {
          const Ts = new Hs(as);
          return Fs(ss, ws, Ds, Qs, fs, as, !1, ((ss, fs) => {
            for (let ws = 0; ws < Qs; ws++) Ts[fs + ws] = ss[ws]
          })), Ts
        }
        return new Hs(ss.slice(Ts, Ts + as))
      }
      let Bs, Os = ws;
      ArrayBuffer.isView(ss) ? (Bs = ss.buffer, Os += ss.byteOffset) : Bs = ss;
      if (Os + (Ks - 1) * Ds + Qs * Us > Bs.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const As = Qs * Us;
      if (Ds < As) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Ds !== As) {
        const ss = new Hs(as),
          fs = new Uint8Array(Bs, Os),
          Ts = new Uint8Array(ss.buffer),
          ws = Qs * Us;
        for (let Qs = 0, ls = 0, Fs = 0; Qs < Ks; Qs++, ls += Ds, Fs += ws) Ts.set(fs.subarray(ls, ls + ws), Fs);
        return ss
      }
      return 1 !== Us && 0 !== (Os & Us - 1) && (Ts.e.Warn("Array must be aligned to border of element size. Data will be copied."), vs = !0), vs ? new Hs(Bs.slice(Os, Os + as * Us)) : new Hs(Bs, Os, as)
    }

    function Hs(ss, Qs, fs, ws, Ds, Ks, vs, Us) {
      const Hs = Qs * ls(fs),
        as = vs * Qs;
      if (Us.length !== as) throw new Error("Output length is not valid");
      if (5126 === fs && Ds === Hs)
        if (ss instanceof Array) {
          const Qs = ws / 4;
          Us.set(ss, Qs)
        } else if (ArrayBuffer.isView(ss)) {
        const Qs = ss.byteOffset + ws;
        if (0 !== (3 & Qs)) return Ts.e.Warn("Float array must be aligned to 4-bytes border"), void Us.set(new Float32Array(ss.buffer.slice(Qs, Qs + as * Float32Array.BYTES_PER_ELEMENT)));
        const fs = new Float32Array(ss.buffer, Qs, as);
        Us.set(fs)
      } else {
        const Qs = new Float32Array(ss, ws, as);
        Us.set(Qs)
      } else Fs(ss, ws, Ds, Qs, fs, as, Ks, ((ss, fs) => {
        for (let Ts = 0; Ts < Qs; Ts++) Us[fs + Ts] = ss[Ts]
      }))
    }

    function as(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(ss)) {
        for (let ws = 0; ws < Qs; ws++)
          if (ss[fs + ws] - Ts > 65535) return !0;
        return !1
      }
      return 4 === ss.BYTES_PER_ELEMENT
    }

    function Bs(ss) {
      const Qs = ss.buffer;
      if (Qs instanceof ArrayBuffer) return ss;
      const fs = new ArrayBuffer(ss.byteLength);
      return new Uint8Array(fs).set(new Uint8Array(Qs, ss.byteOffset, ss.byteLength)), fs
    }
  },
  42287: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ks,
      g: () => Gs,
      n: () => Cs,
      k: () => us,
      p: () => Is
    });
    class Ts {
      constructor() {
        this.children = []
      }
      isValid(ss) {
        return !0
      }
      process(ss, Qs, fs) {
        let Ts = "";
        if (this.line) {
          let fs = this.line;
          const ws = Qs.processor;
          if (ws) {
            ws.lineProcessor && (fs = ws.lineProcessor(fs, Qs.isFragment, Qs.processingContext));
            const Ts = Qs.processor?.attributeKeywordName ?? "attribute",
              Ds = Qs.isFragment && Qs.processor?.varyingFragmentKeywordName ? Qs.processor?.varyingFragmentKeywordName : !Qs.isFragment && Qs.processor?.varyingVertexKeywordName ? Qs.processor?.varyingVertexKeywordName : "varying";
            if (!Qs.isFragment && ws.attributeProcessor && this.line.startsWith(Ts)) fs = ws.attributeProcessor(this.line, ss, Qs.processingContext);
            else if (ws.varyingProcessor && (ws.varyingCheck?.(this.line, Qs.isFragment) || !ws.varyingCheck && this.line.startsWith(Ds))) fs = ws.varyingProcessor(this.line, Qs.isFragment, ss, Qs.processingContext);
            else if (ws.uniformProcessor && ws.uniformRegexp && ws.uniformRegexp.test(this.line)) Qs.lookForClosingBracketForUniformBuffer || (fs = ws.uniformProcessor(this.line, Qs.isFragment, ss, Qs.processingContext));
            else if (ws.uniformBufferProcessor && ws.uniformBufferRegexp && ws.uniformBufferRegexp.test(this.line)) Qs.lookForClosingBracketForUniformBuffer || (fs = ws.uniformBufferProcessor(this.line, Qs.isFragment, Qs.processingContext), Qs.lookForClosingBracketForUniformBuffer = !0);
            else if (ws.textureProcessor && ws.textureRegexp && ws.textureRegexp.test(this.line)) fs = ws.textureProcessor(this.line, Qs.isFragment, ss, Qs.processingContext);
            else if ((ws.uniformProcessor || ws.uniformBufferProcessor) && this.line.startsWith("uniform") && !Qs.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? ws.uniformProcessor && (fs = ws.uniformProcessor(this.line, Qs.isFragment, ss, Qs.processingContext)) : ws.uniformBufferProcessor && (fs = ws.uniformBufferProcessor(this.line, Qs.isFragment, Qs.processingContext), Qs.lookForClosingBracketForUniformBuffer = !0)
            }
            Qs.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Qs.lookForClosingBracketForUniformBuffer = !1, ws.endOfUniformBufferProcessor && (fs = ws.endOfUniformBufferProcessor(this.line, Qs.isFragment, Qs.processingContext)))
          }
          Ts += fs + "\n"
        }
        for (const ws of this.children) Ts += ws.process(ss, Qs, fs);
        return this.additionalDefineKey && (ss[this.additionalDefineKey] = this.additionalDefineValue || "true", fs[this.additionalDefineKey] = ss[this.additionalDefineKey]), Ts
      }
    }
    class ws {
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
        for (const Qs of ss) {
          if (!Qs || "\r" === Qs) continue;
          if ("#" === Qs[0]) {
            this._lines.push(Qs);
            continue
          }
          const ss = Qs.trim();
          if (!ss) continue;
          if (ss.startsWith("//")) {
            this._lines.push(Qs);
            continue
          }
          const fs = ss.indexOf(";");
          if (-1 === fs) this._lines.push(ss);
          else if (fs === ss.length - 1) ss.length > 1 && this._lines.push(ss);
          else {
            const ss = Qs.split(";");
            for (let Qs = 0; Qs < ss.length; Qs++) {
              let fs = ss[Qs];
              fs && (fs = fs.trim(), fs && this._lines.push(fs + (Qs !== ss.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Ds extends Ts {
      process(ss, Qs, fs) {
        for (let Ts = 0; Ts < this.children.length; Ts++) {
          const ws = this.children[Ts];
          if (ws.isValid(ss)) return ws.process(ss, Qs, fs)
        }
        return ""
      }
    }
    class Ks extends Ts {
      isValid(ss) {
        return this.testExpression.isTrue(ss)
      }
    }
    class ls {
      isTrue(ss) {
        return !0
      }
      static postfixToInfix(ss) {
        const Qs = [];
        for (const fs of ss)
          if (void 0 === ls._OperatorPriority[fs]) Qs.push(fs);
          else {
            const ss = Qs[Qs.length - 1],
              Ts = Qs[Qs.length - 2];
            Qs.length -= 2, Qs.push(`(${Ts}${fs}${ss})`)
          } return Qs[Qs.length - 1]
      }
      static infixToPostfix(ss) {
        const Qs = ls._InfixToPostfixCache.get(ss);
        if (Qs) return Qs.accessTime = Date.now(), Qs.result;
        if (!ss.includes("&&") && !ss.includes("||") && !ss.includes(")") && !ss.includes("(")) return [ss];
        const fs = [];
        let Ts = -1;
        const ws = () => {
            Us = Us.trim(), "" !== Us && (fs.push(Us), Us = "")
          },
          Ds = ss => {
            Ts < ls._Stack.length - 1 && (ls._Stack[++Ts] = ss)
          },
          Ks = () => ls._Stack[Ts],
          Fs = () => -1 === Ts ? "!!INVALID EXPRESSION!!" : ls._Stack[Ts--];
        let vs = 0,
          Us = "";
        for (; vs < ss.length;) {
          const Qs = ss.charAt(vs),
            Hs = vs < ss.length - 1 ? ss.substring(vs, 2 + vs) : "";
          if ("(" === Qs) Us = "", Ds(Qs);
          else if (")" === Qs) {
            for (ws(); - 1 !== Ts && "(" !== Ks();) fs.push(Fs());
            Fs()
          } else if (ls._OperatorPriority[Hs] > 1) {
            for (ws(); - 1 !== Ts && ls._OperatorPriority[Ks()] >= ls._OperatorPriority[Hs];) fs.push(Fs());
            Ds(Hs), vs++
          } else Us += Qs;
          vs++
        }
        for (ws(); - 1 !== Ts;) "(" === Ks() ? Fs() : fs.push(Fs());
        return ls._InfixToPostfixCache.size >= ls.InfixToPostfixCacheLimitSize && ls.ClearCache(), ls._InfixToPostfixCache.set(ss, {
          result: fs,
          accessTime: Date.now()
        }), fs
      }
      static ClearCache() {
        const ss = Array.from(ls._InfixToPostfixCache.entries()).sort(((ss, Qs) => ss[1].accessTime - Qs[1].accessTime));
        for (let Qs = 0; Qs < ls.InfixToPostfixCacheCleanupSize; Qs++) ls._InfixToPostfixCache.delete(ss[Qs][0])
      }
    }
    ls.InfixToPostfixCacheLimitSize = 5e4, ls.InfixToPostfixCacheCleanupSize = 25e3, ls._InfixToPostfixCache = new Map, ls._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, ls._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class Fs extends ls {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = ss, this.not = Qs
      }
      isTrue(ss) {
        let Qs = void 0 !== ss[this.define];
        return this.not && (Qs = !Qs), Qs
      }
    }
    class vs extends ls {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) || this.rightOperand.isTrue(ss)
      }
    }
    class Us extends ls {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) && this.rightOperand.isTrue(ss)
      }
    }
    class Hs extends ls {
      constructor(ss, Qs, fs) {
        super(), this.define = ss, this.operand = Qs, this.testValue = fs
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(ss) {
        let Qs = !1;
        const fs = parseInt(void 0 != ss[this.define] ? ss[this.define] : this.define),
          Ts = parseInt(void 0 != ss[this.testValue] ? ss[this.testValue] : this.testValue);
        if (isNaN(fs) || isNaN(Ts)) return !1;
        switch (this.operand) {
          case ">":
            Qs = fs > Ts;
            break;
          case "<":
            Qs = fs < Ts;
            break;
          case "<=":
            Qs = fs <= Ts;
            break;
          case ">=":
            Qs = fs >= Ts;
            break;
          case "==":
            Qs = fs === Ts;
            break;
          case "!=":
            Qs = fs !== Ts
        }
        return Qs
      }
    }
    var as = fs(42282),
      Bs = fs(42277);
    const Os = /defined\s*?\((.+?)\)/g,
      As = /defined\s*?\[(.+?)\]/g,
      Ms = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      ys = /__decl__/,
      es = /light\{X\}.(\w*)/g,
      ns = /\{X\}/g,
      Ns = [],
      cs = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function Gs(ss) {
      ss.processor && ss.processor.initializeShaders && ss.processor.initializeShaders(ss.processingContext)
    }

    function Cs(ss, Qs, fs, Ts) {
      Qs.processor?.preProcessShaderCode && (ss = Qs.processor.preProcessShaderCode(ss, Qs.isFragment)), us(ss, Qs, (ss => {
        Qs.processCodeAfterIncludes && (ss = Qs.processCodeAfterIncludes(Qs.isFragment ? "fragment" : "vertex", ss, Qs.defines));
        const ws = function(ss, Qs, fs) {
          let Ts = function(ss, Qs) {
            if (Qs.processor?.noPrecision) return ss;
            const fs = Qs.shouldUseHighPrecisionShader; - 1 === ss.indexOf("precision highp float") ? ss = fs ? "precision highp float;\n" + ss : "precision mediump float;\n" + ss : fs || (ss = ss.replace("precision highp float", "precision mediump float"));
            return ss
          }(ss, Qs);
          if (!Qs.processor) return Ts;
          if (0 === Qs.processor.shaderLanguage && -1 !== Ts.indexOf("#version 3") && (Ts = Ts.replace("#version 300 es", ""), !Qs.processor.parseGLES3)) return Ts;
          const ws = Qs.defines,
            Ds = rs(Qs, fs);
          Qs.processor.preProcessor && (Ts = Qs.processor.preProcessor(Ts, ws, Ds, Qs.isFragment, Qs.processingContext));
          const Ks = {};
          Ts = ts(Ts, Ds, Qs, Ks), Qs.processor.postProcessor && (Ts = Qs.processor.postProcessor(Ts, ws, Qs.isFragment, Qs.processingContext, fs ? {
            drawBuffersExtensionDisabled: !fs.getCaps().drawBuffersExtension
          } : {}, Ds, Ks));
          fs?._features.needShaderCodeInlining && (Ts = fs.inlineShaderCode(Ts));
          return Ts
        }(ss, Qs, Ts);
        fs(ws, ss)
      }))
    }

    function ks(ss, Qs, fs) {
      return fs.processor && fs.processor.finalizeShaders ? fs.processor.finalizeShaders(ss, Qs, fs.processingContext) : {
        vertexCode: ss,
        fragmentCode: Qs
      }
    }

    function hs(ss) {
      const Qs = /defined\((.+)\)/.exec(ss);
      if (Qs && Qs.length) return new Fs(Qs[1].trim(), "!" === ss[0]);
      const fs = ["==", "!=", ">=", "<=", "<", ">"];
      let Ts = "",
        ws = 0;
      for (Ts of fs)
        if (ws = ss.indexOf(Ts), ws > -1) break;
      if (-1 === ws) return new Fs(ss);
      const Ds = ss.substring(0, ws).trim(),
        Ks = ss.substring(ws + Ts.length).trim();
      return new Hs(Ds, Ts, Ks)
    }

    function Zs(ss, Qs) {
      const fs = new Ks,
        Ts = ss.substring(0, Qs);
      let ws = ss.substring(Qs);
      return ws = ws.substring(0, (ws.indexOf("//") + 1 || ws.length + 1) - 1).trim(), fs.testExpression = "#ifdef" === Ts ? new Fs(ws) : "#ifndef" === Ts ? new Fs(ws, !0) : function(ss) {
        ss = ss.replace(Os, "defined[$1]");
        const Qs = ls.infixToPostfix(ss),
          fs = [];
        for (const ws of Qs)
          if ("||" !== ws && "&&" !== ws) fs.push(ws);
          else if (fs.length >= 2) {
          let ss = fs[fs.length - 1],
            Qs = fs[fs.length - 2];
          fs.length -= 2;
          const Ts = "&&" == ws ? new Us : new vs;
          "string" === typeof ss && (ss = ss.replace(As, "defined($1)")), "string" === typeof Qs && (Qs = Qs.replace(As, "defined($1)")), Ts.leftOperand = "string" === typeof Qs ? hs(Qs) : Qs, Ts.rightOperand = "string" === typeof ss ? hs(ss) : ss, fs.push(Ts)
        }
        let Ts = fs[fs.length - 1];
        return "string" === typeof Ts && (Ts = Ts.replace(As, "defined($1)")), "string" === typeof Ts ? hs(Ts) : Ts
      }(ws), fs
    }

    function Ls(ss, Qs, fs, ws) {
      let Ds;
      for (; ds(ss, fs, ws);) {
        Ds = ss.currentLine;
        const Ks = Ds.substring(0, 5).toLowerCase();
        if ("#else" === Ks) {
          const fs = new Ts;
          return Qs.children.push(fs), void ds(ss, fs, ws)
        }
        if ("#elif" === Ks) {
          const ss = Zs(Ds, 5);
          Qs.children.push(ss), fs = ss
        }
      }
    }

    function ds(ss, Qs, fs) {
      for (; ss.canRead;) {
        ss.lineIndex++;
        const ws = ss.currentLine;
        if (ws.indexOf("#") >= 0) {
          const Ts = cs.exec(ws);
          if (Ts && Ts.length) {
            switch (Ts[0]) {
              case "#ifdef": {
                const Ts = new Ds;
                Qs.children.push(Ts);
                const Ks = Zs(ws, 6);
                Ts.children.push(Ks), Ls(ss, Ts, Ks, fs);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const Ts = new Ds;
                Qs.children.push(Ts);
                const Ks = Zs(ws, 7);
                Ts.children.push(Ks), Ls(ss, Ts, Ks, fs);
                break
              }
              case "#if": {
                const Ts = new Ds,
                  Ks = Zs(ws, 3);
                Qs.children.push(Ts), Ts.children.push(Ks), Ls(ss, Ts, Ks, fs);
                break
              }
            }
            continue
          }
        }
        const Ks = new Ts;
        if (Ks.line = ws, Qs.children.push(Ks), "#" === ws[0] && "d" === ws[1]) {
          const ss = ws.replace(";", "").split(" ");
          Ks.additionalDefineKey = ss[1], 3 === ss.length && (Ks.additionalDefineValue = ss[2])
        }
      }
      return !1
    }

    function ts(ss, Qs, fs, Ds) {
      const Ks = new Ts,
        ls = new ws;
      return ls.lineIndex = -1, ls.lines = ss.split("\n"), ds(ls, Ks, Ds), Ks.process(Qs, fs, Ds)
    }

    function rs(ss, Qs) {
      const fs = ss.defines,
        Ts = {};
      for (const ws of fs) {
        const ss = ws.replace("#define", "").replace(";", "").trim().split(" ");
        Ts[ss[0]] = ss.length > 1 ? ss[1] : ""
      }
      return 0 === ss.processor?.shaderLanguage && (Ts.GL_ES = "true"), Ts.__VERSION__ = ss.version, Ts[ss.platformName] = "true", (0, Bs.h)(Ts, Qs?.isNDCHalfZRange, Qs?.UDs, Qs?.useExactSrgbConversions), Ts
    }

    function us(ss, Qs, fs) {
      let Ts;
      for (Ns.length = 0; null !== (Ts = Ms.exec(ss));) Ns.push(Ts);
      let ws = [ss],
        Ds = !1;
      for (const ls of Ns) {
        let ss = ls[1];
        if (-1 !== ss.indexOf("__decl__") && (ss = ss.replace(ys, ""), Qs.supportsUniformBuffers && (ss = ss.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ss += "Declaration"), !Qs.includesShadersStore[ss]) {
          const Ts = Qs.shadersRepository + "ShadersInclude/" + ss + ".fx";
          return void Is.loadFile(Ts, (Ts => {
            Qs.includesShadersStore[ss] = Ts, us(ws.join(""), Qs, fs)
          }))
        } {
          let fs = Qs.includesShadersStore[ss];
          if (ls[2]) {
            const ss = ls[3].split(",");
            for (let Qs = 0; Qs < ss.length; Qs += 2) {
              const Ts = new RegExp(ss[Qs], "g"),
                ws = ss[Qs + 1];
              fs = fs.replace(Ts, ws)
            }
          }
          if (ls[4]) {
            const ss = ls[5];
            if (-1 !== ss.indexOf("..")) {
              const Ts = ss.split(".."),
                ws = parseInt(Ts[0]);
              let Ds = parseInt(Ts[1]),
                Ks = fs.slice(0);
              fs = "", isNaN(Ds) && (Ds = Qs.indexParameters[Ts[1]]);
              for (let ss = ws; ss < Ds; ss++) Qs.supportsUniformBuffers || (Ks = Ks.replace(es, ((ss, Qs) => Qs + "{X}"))), fs += Ks.replace(ns, ss.toString()) + "\n"
            } else Qs.supportsUniformBuffers || (fs = fs.replace(es, ((ss, Qs) => Qs + "{X}"))), fs = fs.replace(ns, ss)
          }
          const Ts = [];
          for (const ss of ws) {
            const Qs = ss.split(ls[0]);
            for (let ss = 0; ss < Qs.length - 1; ss++) Ts.push(Qs[ss]), Ts.push(fs);
            Ts.push(Qs[Qs.length - 1])
          }
          ws = Ts, Ds = Ds || fs.indexOf("#include<") >= 0 || fs.indexOf("#include <") >= 0
        }
      }
      Ns.length = 0;
      const Ks = ws.join("");
      Ds ? us(Ks.toString(), Qs, fs) : fs(Ks)
    }
    const Is = {
      loadFile: (ss, Qs, fs, Ts, ws, Ds) => {
        throw (0, as.i)("FileTools")
      }
    }
  },
  42277: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      d: () => Ds,
      h: () => ls,
      i: () => Ks,
      l: () => Fs
    });
    var Ts = fs(42282);
    const ws = {};

    function Ds(ss, Qs) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Qs ? Qs + "\n" : "") + ss
    }

    function Ks(ss, Qs, fs, Ds, Ks, ls, Fs) {
      const vs = Fs || ws.loadFile;
      if (!vs) throw (0, Ts.i)("FileTools");
      return vs(ss, Qs, fs, Ds, Ks, ls)
    }

    function ls(ss, Qs, fs, Ts) {
      if (ss) return Qs ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, fs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(Ts ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
      {
        let ss = "";
        return Qs && (ss += "#define IS_NDC_HALF_ZRANGE"), fs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), Ts && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
      }
    }

    function Fs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ts = arguments.length > 3 ? arguments[3] : void 0;
      switch (ss) {
        case 3: {
          const ss = new Int8Array(Qs);
          return Ts && ss.set(new Int8Array(Ts)), ss
        }
        case 0: {
          const ss = new Uint8Array(Qs);
          return Ts && ss.set(new Uint8Array(Ts)), ss
        }
        case 4: {
          const ss = "number" !== typeof Qs ? new Int16Array(Qs) : new Int16Array(fs ? Qs / 2 : Qs);
          return Ts && ss.set(new Int16Array(Ts)), ss
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const ss = "number" !== typeof Qs ? new Uint16Array(Qs) : new Uint16Array(fs ? Qs / 2 : Qs);
          return Ts && ss.set(new Uint16Array(Ts)), ss
        }
        case 6: {
          const ss = "number" !== typeof Qs ? new Int32Array(Qs) : new Int32Array(fs ? Qs / 4 : Qs);
          return Ts && ss.set(new Int32Array(Ts)), ss
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const ss = "number" !== typeof Qs ? new Uint32Array(Qs) : new Uint32Array(fs ? Qs / 4 : Qs);
          return Ts && ss.set(new Uint32Array(Ts)), ss
        }
        case 1: {
          const ss = "number" !== typeof Qs ? new Float32Array(Qs) : new Float32Array(fs ? Qs / 4 : Qs);
          return Ts && ss.set(new Float32Array(Ts)), ss
        }
      }
      const ws = new Uint8Array(Qs);
      return Ts && ws.set(new Uint8Array(Ts)), ws
    }
  },
  42282: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      f: () => Us,
      h: () => Fs,
      i: () => ws
    });
    const Ts = {};

    function ws(ss) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Ts[ss]) return Ts[ss] = !0, `${ss} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Ds = {};
    let Ks = !1,
      ls = 0;

    function Fs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ts = function() {
        if ((fs || Ks) && 0 === ls) {
          const fs = `${ss}.${Qs}`;
          Ds[fs] || (Ds[fs] = !0, console.warn(`[Babylon.js] ${fs}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return Ts.__isSideEffectStub = !0, Ts
    }

    function vs(ss) {
      return !!ss && !ss.__isSideEffectStub
    }

    function Us(ss, Qs) {
      return {
        get() {},
        set(ss) {
          Object.defineProperty(this, Qs, {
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
  42271: (ss, Qs, fs) => {
    function Ts() {
      return "undefined" !== typeof window
    }

    function ws() {
      return "undefined" !== typeof navigator
    }

    function Ds() {
      return "undefined" !== typeof document
    }

    function Ks(ss) {
      let Qs = "",
        fs = ss.firstChild;
      for (; fs;) 3 === fs.nodeType && (Qs += fs.textContent), fs = fs.nextSibling;
      return Qs
    }
    fs.d(Qs, {
      d: () => Ks,
      f: () => Ds,
      g: () => ws,
      k: () => Ts
    })
  },
  42457: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      e: () => ws,
      h: () => Ds
    });
    class Ts extends Error {}
    Ts._setPrototypeOf = Object.setPrototypeOf || ((ss, Qs) => (ss.__proto__ = Qs, ss));
    const ws = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Ds extends Ts {
      constructor(ss, Qs, fs) {
        super(ss), this.errorCode = Qs, this.innerError = fs, this.name = "RuntimeError", Ts._setPrototypeOf(this, Ds.prototype)
      }
    }
  },
  42441: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => rs,
      c: () => ns,
      e: () => Zs,
      g: () => ds,
      h: () => ks,
      i: () => Gs,
      k: () => Cs,
      o: () => qs,
      s: () => hs,
      t: () => Ns
    });
    var Ts = fs(42448),
      ws = fs(42271),
      Ds = fs(39081);
    class Ks {}
    Ks.FilesToLoad = {};
    var ls = fs(42457),
      Fs = fs(42460),
      vs = fs(39074),
      Us = fs(42277),
      Hs = fs(42287),
      as = fs(40759),
      Bs = fs(42290),
      Os = fs(42466);
    const As = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Ms extends ls.h {
      constructor(ss, Qs) {
        super(ss, ls.e.LoadFileError), this.name = "LoadFileError", ls.d._setPrototypeOf(this, Ms.prototype), Qs instanceof Ts.d ? this.request = Qs : this.file = Qs
      }
    }
    class ys extends ls.h {
      constructor(ss, Qs) {
        super(ss, ls.e.RequestFileError), this.request = Qs, this.name = "RequestFileError", ls.d._setPrototypeOf(this, ys.prototype)
      }
    }
    class es extends ls.h {
      constructor(ss, Qs) {
        super(ss, ls.e.ReadFileError), this.file = Qs, this.name = "ReadFileError", ls.d._setPrototypeOf(this, es.prototype)
      }
    }
    const ns = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (fs, Ts, ws) => 0 !== Ts.status || ws >= ss || -1 !== fs.indexOf("file:") ? -1 : Math.pow(2, ws) * Qs
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: ss => ss,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: ss => ss,
        CleanUrl: ss => ss = ss.replace(/#/gm, "%23")
      },
      Ns = (ss, Qs) => {
        if ((!ss || 0 !== ss.indexOf("data:")) && ns.CorsBehavior)
          if ("string" === typeof ns.CorsBehavior || ns.CorsBehavior instanceof String) Qs.crossOrigin = ns.CorsBehavior;
          else {
            const fs = ns.CorsBehavior(ss);
            fs && (Qs.crossOrigin = fs)
          }
      },
      cs = {
        getRequiredSize: null
      },
      Gs = function(ss, Qs, fs, ws) {
        let Ds, ls = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          Us = arguments.length > 5 ? arguments[5] : void 0,
          Hs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : vs.c.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Hs?._features.forceBitmapOverHTMLImageElement) return fs("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Hs?._features.forceBitmapOverHTMLImageElement && "string" !== typeof ss && "undefined" !== typeof Blob) {
          let Ts;
          if (ss instanceof Blob) Ts = ss;
          else {
            const Qs = ss instanceof ArrayBuffer ? ss : (0, Os.k)(ss);
            Ts = new Blob([Qs], {
              type: ls
            })
          }
          return Hs.createImageBitmap(Ts, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Us
          }).then(Qs).catch((Qs => {
            fs && fs("Error while trying to load image: " + ss, Qs)
          })), null
        }
        let as = !1;
        if (ss instanceof ArrayBuffer || ArrayBuffer.isView(ss))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let Qs;
            Qs = ss instanceof ArrayBuffer ? ss : (0, Os.k)(ss), Ds = URL.createObjectURL(new Blob([Qs], {
              type: ls
            })), as = !0
          } else Ds = `data:${ls};base64,` + (0, Fs.g)(ss);
        else ss instanceof Blob ? (Ds = URL.createObjectURL(ss), as = !0) : (Ds = ns.CleanUrl(ss), Ds = ns.PreprocessUrl(Ds));
        const Bs = Qs => {
          if (fs) {
            const Ts = Ds || ss.toString();
            fs(`Error while trying to load image: ${0===Ts.indexOf("http")||Ts.length<=128?Ts:Ts.slice(0,128)+"..."}`, Qs)
          }
        };
        if (Hs?._features.forceBitmapOverHTMLImageElement) return ks(Ds, (Ts => {
          Hs.createImageBitmap(new Blob([Ts], {
            type: ls
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Us
          }).then((ss => {
            Qs(ss), as && URL.revokeObjectURL(Ds)
          })).catch((Qs => {
            fs && fs("Error while trying to load image: " + ss, Qs)
          }))
        }), void 0, ws || void 0, !0, ((ss, Qs) => {
          Bs(Qs)
        })), null;
        const As = new Image;
        if (cs.getRequiredSize) {
          const Qs = cs.getRequiredSize(ss);
          Qs.width && (As.width = Qs.width), Qs.height && (As.height = Qs.height)
        }
        Ns(Ds, As);
        const Ms = [],
          ys = () => {
            for (const ss of Ms) ss.target.removeEventListener(ss.name, ss.handler);
            Ms.length = 0
          };
        Ms.push({
          target: As,
          name: "load",
          handler: () => {
            ys(), Qs(As), as && As.src && URL.revokeObjectURL(As.src)
          }
        }), Ms.push({
          target: As,
          name: "error",
          handler: ss => {
            ys(), Bs(ss), as && As.src && URL.revokeObjectURL(As.src)
          }
        }), Ms.push({
          target: document,
          name: "securitypolicyviolation",
          handler: ss => {
            if (ss.blockedURI !== As.src || "KH" === ss.disposition) return;
            ys();
            const Qs = new Error(`CSP violation of policy ${ss.effectiveDirective} ${ss.blockedURI}. Current policy is ${ss.originalPolicy}`);
            vs.c.UseFallbackTexture = !1, Bs(Qs), as && As.src && URL.revokeObjectURL(As.src), As.src = ""
          }
        }), (() => {
          for (const ss of Ms) ss.target.addEventListener(ss.name, ss.handler)
        })();
        const es = "blob:" === Ds.substring(0, 5),
          Gs = "data:" === Ds.substring(0, 5),
          Cs = () => {
            es || Gs || !Ts.d.IsCustomRequestAvailable ? As.src = Ds : ks(Ds, ((ss, Qs, fs) => {
              const Ts = new Blob([ss], {
                  type: !ls && fs ? fs : ls
                }),
                ws = URL.createObjectURL(Ts);
              as = !0, As.src = ws
            }), void 0, ws || void 0, !0, ((ss, Qs) => {
              Bs(Qs)
            }))
          },
          hs = () => {
            ws && ws.loadImage(Ds, As)
          };
        if (!es && !Gs && ws && ws.enableTexturesOffline) ws.open(hs, Cs);
        else {
          if (-1 !== Ds.indexOf("file:")) {
            const ss = decodeURIComponent(Ds.substring(5).toLowerCase());
            if (Ks.FilesToLoad[ss] && "undefined" !== typeof URL) {
              try {
                let Qs;
                try {
                  Qs = URL.createObjectURL(Ks.FilesToLoad[ss])
                } catch (Zs) {
                  Qs = URL.createObjectURL(Ks.FilesToLoad[ss])
                }
                As.src = Qs, as = !0
              } catch (Ls) {
                As.src = ""
              }
              return As
            }
          }
          Cs()
        }
        return As
      },
      Cs = (ss, Qs, fs, Ts, ws) => {
        const Ks = new FileReader,
          ls = {
            onCompleteObservable: new Ds.e,
            abort: () => Ks.abort()
          };
        return Ks.onloadend = () => ls.onCompleteObservable.notifyObservers(ls), ws && (Ks.onerror = () => {
          ws(new es(`Unable to read ${ss.name}`, ss))
        }), Ks.onload = ss => {
          Qs(ss.target.result)
        }, fs && (Ks.onprogress = fs), Ts ? Ks.readAsArrayBuffer(ss) : Ks.readAsText(ss), ls
      },
      ks = (ss, Qs, fs, Ts, ws, Fs, vs) => {
        if (ss.name) return Cs(ss, Qs, fs, ws, Fs ? ss => {
          Fs(void 0, ss)
        } : void 0);
        const Us = ss;
        if (-1 !== Us.indexOf("file:")) {
          let ss = decodeURIComponent(Us.substring(5).toLowerCase());
          0 === ss.indexOf("./") && (ss = ss.substring(2));
          const Ts = Ks.FilesToLoad[ss];
          if (Ts) return Cs(Ts, Qs, fs, ws, Fs ? ss => Fs(void 0, new Ms(ss.message, ss.file)) : void 0)
        }
        const {
          match: Hs,
          type: Os
        } = ts(Us);
        if (Hs) {
          const ss = {
            onCompleteObservable: new Ds.e,
            abort: () => () => {}
          };
          try {
            const ss = ws ? rs(Us) : us(Us);
            Qs(ss, void 0, Os)
          } catch (ls) {
            Fs ? Fs(void 0, ls) : as.e.Error(ls.message || "Failed to parse the Data URL")
          }
          return Bs.c.SetImmediate((() => {
            ss.onCompleteObservable.notifyObservers(ss)
          })), ss
        }
        return hs(Us, ((ss, fs) => {
          Qs(ss, fs?.responseURL, fs?.getResponseHeader("content-type"))
        }), fs, Ts, ws, Fs ? ss => {
          Fs(ss.request, new Ms(ss.message, ss.request))
        } : void 0, vs)
      },
      hs = (ss, Qs, fs, Ks, ls, Fs, Us) => {
        null !== Ks && (Ks ?? (Ks = vs.c.LastCreatedScene?.offlineProvider)), ss = ns.CleanUrl(ss), ss = ns.PreprocessUrl(ss);
        const Hs = ns.BaseUrl + ss;
        let Bs = !1;
        const Os = {
            onCompleteObservable: new Ds.e,
            abort: () => Bs = !0
          },
          As = () => {
            let ss, Ds = new Ts.d,
              Ks = null;
            const vs = () => {
              Ds && (fs && Ds.removeEventListener("progress", fs), ss && Ds.removeEventListener("readystatechange", ss), Ds.removeEventListener("loadend", As))
            };
            let As = () => {
              vs(), Os.onCompleteObservable.notifyObservers(Os), Os.onCompleteObservable.clear(), fs = void 0, ss = null, As = null, Fs = void 0, Us = void 0, Qs = void 0
            };
            Os.abort = () => {
              Bs = !0, As && As(), Ds && Ds.readyState !== (XMLHttpRequest.DONE || 4) && Ds.abort(), null !== Ks && (clearTimeout(Ks), Ks = null), Ds = null
            };
            const Ms = ss => {
                const Qs = ss.message || "Unknown error";
                Fs && Ds ? Fs(new ys(Qs, Ds)) : as.e.Error(Qs)
              },
              es = as => {
                if (Ds) {
                  if (Ds.open("GET", Hs), Us) try {
                    Us(Ds)
                  } catch (Os) {
                    return void Ms(Os)
                  }
                  ls && (Ds.responseType = "arraybuffer"), fs && Ds.addEventListener("progress", fs), As && Ds.addEventListener("loadend", As), ss = () => {
                    if (!Bs && Ds && Ds.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (ss && Ds.removeEventListener("readystatechange", ss), Ds.status >= 200 && Ds.status < 300 || 0 === Ds.status && (!(0, ws.k)() || Ls())) {
                        const ss = ls ? Ds.response : Ds.responseText;
                        if (null !== ss) {
                          try {
                            Qs && Qs(ss, Ds)
                          } catch (Os) {
                            Ms(Os)
                          }
                          return
                        }
                      }
                      const fs = ns.DefaultRetryStrategy;
                      if (fs) {
                        const ss = fs(Hs, Ds, as);
                        if (-1 !== ss) return vs(), Ds = new Ts.d, void(Ks = setTimeout((() => es(as + 1)), ss))
                      }
                      const Us = new ys("Error status: " + Ds.status + " " + Ds.statusText + " - Unable to load " + Hs, Ds);
                      Fs && Fs(Us)
                    }
                  }, Ds.addEventListener("readystatechange", ss), Ds.send()
                }
              };
            es(0)
          };
        if (Ks && Ks.enableSceneOffline && !ss.startsWith("blob:")) {
          const Ts = ss => {
              ss && ss.status > 400 ? Fs && Fs(ss) : As()
            },
            ws = () => {
              Ks && Ks.loadFile(ns.BaseUrl + ss, (ss => {
                !Bs && Qs && Qs(ss), Os.onCompleteObservable.notifyObservers(Os)
              }), fs ? ss => {
                !Bs && fs && fs(ss)
              } : void 0, Ts, ls)
            };
          Ks.open(ws, Ts)
        } else As();
        return Os
      },
      Zs = ss => {
        const {
          match: Qs,
          type: fs
        } = ts(ss);
        if (Qs) return fs || void 0;
        const Ts = ss.lastIndexOf(".");
        switch (ss.substring(Ts + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "Mq":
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
      Ls = () => "undefined" !== typeof location && "file:" === location.protocol,
      ds = ss => As.test(ss),
      ts = ss => {
        const Qs = As.exec(ss);
        if (null === Qs || 0 === Qs.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: Qs[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function rs(ss) {
      return (0, Fs.d)(ss.split(",")[1])
    }
    const us = ss => (0, Fs.f)(ss.split(",")[1]);
    let Is;
    const ps = (ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) => {
      Is = {
        DecodeBase64UrlToBinary: ss,
        DecodeBase64UrlToString: Qs,
        DefaultRetryStrategy: fs.DefaultRetryStrategy,
        BaseUrl: fs.BaseUrl,
        CorsBehavior: fs.CorsBehavior,
        PreprocessUrl: fs.PreprocessUrl,
        IsBase64DataUrl: Ts,
        IsFileURL: ws,
        LoadFile: Ds,
        LoadImage: Ks,
        ReadFile: ls,
        RequestFile: Fs,
        SetCorsBehavior: vs
      }, Object.defineProperty(Is, "DefaultRetryStrategy", {
        get: function() {
          return fs.DefaultRetryStrategy
        },
        set: function(ss) {
          fs.DefaultRetryStrategy = ss
        }
      }), Object.defineProperty(Is, "BaseUrl", {
        get: function() {
          return fs.BaseUrl
        },
        set: function(ss) {
          fs.BaseUrl = ss
        }
      }), Object.defineProperty(Is, "PreprocessUrl", {
        get: function() {
          return fs.PreprocessUrl
        },
        set: function(ss) {
          fs.PreprocessUrl = ss
        }
      }), Object.defineProperty(Is, "CorsBehavior", {
        get: function() {
          return fs.CorsBehavior
        },
        set: function(ss) {
          fs.CorsBehavior = ss
        }
      })
    };
    let xs = !1;

    function qs() {
      xs || (xs = !0, ps(rs, us, ns, ds, Ls, ks, Gs, Cs, hs, Ns), Us.b.loadFile = ks, Us.b.loadImage = Gs, Hs.p.loadFile = ks)
    }
  },
  42472: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      d: () => Ds,
      e: () => Ks
    });
    let Ts = null;

    function ws() {
      if (Ts) return Ts;
      const ss = new ArrayBuffer(4),
        Qs = new Float32Array(ss),
        fs = new Uint32Array(ss),
        ws = new Uint32Array(512),
        Ds = new Uint32Array(512);
      for (let Ts = 0; Ts < 256; ++Ts) {
        const ss = Ts - 127;
        ss < -24 ? (ws[Ts] = 0, ws[256 | Ts] = 32768, Ds[Ts] = 24, Ds[256 | Ts] = 24) : ss < -14 ? (ws[Ts] = 1024 >> -ss - 14, ws[256 | Ts] = 1024 >> -ss - 14 | 32768, Ds[Ts] = -ss - 1, Ds[256 | Ts] = -ss - 1) : ss <= 15 ? (ws[Ts] = ss + 15 << 10, ws[256 | Ts] = ss + 15 << 10 | 32768, Ds[Ts] = 13, Ds[256 | Ts] = 13) : ss < 128 ? (ws[Ts] = 31744, ws[256 | Ts] = 64512, Ds[Ts] = 24, Ds[256 | Ts] = 24) : (ws[Ts] = 31744, ws[256 | Ts] = 64512, Ds[Ts] = 13, Ds[256 | Ts] = 13)
      }
      const Ks = new Uint32Array(2048),
        ls = new Uint32Array(64),
        Fs = new Uint32Array(64);
      for (let Ts = 1; Ts < 1024; ++Ts) {
        let ss = Ts << 13,
          Qs = 0;
        for (; 0 === (8388608 & ss);) ss <<= 1, Qs -= 8388608;
        ss &= -8388609, Qs += 947912704, Ks[Ts] = ss | Qs
      }
      for (let Ts = 1024; Ts < 2048; ++Ts) Ks[Ts] = 939524096 + (Ts - 1024 << 13);
      for (let Ts = 1; Ts < 31; ++Ts) ls[Ts] = Ts << 23;
      ls[31] = 1199570944, ls[32] = 2147483648;
      for (let Ts = 33; Ts < 63; ++Ts) ls[Ts] = 2147483648 + (Ts - 32 << 23);
      ls[63] = 3347054592;
      for (let Ts = 1; Ts < 64; ++Ts) 32 !== Ts && (Fs[Ts] = 1024);
      return Ts = {
        floatView: Qs,
        uint32View: fs,
        baseTable: ws,
        shiftTable: Ds,
        mantissaTable: Ks,
        exponentTable: ls,
        offsetTable: Fs
      }, Ts
    }
    const Ds = 65504;

    function Ks(ss) {
      const Qs = ws();
      Qs.floatView[0] = ss;
      const fs = Qs.uint32View[0],
        Ts = fs >> 23 & 511;
      return Qs.baseTable[Ts] + ((8388607 & fs) >> Qs.shiftTable[Ts])
    }

    function ls(ss) {
      const Qs = ws();
      return Qs.uint32View[0] = Qs.mantissaTable[Qs.offsetTable[ss >> 10] + (1023 & ss)] + Qs.exponentTable[ss >> 10], Qs.floatView[0]
    }
  },
  42460: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      f: () => ws,
      g: () => Ts
    });
    const Ts = ss => {
        const Qs = ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss);
        return "function" === typeof Qs.toBase64 ? Qs.toBase64() : function(ss) {
          const Qs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let fs, Ts, ws, Ds, Ks, ls, Fs, vs = "",
            Us = 0;
          for (; Us < ss.length;) fs = ss[Us++], Ts = Us < ss.length ? ss[Us++] : Number.NaN, ws = Us < ss.length ? ss[Us++] : Number.NaN, Ds = fs >> 2, Ks = (3 & fs) << 4 | Ts >> 4, ls = (15 & Ts) << 2 | ws >> 6, Fs = 63 & ws, isNaN(Ts) ? ls = Fs = 64 : isNaN(ws) && (Fs = 64), vs += Qs.charAt(Ds) + Qs.charAt(Ks) + Qs.charAt(ls) + Qs.charAt(Fs);
          return vs
        }(Qs)
      },
      ws = ss => atob(ss),
      Ds = ss => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(ss).buffer : function(ss) {
        const Qs = ws(ss),
          fs = Qs.length,
          Ts = new Uint8Array(new ArrayBuffer(fs));
        for (let ws = 0; ws < fs; ws++) Ts[ws] = Qs.charCodeAt(ws);
        return Ts.buffer
      }(ss)
  },
  42290: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      g: () => Ks
    });
    let Ts = [];
    class ws {
      static SetImmediate(ss) {
        0 === Ts.length && setTimeout((() => {
          const ss = Ts;
          Ts = [];
          for (const Qs of ss) Qs()
        }), 1), Ts.push(ss)
      }
    }

    function Ds(ss, Qs, fs) {
      try {
        if (ss()) return Qs(), !0
      } catch (Ts) {
        return fs?.(Ts), !0
      }
      return !1
    }
    const Ks = function(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Ks = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Ds(ss, Qs, fs)) return null;
      const ls = setInterval((() => {
        Ds(ss, Qs, fs) ? clearInterval(ls) : (ws -= Ts, ws < 0 && (clearInterval(ls), fs?.(new Error("Operation timed out after maximum retries. " + (Ks || "")), !0)))
      }), Ts);
      return () => clearInterval(ls)
    }
  },
  42448: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(Ts.CustomRequestHeaders).length > 0 || Ts.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(ss) {
        return ss = (ss = ss.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(ss) {
        return Ts.SkipRequestModificationForBabylonCDN && (ss.includes("preview.babylonjs.com") || ss.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(ss) {
        const Qs = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (Ts._ShouldSkipRequestModifications(ss)) return {
          url: ss,
          headers: Qs
        };
        for (const ws in Ts.CustomRequestHeaders) {
          const ss = Ts.CustomRequestHeaders[ws];
          ss && (Qs[ws] = ss)
        }
        const fs = {
          setRequestHeader: (ss, fs) => {
            Qs[ss] = fs
          }
        };
        for (const ws of Ts.CustomRequestModifiers) {
          if (Ts._ShouldSkipRequestModifications(ss)) break;
          const Qs = ws(fs, ss);
          "string" === typeof Qs && (ss = Qs)
        }
        return {
          url: ss,
          headers: Qs
        }
      }
      static async FetchAsync(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = Qs.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: ws,
            headers: Ds
          } = Ts._CollectCustomizations(Ts._CleanUrl(ss), Qs.headers ?? {});
          return await fetch(ws, {
            method: fs,
            headers: Ds,
            body: Qs.body ?? void 0
          })
        }
        return await new Promise(((ws, Ds) => {
          const Ks = new Ts;
          Ks.responseType = "arraybuffer", Ks.addEventListener("readystatechange", (() => {
            if (4 === Ks.readyState)
              if (Ks.status >= 200 && Ks.status < 300) {
                const ss = "undefined" !== typeof Headers ? new Headers : void 0,
                  Qs = Ks.getResponseHeader("Content-Type");
                Qs && ss && ss.set("Content-Type", Qs), "undefined" !== typeof Response ? ws(new Response(Ks.response, {
                  status: Ks.status,
                  statusText: Ks.statusText,
                  headers: ss
                })) : ws({
                  ok: !0,
                  status: Ks.status,
                  statusText: Ks.statusText,
                  headers: {
                    get: ss => Ks.getResponseHeader(ss)
                  },
                  arrayBuffer: async () => await Promise.resolve(Ks.response)
                })
              } else Ds(new Error(`HTTP ${Ks.status} loading '${Ks.requestURL}': ${Ks.statusText}`))
          })), Ks.open(fs, ss, Qs.headers), Ks.send(Qs.body ?? null)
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
      addEventListener(ss, Qs, fs) {
        this._xhr.addEventListener(ss, Qs, fs)
      }
      removeEventListener(ss, Qs, fs) {
        this._xhr.removeEventListener(ss, Qs, fs)
      }
      abort() {
        this._xhr.abort()
      }
      send(ss) {
        this._xhr.send(ss)
      }
      open(ss, Qs, fs) {
        const {
          url: ws,
          headers: Ds
        } = Ts._CollectCustomizations(Qs, fs);
        this._requestURL = Ts._CleanUrl(ws), this._xhr.open(ss, this._requestURL, !0);
        for (const Ts in Ds) this._xhr.setRequestHeader(Ts, Ds[Ts])
      }
      setRequestHeader(ss, Qs) {
        this._xhr.setRequestHeader(ss, Qs)
      }
      getResponseHeader(ss) {
        return this._xhr.getResponseHeader(ss)
      }
    }
    Ts.CustomRequestHeaders = {}, Ts.CustomRequestModifiers = new Array, Ts.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);