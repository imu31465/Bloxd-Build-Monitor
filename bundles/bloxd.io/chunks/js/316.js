export const id = 316;
export const ids = [316];
export const modules = {
  43784: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      h: () => Ns,
      l: () => rs,
      o: () => ws,
      r: () => Es,
      s: () => Xs,
      u: () => qs
    });
    var fs = xs(42004),
      Bs = xs(43787);

    function Gs(ss, ds, xs, fs) {
      switch (ds) {
        case 5120: {
          let ds = ss.getInt8(xs);
          return fs && (ds = Math.max(ds / 127, -1)), ds
        }
        case 5121: {
          let ds = ss.getUint8(xs);
          return fs && (ds /= 255), ds
        }
        case 5122: {
          let ds = ss.getInt16(xs, !0);
          return fs && (ds = Math.max(ds / 32767, -1)), ds
        }
        case 5123: {
          let ds = ss.getUint16(xs, !0);
          return fs && (ds /= 65535), ds
        }
        case 5131:
          return (0, Bs.e)(ss.getUint16(xs, !0));
        case 5124:
          return ss.getInt32(xs, !0);
        case 5125:
          return ss.getUint32(xs, !0);
        case 5126:
          return ss.getFloat32(xs, !0);
        default:
          throw new Error(`Invalid component type ${ds}`)
      }
    }

    function Ys(ss, ds, xs, fs, Gs) {
      switch (ds) {
        case 5120:
          fs && (Gs = Math.round(127 * Gs)), ss.setInt8(xs, Gs);
          break;
        case 5121:
          fs && (Gs = Math.round(255 * Gs)), ss.setUint8(xs, Gs);
          break;
        case 5122:
          fs && (Gs = Math.round(32767 * Gs)), ss.setInt16(xs, Gs, !0);
          break;
        case 5123:
          fs && (Gs = Math.round(65535 * Gs)), ss.setUint16(xs, Gs, !0);
          break;
        case 5131:
          ss.setUint16(xs, (0, Bs.k)(Gs), !0);
          break;
        case 5124:
          ss.setInt32(xs, Gs, !0);
          break;
        case 5125:
          ss.setUint32(xs, Gs, !0);
          break;
        case 5126:
          ss.setFloat32(xs, Gs, !0);
          break;
        default:
          throw new Error(`Invalid component type ${ds}`)
      }
    }

    function Xs(ss) {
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

    function rs(ss, ds, xs, fs, Bs, rs, Es, qs) {
      const Ns = new Array(fs),
        Ks = new Array(fs);
      if (ss instanceof Array) {
        let Bs = ds / 4;
        const Gs = xs / 4;
        for (let ds = 0; ds < rs; ds += fs) {
          for (let ds = 0; ds < fs; ds++) Ns[ds] = Ks[ds] = ss[Bs + ds];
          qs(Ks, ds);
          for (let ds = 0; ds < fs; ds++) Ns[ds] !== Ks[ds] && (ss[Bs + ds] = Ks[ds]);
          Bs += Gs
        }
      } else {
        const ws = ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
          Ls = Xs(Bs);
        for (let ss = 0; ss < rs; ss += fs) {
          for (let ss = 0, xs = ds; ss < fs; ss++, xs += Ls) Ns[ss] = Ks[ss] = Gs(ws, Bs, xs, Es);
          qs(Ks, ss);
          for (let ss = 0, xs = ds; ss < fs; ss++, xs += Ls) Ns[ss] !== Ks[ss] && Ys(ws, Bs, xs, Es, Ks[ss]);
          ds += xs
        }
      }
    }

    function Es(ss, ds, xs, Bs, Gs, Ys, Es, qs) {
      const Ns = ds * Xs(xs),
        Ks = Es * ds;
      if (5126 !== xs || Gs !== Ns) {
        const fs = new Float32Array(Ks);
        return rs(ss, Bs, Gs, ds, xs, Ks, Ys, ((ss, xs) => {
          for (let Bs = 0; Bs < ds; Bs++) fs[xs + Bs] = ss[Bs]
        })), fs
      }
      if (!(ss instanceof Array || ss instanceof Float32Array) || 0 !== Bs || ss.length !== Ks) {
        if (ss instanceof Array) {
          const ds = Bs / 4;
          return ss.slice(ds, ds + Ks)
        }
        if (ArrayBuffer.isView(ss)) {
          const ds = ss.byteOffset + Bs;
          return 0 !== (3 & ds) && (fs.d.Warn("Float array must be aligned to 4-bytes border"), qs = !0), qs ? new Float32Array(ss.buffer.slice(ds, ds + Ks * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ss.buffer, ds, Ks)
        }
        return new Float32Array(ss, Bs, Ks)
      }
      return qs ? ss.slice() : ss
    }

    function qs(ss, ds, xs, Bs, Gs, Ys, Es) {
      const qs = Xs(xs),
        Ns = function(ss) {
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
        }(xs),
        Ks = Ys * ds;
      if (Array.isArray(ss)) {
        if (0 !== (3 & Bs) || 0 !== (3 & Gs)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const fs = Bs / 4,
          Xs = Gs / 4;
        if (fs + (Ys - 1) * Xs + ds > ss.length) throw new Error("Last accessed index is out of bounds.");
        if (Xs < ds) throw new Error("Data stride cannot be smaller than the component size.");
        if (Xs !== ds) {
          const fs = new Ns(Ks);
          return rs(ss, Bs, Gs, ds, xs, Ks, !1, ((ss, xs) => {
            for (let Bs = 0; Bs < ds; Bs++) fs[xs + Bs] = ss[Bs]
          })), fs
        }
        return new Ns(ss.slice(fs, fs + Ks))
      }
      let ws, Ls = Bs;
      ArrayBuffer.isView(ss) ? (ws = ss.buffer, Ls += ss.byteOffset) : ws = ss;
      if (Ls + (Ys - 1) * Gs + ds * qs > ws.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const Vs = ds * qs;
      if (Gs < Vs) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Gs !== Vs) {
        const ss = new Ns(Ks),
          xs = new Uint8Array(ws, Ls),
          fs = new Uint8Array(ss.buffer),
          Bs = ds * qs;
        for (let ds = 0, Xs = 0, rs = 0; ds < Ys; ds++, Xs += Gs, rs += Bs) fs.set(xs.subarray(Xs, Xs + Bs), rs);
        return ss
      }
      return 1 !== qs && 0 !== (Ls & qs - 1) && (fs.d.Warn("Array must be aligned to border of element size. Data will be copied."), Es = !0), Es ? new Ns(ws.slice(Ls, Ls + Ks * qs)) : new Ns(ws, Ls, Ks)
    }

    function Ns(ss, ds, xs, Bs, Gs, Ys, Es, qs) {
      const Ns = ds * Xs(xs),
        Ks = Es * ds;
      if (qs.length !== Ks) throw new Error("Output length is not valid");
      if (5126 === xs && Gs === Ns)
        if (ss instanceof Array) {
          const ds = Bs / 4;
          qs.set(ss, ds)
        } else if (ArrayBuffer.isView(ss)) {
        const ds = ss.byteOffset + Bs;
        if (0 !== (3 & ds)) return fs.d.Warn("Float array must be aligned to 4-bytes border"), void qs.set(new Float32Array(ss.buffer.slice(ds, ds + Ks * Float32Array.BYTES_PER_ELEMENT)));
        const xs = new Float32Array(ss.buffer, ds, Ks);
        qs.set(xs)
      } else {
        const ds = new Float32Array(ss, Bs, Ks);
        qs.set(ds)
      } else rs(ss, Bs, Gs, ds, xs, Ks, Ys, ((ss, xs) => {
        for (let fs = 0; fs < ds; fs++) qs[xs + fs] = ss[fs]
      }))
    }

    function Ks(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(ss)) {
        for (let Bs = 0; Bs < ds; Bs++)
          if (ss[xs + Bs] - fs > 65535) return !0;
        return !1
      }
      return 4 === ss.BYTES_PER_ELEMENT
    }

    function ws(ss) {
      const ds = ss.buffer;
      if (ds instanceof ArrayBuffer) return ss;
      const xs = new ArrayBuffer(ss.byteLength);
      return new Uint8Array(xs).set(new Uint8Array(ds, ss.byteOffset, ss.byteLength)), xs
    }
  },
  43617: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ss,
      i: () => es,
      p: () => Rs,
      l: () => Ts,
      t: () => ys
    });
    class fs {
      constructor() {
        this.children = []
      }
      isValid(ss) {
        return !0
      }
      process(ss, ds, xs) {
        let fs = "";
        if (this.line) {
          let xs = this.line;
          const Bs = ds.processor;
          if (Bs) {
            Bs.lineProcessor && (xs = Bs.lineProcessor(xs, ds.isFragment, ds.processingContext));
            const fs = ds.processor?.attributeKeywordName ?? "attribute",
              Gs = ds.isFragment && ds.processor?.varyingFragmentKeywordName ? ds.processor?.varyingFragmentKeywordName : !ds.isFragment && ds.processor?.varyingVertexKeywordName ? ds.processor?.varyingVertexKeywordName : "varying";
            if (!ds.isFragment && Bs.attributeProcessor && this.line.startsWith(fs)) xs = Bs.attributeProcessor(this.line, ss, ds.processingContext);
            else if (Bs.varyingProcessor && (Bs.varyingCheck?.(this.line, ds.isFragment) || !Bs.varyingCheck && this.line.startsWith(Gs))) xs = Bs.varyingProcessor(this.line, ds.isFragment, ss, ds.processingContext);
            else if (Bs.uniformProcessor && Bs.uniformRegexp && Bs.uniformRegexp.test(this.line)) ds.lookForClosingBracketForUniformBuffer || (xs = Bs.uniformProcessor(this.line, ds.isFragment, ss, ds.processingContext));
            else if (Bs.uniformBufferProcessor && Bs.uniformBufferRegexp && Bs.uniformBufferRegexp.test(this.line)) ds.lookForClosingBracketForUniformBuffer || (xs = Bs.uniformBufferProcessor(this.line, ds.isFragment, ds.processingContext), ds.lookForClosingBracketForUniformBuffer = !0);
            else if (Bs.textureProcessor && Bs.textureRegexp && Bs.textureRegexp.test(this.line)) xs = Bs.textureProcessor(this.line, ds.isFragment, ss, ds.processingContext);
            else if ((Bs.uniformProcessor || Bs.uniformBufferProcessor) && this.line.startsWith("uniform") && !ds.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Bs.uniformProcessor && (xs = Bs.uniformProcessor(this.line, ds.isFragment, ss, ds.processingContext)) : Bs.uniformBufferProcessor && (xs = Bs.uniformBufferProcessor(this.line, ds.isFragment, ds.processingContext), ds.lookForClosingBracketForUniformBuffer = !0)
            }
            ds.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (ds.lookForClosingBracketForUniformBuffer = !1, Bs.endOfUniformBufferProcessor && (xs = Bs.endOfUniformBufferProcessor(this.line, ds.isFragment, ds.processingContext)))
          }
          fs += xs + "\n"
        }
        for (const Bs of this.children) fs += Bs.process(ss, ds, xs);
        return this.additionalDefineKey && (ss[this.additionalDefineKey] = this.additionalDefineValue || "true", xs[this.additionalDefineKey] = ss[this.additionalDefineKey]), fs
      }
    }
    class Bs {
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
        for (const ds of ss) {
          if (!ds || "\r" === ds) continue;
          if ("#" === ds[0]) {
            this._lines.push(ds);
            continue
          }
          const ss = ds.trim();
          if (!ss) continue;
          if (ss.startsWith("//")) {
            this._lines.push(ds);
            continue
          }
          const xs = ss.indexOf(";");
          if (-1 === xs) this._lines.push(ss);
          else if (xs === ss.length - 1) ss.length > 1 && this._lines.push(ss);
          else {
            const ss = ds.split(";");
            for (let ds = 0; ds < ss.length; ds++) {
              let xs = ss[ds];
              xs && (xs = xs.trim(), xs && this._lines.push(xs + (ds !== ss.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Gs extends fs {
      process(ss, ds, xs) {
        for (let fs = 0; fs < this.children.length; fs++) {
          const Bs = this.children[fs];
          if (Bs.isValid(ss)) return Bs.process(ss, ds, xs)
        }
        return ""
      }
    }
    class Ys extends fs {
      isValid(ss) {
        return this.testExpression.isTrue(ss)
      }
    }
    class Xs {
      isTrue(ss) {
        return !0
      }
      static postfixToInfix(ss) {
        const ds = [];
        for (const xs of ss)
          if (void 0 === Xs._OperatorPriority[xs]) ds.push(xs);
          else {
            const ss = ds[ds.length - 1],
              fs = ds[ds.length - 2];
            ds.length -= 2, ds.push(`(${fs}${xs}${ss})`)
          } return ds[ds.length - 1]
      }
      static infixToPostfix(ss) {
        const ds = Xs._InfixToPostfixCache.get(ss);
        if (ds) return ds.accessTime = Date.now(), ds.result;
        if (!ss.includes("&&") && !ss.includes("||") && !ss.includes(")") && !ss.includes("(")) return [ss];
        const xs = [];
        let fs = -1;
        const Bs = () => {
            qs = qs.trim(), "" !== qs && (xs.push(qs), qs = "")
          },
          Gs = ss => {
            fs < Xs._Stack.length - 1 && (Xs._Stack[++fs] = ss)
          },
          Ys = () => Xs._Stack[fs],
          rs = () => -1 === fs ? "!!INVALID EXPRESSION!!" : Xs._Stack[fs--];
        let Es = 0,
          qs = "";
        for (; Es < ss.length;) {
          const ds = ss.charAt(Es),
            Ns = Es < ss.length - 1 ? ss.substring(Es, 2 + Es) : "";
          if ("(" === ds) qs = "", Gs(ds);
          else if (")" === ds) {
            for (Bs(); - 1 !== fs && "(" !== Ys();) xs.push(rs());
            rs()
          } else if (Xs._OperatorPriority[Ns] > 1) {
            for (Bs(); - 1 !== fs && Xs._OperatorPriority[Ys()] >= Xs._OperatorPriority[Ns];) xs.push(rs());
            Gs(Ns), Es++
          } else qs += ds;
          Es++
        }
        for (Bs(); - 1 !== fs;) "(" === Ys() ? rs() : xs.push(rs());
        return Xs._InfixToPostfixCache.size >= Xs.InfixToPostfixCacheLimitSize && Xs.ClearCache(), Xs._InfixToPostfixCache.set(ss, {
          result: xs,
          accessTime: Date.now()
        }), xs
      }
      static ClearCache() {
        const ss = Array.from(Xs._InfixToPostfixCache.entries()).sort(((ss, ds) => ss[1].accessTime - ds[1].accessTime));
        for (let ds = 0; ds < Xs.InfixToPostfixCacheCleanupSize; ds++) Xs._InfixToPostfixCache.delete(ss[ds][0])
      }
    }
    Xs.InfixToPostfixCacheLimitSize = 5e4, Xs.InfixToPostfixCacheCleanupSize = 25e3, Xs._InfixToPostfixCache = new Map, Xs._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, Xs._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class rs extends Xs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = ss, this.not = ds
      }
      isTrue(ss) {
        let ds = void 0 !== ss[this.define];
        return this.not && (ds = !ds), ds
      }
    }
    class Es extends Xs {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) || this.rightOperand.isTrue(ss)
      }
    }
    class qs extends Xs {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) && this.rightOperand.isTrue(ss)
      }
    }
    class Ns extends Xs {
      constructor(ss, ds, xs) {
        super(), this.define = ss, this.operand = ds, this.testValue = xs
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(ss) {
        let ds = !1;
        const xs = parseInt(void 0 != ss[this.define] ? ss[this.define] : this.define),
          fs = parseInt(void 0 != ss[this.testValue] ? ss[this.testValue] : this.testValue);
        if (isNaN(xs) || isNaN(fs)) return !1;
        switch (this.operand) {
          case ">":
            ds = xs > fs;
            break;
          case "<":
            ds = xs < fs;
            break;
          case "<=":
            ds = xs <= fs;
            break;
          case ">=":
            ds = xs >= fs;
            break;
          case "==":
            ds = xs === fs;
            break;
          case "!=":
            ds = xs !== fs
        }
        return ds
      }
    }
    var Ks = xs(43610),
      ws = xs(43603);
    const Ls = /defined\s*?\((.+?)\)/g,
      Vs = /defined\s*?\[(.+?)\]/g,
      Fs = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      is = /__decl__/,
      Os = /light\{X\}.(\w*)/g,
      ps = /\{X\}/g,
      us = [],
      gs = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function es(ss) {
      ss.processor && ss.processor.initializeShaders && ss.processor.initializeShaders(ss.processingContext)
    }

    function Rs(ss, ds, xs, fs) {
      ds.processor?.preProcessShaderCode && (ss = ds.processor.preProcessShaderCode(ss, ds.isFragment)), Ts(ss, ds, (ss => {
        ds.processCodeAfterIncludes && (ss = ds.processCodeAfterIncludes(ds.isFragment ? "fragment" : "vertex", ss, ds.defines));
        const Bs = function(ss, ds, xs) {
          let fs = function(ss, ds) {
            if (ds.processor?.noPrecision) return ss;
            const xs = ds.shouldUseHighPrecisionShader; - 1 === ss.indexOf("precision highp float") ? ss = xs ? "precision highp float;\n" + ss : "precision mediump float;\n" + ss : xs || (ss = ss.replace("precision highp float", "precision mediump float"));
            return ss
          }(ss, ds);
          if (!ds.processor) return fs;
          if (0 === ds.processor.shaderLanguage && -1 !== fs.indexOf("#version 3") && (fs = fs.replace("#version 300 es", ""), !ds.processor.parseGLES3)) return fs;
          const Bs = ds.defines,
            Gs = Us(ds, xs);
          ds.processor.preProcessor && (fs = ds.processor.preProcessor(fs, Bs, Gs, ds.isFragment, ds.processingContext));
          const Ys = {};
          fs = vs(fs, Gs, ds, Ys), ds.processor.postProcessor && (fs = ds.processor.postProcessor(fs, Bs, ds.isFragment, ds.processingContext, xs ? {
            drawBuffersExtensionDisabled: !xs.getCaps().drawBuffersExtension
          } : {}, Gs, Ys));
          xs?._features.needShaderCodeInlining && (fs = xs.inlineShaderCode(fs));
          return fs
        }(ss, ds, fs);
        xs(Bs, ss)
      }))
    }

    function Ss(ss, ds, xs) {
      return xs.processor && xs.processor.finalizeShaders ? xs.processor.finalizeShaders(ss, ds, xs.processingContext) : {
        vertexCode: ss,
        fragmentCode: ds
      }
    }

    function bs(ss) {
      const ds = /defined\((.+)\)/.exec(ss);
      if (ds && ds.length) return new rs(ds[1].trim(), "!" === ss[0]);
      const xs = ["==", "!=", ">=", "<=", "<", ">"];
      let fs = "",
        Bs = 0;
      for (fs of xs)
        if (Bs = ss.indexOf(fs), Bs > -1) break;
      if (-1 === Bs) return new rs(ss);
      const Gs = ss.substring(0, Bs).trim(),
        Ys = ss.substring(Bs + fs.length).trim();
      return new Ns(Gs, fs, Ys)
    }

    function Ws(ss, ds) {
      const xs = new Ys,
        fs = ss.substring(0, ds);
      let Bs = ss.substring(ds);
      return Bs = Bs.substring(0, (Bs.indexOf("//") + 1 || Bs.length + 1) - 1).trim(), xs.testExpression = "#ifdef" === fs ? new rs(Bs) : "#ifndef" === fs ? new rs(Bs, !0) : function(ss) {
        ss = ss.replace(Ls, "defined[$1]");
        const ds = Xs.infixToPostfix(ss),
          xs = [];
        for (const Bs of ds)
          if ("||" !== Bs && "&&" !== Bs) xs.push(Bs);
          else if (xs.length >= 2) {
          let ss = xs[xs.length - 1],
            ds = xs[xs.length - 2];
          xs.length -= 2;
          const fs = "&&" == Bs ? new qs : new Es;
          "string" === typeof ss && (ss = ss.replace(Vs, "defined($1)")), "string" === typeof ds && (ds = ds.replace(Vs, "defined($1)")), fs.leftOperand = "string" === typeof ds ? bs(ds) : ds, fs.rightOperand = "string" === typeof ss ? bs(ss) : ss, xs.push(fs)
        }
        let fs = xs[xs.length - 1];
        return "string" === typeof fs && (fs = fs.replace(Vs, "defined($1)")), "string" === typeof fs ? bs(fs) : fs
      }(Bs), xs
    }

    function cs(ss, ds, xs, Bs) {
      let Gs;
      for (; Hs(ss, xs, Bs);) {
        Gs = ss.currentLine;
        const Ys = Gs.substring(0, 5).toLowerCase();
        if ("#else" === Ys) {
          const xs = new fs;
          return ds.children.push(xs), void Hs(ss, xs, Bs)
        }
        if ("#elif" === Ys) {
          const ss = Ws(Gs, 5);
          ds.children.push(ss), xs = ss
        }
      }
    }

    function Hs(ss, ds, xs) {
      for (; ss.canRead;) {
        ss.lineIndex++;
        const Bs = ss.currentLine;
        if (Bs.indexOf("#") >= 0) {
          const fs = gs.exec(Bs);
          if (fs && fs.length) {
            switch (fs[0]) {
              case "#ifdef": {
                const fs = new Gs;
                ds.children.push(fs);
                const Ys = Ws(Bs, 6);
                fs.children.push(Ys), cs(ss, fs, Ys, xs);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const fs = new Gs;
                ds.children.push(fs);
                const Ys = Ws(Bs, 7);
                fs.children.push(Ys), cs(ss, fs, Ys, xs);
                break
              }
              case "#if": {
                const fs = new Gs,
                  Ys = Ws(Bs, 3);
                ds.children.push(fs), fs.children.push(Ys), cs(ss, fs, Ys, xs);
                break
              }
            }
            continue
          }
        }
        const Ys = new fs;
        if (Ys.line = Bs, ds.children.push(Ys), "#" === Bs[0] && "d" === Bs[1]) {
          const ss = Bs.replace(";", "").split(" ");
          Ys.additionalDefineKey = ss[1], 3 === ss.length && (Ys.additionalDefineValue = ss[2])
        }
      }
      return !1
    }

    function vs(ss, ds, xs, Gs) {
      const Ys = new fs,
        Xs = new Bs;
      return Xs.lineIndex = -1, Xs.lines = ss.split("\n"), Hs(Xs, Ys, Gs), Ys.process(ds, xs, Gs)
    }

    function Us(ss, ds) {
      const xs = ss.defines,
        fs = {};
      for (const Bs of xs) {
        const ss = Bs.replace("#define", "").replace(";", "").trim().split(" ");
        fs[ss[0]] = ss.length > 1 ? ss[1] : ""
      }
      return 0 === ss.processor?.shaderLanguage && (fs.GL_ES = "true"), fs.__VERSION__ = ss.version, fs[ss.platformName] = "true", (0, ws.h)(fs, ds?.isNDCHalfZRange, ds?.bGs, ds?.useExactSrgbConversions), fs
    }

    function Ts(ss, ds, xs) {
      let fs;
      for (us.length = 0; null !== (fs = Fs.exec(ss));) us.push(fs);
      let Bs = [ss],
        Gs = !1;
      for (const Xs of us) {
        let ss = Xs[1];
        if (-1 !== ss.indexOf("__decl__") && (ss = ss.replace(is, ""), ds.supportsUniformBuffers && (ss = ss.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ss += "Declaration"), !ds.includesShadersStore[ss]) {
          const fs = ds.shadersRepository + "ShadersInclude/" + ss + ".fx";
          return void ys.loadFile(fs, (fs => {
            ds.includesShadersStore[ss] = fs, Ts(Bs.join(""), ds, xs)
          }))
        } {
          let xs = ds.includesShadersStore[ss];
          if (Xs[2]) {
            const ss = Xs[3].split(",");
            for (let ds = 0; ds < ss.length; ds += 2) {
              const fs = new RegExp(ss[ds], "g"),
                Bs = ss[ds + 1];
              xs = xs.replace(fs, Bs)
            }
          }
          if (Xs[4]) {
            const ss = Xs[5];
            if (-1 !== ss.indexOf("..")) {
              const fs = ss.split(".."),
                Bs = parseInt(fs[0]);
              let Gs = parseInt(fs[1]),
                Ys = xs.slice(0);
              xs = "", isNaN(Gs) && (Gs = ds.indexParameters[fs[1]]);
              for (let ss = Bs; ss < Gs; ss++) ds.supportsUniformBuffers || (Ys = Ys.replace(Os, ((ss, ds) => ds + "{X}"))), xs += Ys.replace(ps, ss.toString()) + "\n"
            } else ds.supportsUniformBuffers || (xs = xs.replace(Os, ((ss, ds) => ds + "{X}"))), xs = xs.replace(ps, ss)
          }
          const fs = [];
          for (const ss of Bs) {
            const ds = ss.split(Xs[0]);
            for (let ss = 0; ss < ds.length - 1; ss++) fs.push(ds[ss]), fs.push(xs);
            fs.push(ds[ds.length - 1])
          }
          Bs = fs, Gs = Gs || xs.indexOf("#include<") >= 0 || xs.indexOf("#include <") >= 0
        }
      }
      us.length = 0;
      const Ys = Bs.join("");
      Gs ? Ts(Ys.toString(), ds, xs) : xs(Ys)
    }
    const ys = {
      loadFile: (ss, ds, xs, fs, Bs, Gs) => {
        throw (0, Ks.h)("FileTools")
      }
    }
  },
  43603: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      g: () => Gs,
      h: () => Xs,
      l: () => Ys,
      o: () => rs
    });
    var fs = xs(43610);
    const Bs = {};

    function Gs(ss, ds) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (ds ? ds + "\n" : "") + ss
    }

    function Ys(ss, ds, xs, Gs, Ys, Xs, rs) {
      const Es = rs || Bs.loadFile;
      if (!Es) throw (0, fs.h)("FileTools");
      return Es(ss, ds, xs, Gs, Ys, Xs)
    }

    function Xs(ss, ds, xs, fs) {
      if (ss) return ds ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, xs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(fs ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
      {
        let ss = "";
        return ds && (ss += "#define IS_NDC_HALF_ZRANGE"), xs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), fs && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
      }
    }

    function rs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fs = arguments.length > 3 ? arguments[3] : void 0;
      switch (ss) {
        case 3: {
          const ss = new Int8Array(ds);
          return fs && ss.set(new Int8Array(fs)), ss
        }
        case 0: {
          const ss = new Uint8Array(ds);
          return fs && ss.set(new Uint8Array(fs)), ss
        }
        case 4: {
          const ss = "number" !== typeof ds ? new Int16Array(ds) : new Int16Array(xs ? ds / 2 : ds);
          return fs && ss.set(new Int16Array(fs)), ss
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const ss = "number" !== typeof ds ? new Uint16Array(ds) : new Uint16Array(xs ? ds / 2 : ds);
          return fs && ss.set(new Uint16Array(fs)), ss
        }
        case 6: {
          const ss = "number" !== typeof ds ? new Int32Array(ds) : new Int32Array(xs ? ds / 4 : ds);
          return fs && ss.set(new Int32Array(fs)), ss
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const ss = "number" !== typeof ds ? new Uint32Array(ds) : new Uint32Array(xs ? ds / 4 : ds);
          return fs && ss.set(new Uint32Array(fs)), ss
        }
        case 1: {
          const ss = "number" !== typeof ds ? new Float32Array(ds) : new Float32Array(xs ? ds / 4 : ds);
          return fs && ss.set(new Float32Array(fs)), ss
        }
      }
      const Bs = new Uint8Array(ds);
      return fs && Bs.set(new Uint8Array(fs)), Bs
    }
  },
  43610: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es,
      f: () => qs,
      g: () => rs,
      h: () => Bs
    });
    const fs = {};

    function Bs(ss) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !fs[ss]) return fs[ss] = !0, `${ss} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Gs = {};
    let Ys = !1,
      Xs = 0;

    function rs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fs = function() {
        if ((xs || Ys) && 0 === Xs) {
          const xs = `${ss}.${ds}`;
          Gs[xs] || (Gs[xs] = !0, console.warn(`[Babylon.js] ${xs}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return fs.__isSideEffectStub = !0, fs
    }

    function Es(ss) {
      return !!ss && !ss.__isSideEffectStub
    }

    function qs(ss, ds) {
      return {
        get() {},
        set(ss) {
          Object.defineProperty(this, ds, {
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
  43592: (ss, ds, xs) => {
    function fs() {
      return "undefined" !== typeof window
    }

    function Bs() {
      return "undefined" !== typeof navigator
    }

    function Gs() {
      return "undefined" !== typeof document
    }

    function Ys(ss) {
      let ds = "",
        xs = ss.firstChild;
      for (; xs;) 3 === xs.nodeType && (ds += xs.textContent), xs = xs.nextSibling;
      return ds
    }
    xs.d(ds, {
      e: () => Ys,
      f: () => Gs,
      h: () => Bs,
      i: () => fs
    })
  },
  43775: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Bs,
      i: () => Gs
    });
    class fs extends Error {}
    fs._setPrototypeOf = Object.setPrototypeOf || ((ss, ds) => (ss.__proto__ = ds, ss));
    const Bs = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Gs extends fs {
      constructor(ss, ds, xs) {
        super(ss), this.errorCode = ds, this.innerError = xs, this.name = "RuntimeError", fs._setPrototypeOf(this, Gs.prototype)
      }
    }
  },
  43763: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Us,
      d: () => ps,
      h: () => Ws,
      i: () => Hs,
      l: () => Ss,
      n: () => es,
      r: () => Rs,
      s: () => As,
      u: () => bs,
      w: () => us
    });
    var fs = xs(43769),
      Bs = xs(43592),
      Gs = xs(40298);
    class Ys {}
    Ys.FilesToLoad = {};
    var Xs = xs(43775),
      rs = xs(43777),
      Es = xs(40293),
      qs = xs(43603),
      Ns = xs(43617),
      Ks = xs(42004),
      ws = xs(43621),
      Ls = xs(43784);
    const Vs = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Fs extends Xs.i {
      constructor(ss, ds) {
        super(ss, Xs.e.LoadFileError), this.name = "LoadFileError", Xs.b._setPrototypeOf(this, Fs.prototype), ds instanceof fs.e ? this.request = ds : this.file = ds
      }
    }
    class is extends Xs.i {
      constructor(ss, ds) {
        super(ss, Xs.e.RequestFileError), this.request = ds, this.name = "RequestFileError", Xs.b._setPrototypeOf(this, is.prototype)
      }
    }
    class Os extends Xs.i {
      constructor(ss, ds) {
        super(ss, Xs.e.ReadFileError), this.file = ds, this.name = "ReadFileError", Xs.b._setPrototypeOf(this, Os.prototype)
      }
    }
    const ps = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (xs, fs, Bs) => 0 !== fs.status || Bs >= ss || -1 !== xs.indexOf("file:") ? -1 : Math.pow(2, Bs) * ds
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: ss => ss,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: ss => ss,
        CleanUrl: ss => ss = ss.replace(/#/gm, "%23")
      },
      us = (ss, ds) => {
        if ((!ss || 0 !== ss.indexOf("data:")) && ps.CorsBehavior)
          if ("string" === typeof ps.CorsBehavior || ps.CorsBehavior instanceof String) ds.crossOrigin = ps.CorsBehavior;
          else {
            const xs = ps.CorsBehavior(ss);
            xs && (ds.crossOrigin = xs)
          }
      },
      gs = {
        getRequiredSize: null
      },
      es = function(ss, ds, xs, Bs) {
        let Gs, Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          qs = arguments.length > 5 ? arguments[5] : void 0,
          Ns = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Es.c.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Ns?._features.forceBitmapOverHTMLImageElement) return xs("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Ns?._features.forceBitmapOverHTMLImageElement && "string" !== typeof ss && "undefined" !== typeof Blob) {
          let fs;
          if (ss instanceof Blob) fs = ss;
          else {
            const ds = ss instanceof ArrayBuffer ? ss : (0, Ls.o)(ss);
            fs = new Blob([ds], {
              type: Xs
            })
          }
          return Ns.createImageBitmap(fs, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...qs
          }).then(ds).catch((ds => {
            xs && xs("Error while trying to load image: " + ss, ds)
          })), null
        }
        let Ks = !1;
        if (ss instanceof ArrayBuffer || ArrayBuffer.isView(ss))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let ds;
            ds = ss instanceof ArrayBuffer ? ss : (0, Ls.o)(ss), Gs = URL.createObjectURL(new Blob([ds], {
              type: Xs
            })), Ks = !0
          } else Gs = `data:${Xs};base64,` + (0, rs.j)(ss);
        else ss instanceof Blob ? (Gs = URL.createObjectURL(ss), Ks = !0) : (Gs = ps.CleanUrl(ss), Gs = ps.PreprocessUrl(Gs));
        const ws = ds => {
          if (xs) {
            const fs = Gs || ss.toString();
            xs(`Error while trying to load image: ${0===fs.indexOf("http")||fs.length<=128?fs:fs.slice(0,128)+"..."}`, ds)
          }
        };
        if (Ns?._features.forceBitmapOverHTMLImageElement) return Ss(Gs, (fs => {
          Ns.createImageBitmap(new Blob([fs], {
            type: Xs
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...qs
          }).then((ss => {
            ds(ss), Ks && URL.revokeObjectURL(Gs)
          })).catch((ds => {
            xs && xs("Error while trying to load image: " + ss, ds)
          }))
        }), void 0, Bs || void 0, !0, ((ss, ds) => {
          ws(ds)
        })), null;
        const Vs = new Image;
        if (gs.getRequiredSize) {
          const ds = gs.getRequiredSize(ss);
          ds.width && (Vs.width = ds.width), ds.height && (Vs.height = ds.height)
        }
        us(Gs, Vs);
        const Fs = [],
          is = () => {
            for (const ss of Fs) ss.target.removeEventListener(ss.name, ss.handler);
            Fs.length = 0
          };
        Fs.push({
          target: Vs,
          name: "load",
          handler: () => {
            is(), ds(Vs), Ks && Vs.src && URL.revokeObjectURL(Vs.src)
          }
        }), Fs.push({
          target: Vs,
          name: "error",
          handler: ss => {
            is(), ws(ss), Ks && Vs.src && URL.revokeObjectURL(Vs.src)
          }
        }), Fs.push({
          target: document,
          name: "securitypolicyviolation",
          handler: ss => {
            if (ss.blockedURI !== Vs.src || "iE" === ss.disposition) return;
            is();
            const ds = new Error(`CSP violation of policy ${ss.effectiveDirective} ${ss.blockedURI}. Current policy is ${ss.originalPolicy}`);
            Es.c.UseFallbackTexture = !1, ws(ds), Ks && Vs.src && URL.revokeObjectURL(Vs.src), Vs.src = ""
          }
        }), (() => {
          for (const ss of Fs) ss.target.addEventListener(ss.name, ss.handler)
        })();
        const Os = "blob:" === Gs.substring(0, 5),
          es = "data:" === Gs.substring(0, 5),
          Rs = () => {
            Os || es || !fs.e.IsCustomRequestAvailable ? Vs.src = Gs : Ss(Gs, ((ss, ds, xs) => {
              const fs = new Blob([ss], {
                  type: !Xs && xs ? xs : Xs
                }),
                Bs = URL.createObjectURL(fs);
              Ks = !0, Vs.src = Bs
            }), void 0, Bs || void 0, !0, ((ss, ds) => {
              ws(ds)
            }))
          },
          bs = () => {
            Bs && Bs.loadImage(Gs, Vs)
          };
        if (!Os && !es && Bs && Bs.enableTexturesOffline) Bs.open(bs, Rs);
        else {
          if (-1 !== Gs.indexOf("file:")) {
            const ss = decodeURIComponent(Gs.substring(5).toLowerCase());
            if (Ys.FilesToLoad[ss] && "undefined" !== typeof URL) {
              try {
                let ds;
                try {
                  ds = URL.createObjectURL(Ys.FilesToLoad[ss])
                } catch (Ws) {
                  ds = URL.createObjectURL(Ys.FilesToLoad[ss])
                }
                Vs.src = ds, Ks = !0
              } catch (cs) {
                Vs.src = ""
              }
              return Vs
            }
          }
          Rs()
        }
        return Vs
      },
      Rs = (ss, ds, xs, fs, Bs) => {
        const Ys = new FileReader,
          Xs = {
            onCompleteObservable: new Gs.c,
            abort: () => Ys.abort()
          };
        return Ys.onloadend = () => Xs.onCompleteObservable.notifyObservers(Xs), Bs && (Ys.onerror = () => {
          Bs(new Os(`Unable to read ${ss.name}`, ss))
        }), Ys.onload = ss => {
          ds(ss.target.result)
        }, xs && (Ys.onprogress = xs), fs ? Ys.readAsArrayBuffer(ss) : Ys.readAsText(ss), Xs
      },
      Ss = (ss, ds, xs, fs, Bs, rs, Es) => {
        if (ss.name) return Rs(ss, ds, xs, Bs, rs ? ss => {
          rs(void 0, ss)
        } : void 0);
        const qs = ss;
        if (-1 !== qs.indexOf("file:")) {
          let ss = decodeURIComponent(qs.substring(5).toLowerCase());
          0 === ss.indexOf("./") && (ss = ss.substring(2));
          const fs = Ys.FilesToLoad[ss];
          if (fs) return Rs(fs, ds, xs, Bs, rs ? ss => rs(void 0, new Fs(ss.message, ss.file)) : void 0)
        }
        const {
          match: Ns,
          type: Ls
        } = vs(qs);
        if (Ns) {
          const ss = {
            onCompleteObservable: new Gs.c,
            abort: () => () => {}
          };
          try {
            const ss = Bs ? Us(qs) : Ts(qs);
            ds(ss, void 0, Ls)
          } catch (Xs) {
            rs ? rs(void 0, Xs) : Ks.d.Error(Xs.message || "Failed to parse the Data URL")
          }
          return ws.b.SetImmediate((() => {
            ss.onCompleteObservable.notifyObservers(ss)
          })), ss
        }
        return bs(qs, ((ss, xs) => {
          ds(ss, xs?.responseURL, xs?.getResponseHeader("content-type"))
        }), xs, fs, Bs, rs ? ss => {
          rs(ss.request, new Fs(ss.message, ss.request))
        } : void 0, Es)
      },
      bs = (ss, ds, xs, Ys, Xs, rs, qs) => {
        null !== Ys && (Ys ?? (Ys = Es.c.LastCreatedScene?.offlineProvider)), ss = ps.CleanUrl(ss), ss = ps.PreprocessUrl(ss);
        const Ns = ps.BaseUrl + ss;
        let ws = !1;
        const Ls = {
            onCompleteObservable: new Gs.c,
            abort: () => ws = !0
          },
          Vs = () => {
            let ss, Gs = new fs.e,
              Ys = null;
            const Es = () => {
              Gs && (xs && Gs.removeEventListener("progress", xs), ss && Gs.removeEventListener("readystatechange", ss), Gs.removeEventListener("loadend", Vs))
            };
            let Vs = () => {
              Es(), Ls.onCompleteObservable.notifyObservers(Ls), Ls.onCompleteObservable.clear(), xs = void 0, ss = null, Vs = null, rs = void 0, qs = void 0, ds = void 0
            };
            Ls.abort = () => {
              ws = !0, Vs && Vs(), Gs && Gs.readyState !== (XMLHttpRequest.DONE || 4) && Gs.abort(), null !== Ys && (clearTimeout(Ys), Ys = null), Gs = null
            };
            const Fs = ss => {
                const ds = ss.message || "Unknown error";
                rs && Gs ? rs(new is(ds, Gs)) : Ks.d.Error(ds)
              },
              Os = Ks => {
                if (Gs) {
                  if (Gs.open("GET", Ns), qs) try {
                    qs(Gs)
                  } catch (Ls) {
                    return void Fs(Ls)
                  }
                  Xs && (Gs.responseType = "arraybuffer"), xs && Gs.addEventListener("progress", xs), Vs && Gs.addEventListener("loadend", Vs), ss = () => {
                    if (!ws && Gs && Gs.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (ss && Gs.removeEventListener("readystatechange", ss), Gs.status >= 200 && Gs.status < 300 || 0 === Gs.status && (!(0, Bs.i)() || cs())) {
                        const ss = Xs ? Gs.response : Gs.responseText;
                        if (null !== ss) {
                          try {
                            ds && ds(ss, Gs)
                          } catch (Ls) {
                            Fs(Ls)
                          }
                          return
                        }
                      }
                      const xs = ps.DefaultRetryStrategy;
                      if (xs) {
                        const ss = xs(Ns, Gs, Ks);
                        if (-1 !== ss) return Es(), Gs = new fs.e, void(Ys = setTimeout((() => Os(Ks + 1)), ss))
                      }
                      const qs = new is("Error status: " + Gs.status + " " + Gs.statusText + " - Unable to load " + Ns, Gs);
                      rs && rs(qs)
                    }
                  }, Gs.addEventListener("readystatechange", ss), Gs.send()
                }
              };
            Os(0)
          };
        if (Ys && Ys.enableSceneOffline && !ss.startsWith("blob:")) {
          const fs = ss => {
              ss && ss.status > 400 ? rs && rs(ss) : Vs()
            },
            Bs = () => {
              Ys && Ys.loadFile(ps.BaseUrl + ss, (ss => {
                !ws && ds && ds(ss), Ls.onCompleteObservable.notifyObservers(Ls)
              }), xs ? ss => {
                !ws && xs && xs(ss)
              } : void 0, fs, Xs)
            };
          Ys.open(Bs, fs)
        } else Vs();
        return Ls
      },
      Ws = ss => {
        const {
          match: ds,
          type: xs
        } = vs(ss);
        if (ds) return xs || void 0;
        const fs = ss.lastIndexOf(".");
        switch (ss.substring(fs + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "Z2":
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
      cs = () => "undefined" !== typeof location && "file:" === location.protocol,
      Hs = ss => Vs.test(ss),
      vs = ss => {
        const ds = Vs.exec(ss);
        if (null === ds || 0 === ds.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: ds[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function Us(ss) {
      return (0, rs.c)(ss.split(",")[1])
    }
    const Ts = ss => (0, rs.g)(ss.split(",")[1]);
    let ys;
    const Zs = (ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) => {
      ys = {
        DecodeBase64UrlToBinary: ss,
        DecodeBase64UrlToString: ds,
        DefaultRetryStrategy: xs.DefaultRetryStrategy,
        BaseUrl: xs.BaseUrl,
        CorsBehavior: xs.CorsBehavior,
        PreprocessUrl: xs.PreprocessUrl,
        IsBase64DataUrl: fs,
        IsFileURL: Bs,
        LoadFile: Gs,
        LoadImage: Ys,
        ReadFile: Xs,
        RequestFile: rs,
        SetCorsBehavior: Es
      }, Object.defineProperty(ys, "DefaultRetryStrategy", {
        get: function() {
          return xs.DefaultRetryStrategy
        },
        set: function(ss) {
          xs.DefaultRetryStrategy = ss
        }
      }), Object.defineProperty(ys, "BaseUrl", {
        get: function() {
          return xs.BaseUrl
        },
        set: function(ss) {
          xs.BaseUrl = ss
        }
      }), Object.defineProperty(ys, "PreprocessUrl", {
        get: function() {
          return xs.PreprocessUrl
        },
        set: function(ss) {
          xs.PreprocessUrl = ss
        }
      }), Object.defineProperty(ys, "CorsBehavior", {
        get: function() {
          return xs.CorsBehavior
        },
        set: function(ss) {
          xs.CorsBehavior = ss
        }
      })
    };
    let Cs = !1;

    function As() {
      Cs || (Cs = !0, Zs(Us, Ts, ps, Hs, cs, Ss, es, Rs, bs, us), qs.d.loadFile = Ss, qs.d.loadImage = es, Ns.t.loadFile = Ss)
    }
  },
  43787: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      g: () => Gs,
      k: () => Ys
    });
    let fs = null;

    function Bs() {
      if (fs) return fs;
      const ss = new ArrayBuffer(4),
        ds = new Float32Array(ss),
        xs = new Uint32Array(ss),
        Bs = new Uint32Array(512),
        Gs = new Uint32Array(512);
      for (let fs = 0; fs < 256; ++fs) {
        const ss = fs - 127;
        ss < -24 ? (Bs[fs] = 0, Bs[256 | fs] = 32768, Gs[fs] = 24, Gs[256 | fs] = 24) : ss < -14 ? (Bs[fs] = 1024 >> -ss - 14, Bs[256 | fs] = 1024 >> -ss - 14 | 32768, Gs[fs] = -ss - 1, Gs[256 | fs] = -ss - 1) : ss <= 15 ? (Bs[fs] = ss + 15 << 10, Bs[256 | fs] = ss + 15 << 10 | 32768, Gs[fs] = 13, Gs[256 | fs] = 13) : ss < 128 ? (Bs[fs] = 31744, Bs[256 | fs] = 64512, Gs[fs] = 24, Gs[256 | fs] = 24) : (Bs[fs] = 31744, Bs[256 | fs] = 64512, Gs[fs] = 13, Gs[256 | fs] = 13)
      }
      const Ys = new Uint32Array(2048),
        Xs = new Uint32Array(64),
        rs = new Uint32Array(64);
      for (let fs = 1; fs < 1024; ++fs) {
        let ss = fs << 13,
          ds = 0;
        for (; 0 === (8388608 & ss);) ss <<= 1, ds -= 8388608;
        ss &= -8388609, ds += 947912704, Ys[fs] = ss | ds
      }
      for (let fs = 1024; fs < 2048; ++fs) Ys[fs] = 939524096 + (fs - 1024 << 13);
      for (let fs = 1; fs < 31; ++fs) Xs[fs] = fs << 23;
      Xs[31] = 1199570944, Xs[32] = 2147483648;
      for (let fs = 33; fs < 63; ++fs) Xs[fs] = 2147483648 + (fs - 32 << 23);
      Xs[63] = 3347054592;
      for (let fs = 1; fs < 64; ++fs) 32 !== fs && (rs[fs] = 1024);
      return fs = {
        floatView: ds,
        uint32View: xs,
        baseTable: Bs,
        shiftTable: Gs,
        mantissaTable: Ys,
        exponentTable: Xs,
        offsetTable: rs
      }, fs
    }
    const Gs = 65504;

    function Ys(ss) {
      const ds = Bs();
      ds.floatView[0] = ss;
      const xs = ds.uint32View[0],
        fs = xs >> 23 & 511;
      return ds.baseTable[fs] + ((8388607 & xs) >> ds.shiftTable[fs])
    }

    function Xs(ss) {
      const ds = Bs();
      return ds.uint32View[0] = ds.mantissaTable[ds.offsetTable[ss >> 10] + (1023 & ss)] + ds.exponentTable[ss >> 10], ds.floatView[0]
    }
  },
  43777: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      g: () => Bs,
      j: () => fs
    });
    const fs = ss => {
        const ds = ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss);
        return "function" === typeof ds.toBase64 ? ds.toBase64() : function(ss) {
          const ds = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let xs, fs, Bs, Gs, Ys, Xs, rs, Es = "",
            qs = 0;
          for (; qs < ss.length;) xs = ss[qs++], fs = qs < ss.length ? ss[qs++] : Number.NaN, Bs = qs < ss.length ? ss[qs++] : Number.NaN, Gs = xs >> 2, Ys = (3 & xs) << 4 | fs >> 4, Xs = (15 & fs) << 2 | Bs >> 6, rs = 63 & Bs, isNaN(fs) ? Xs = rs = 64 : isNaN(Bs) && (rs = 64), Es += ds.charAt(Gs) + ds.charAt(Ys) + ds.charAt(Xs) + ds.charAt(rs);
          return Es
        }(ds)
      },
      Bs = ss => atob(ss),
      Gs = ss => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(ss).buffer : function(ss) {
        const ds = Bs(ss),
          xs = ds.length,
          fs = new Uint8Array(new ArrayBuffer(xs));
        for (let Bs = 0; Bs < xs; Bs++) fs[Bs] = ds.charCodeAt(Bs);
        return fs.buffer
      }(ss)
  },
  43621: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Ys
    });
    let fs = [];
    class Bs {
      static SetImmediate(ss) {
        0 === fs.length && setTimeout((() => {
          const ss = fs;
          fs = [];
          for (const ds of ss) ds()
        }), 1), fs.push(ss)
      }
    }

    function Gs(ss, ds, xs) {
      try {
        if (ss()) return ds(), !0
      } catch (fs) {
        return xs?.(fs), !0
      }
      return !1
    }
    const Ys = function(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Ys = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Gs(ss, ds, xs)) return null;
      const Xs = setInterval((() => {
        Gs(ss, ds, xs) ? clearInterval(Xs) : (Bs -= fs, Bs < 0 && (clearInterval(Xs), xs?.(new Error("Operation timed out after maximum retries. " + (Ys || "")), !0)))
      }), fs);
      return () => clearInterval(Xs)
    }
  },
  43769: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    class fs {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(fs.CustomRequestHeaders).length > 0 || fs.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(ss) {
        return ss = (ss = ss.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(ss) {
        return fs.SkipRequestModificationForBabylonCDN && (ss.includes("preview.babylonjs.com") || ss.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(ss) {
        const ds = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (fs._ShouldSkipRequestModifications(ss)) return {
          url: ss,
          headers: ds
        };
        for (const Bs in fs.CustomRequestHeaders) {
          const ss = fs.CustomRequestHeaders[Bs];
          ss && (ds[Bs] = ss)
        }
        const xs = {
          setRequestHeader: (ss, xs) => {
            ds[ss] = xs
          }
        };
        for (const Bs of fs.CustomRequestModifiers) {
          if (fs._ShouldSkipRequestModifications(ss)) break;
          const ds = Bs(xs, ss);
          "string" === typeof ds && (ss = ds)
        }
        return {
          url: ss,
          headers: ds
        }
      }
      static async FetchAsync(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xs = ds.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: Bs,
            headers: Gs
          } = fs._CollectCustomizations(fs._CleanUrl(ss), ds.headers ?? {});
          return await fetch(Bs, {
            method: xs,
            headers: Gs,
            body: ds.body ?? void 0
          })
        }
        return await new Promise(((Bs, Gs) => {
          const Ys = new fs;
          Ys.responseType = "arraybuffer", Ys.addEventListener("readystatechange", (() => {
            if (4 === Ys.readyState)
              if (Ys.status >= 200 && Ys.status < 300) {
                const ss = "undefined" !== typeof Headers ? new Headers : void 0,
                  ds = Ys.getResponseHeader("Content-Type");
                ds && ss && ss.set("Content-Type", ds), "undefined" !== typeof Response ? Bs(new Response(Ys.response, {
                  status: Ys.status,
                  statusText: Ys.statusText,
                  headers: ss
                })) : Bs({
                  ok: !0,
                  status: Ys.status,
                  statusText: Ys.statusText,
                  headers: {
                    get: ss => Ys.getResponseHeader(ss)
                  },
                  arrayBuffer: async () => await Promise.resolve(Ys.response)
                })
              } else Gs(new Error(`HTTP ${Ys.status} loading '${Ys.requestURL}': ${Ys.statusText}`))
          })), Ys.open(xs, ss, ds.headers), Ys.send(ds.body ?? null)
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
      addEventListener(ss, ds, xs) {
        this._xhr.addEventListener(ss, ds, xs)
      }
      removeEventListener(ss, ds, xs) {
        this._xhr.removeEventListener(ss, ds, xs)
      }
      abort() {
        this._xhr.abort()
      }
      send(ss) {
        this._xhr.send(ss)
      }
      open(ss, ds, xs) {
        const {
          url: Bs,
          headers: Gs
        } = fs._CollectCustomizations(ds, xs);
        this._requestURL = fs._CleanUrl(Bs), this._xhr.open(ss, this._requestURL, !0);
        for (const fs in Gs) this._xhr.setRequestHeader(fs, Gs[fs])
      }
      setRequestHeader(ss, ds) {
        this._xhr.setRequestHeader(ss, ds)
      }
      getResponseHeader(ss) {
        return this._xhr.getResponseHeader(ss)
      }
    }
    fs.CustomRequestHeaders = {}, fs.CustomRequestModifiers = new Array, fs.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);