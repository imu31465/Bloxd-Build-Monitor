export const id = 315;
export const ids = [315];
export const modules = {
  43659: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds,
      f: () => xs,
      i: () => zs,
      k: () => qs,
      o: () => hs,
      q: () => Os,
      r: () => ps
    });
    var ks = ts(41872),
      os = ts(43664);

    function Es(ss, Cs, ts, ks) {
      switch (Cs) {
        case 5120: {
          let Cs = ss.getInt8(ts);
          return ks && (Cs = Math.max(Cs / 127, -1)), Cs
        }
        case 5121: {
          let Cs = ss.getUint8(ts);
          return ks && (Cs /= 255), Cs
        }
        case 5122: {
          let Cs = ss.getInt16(ts, !0);
          return ks && (Cs = Math.max(Cs / 32767, -1)), Cs
        }
        case 5123: {
          let Cs = ss.getUint16(ts, !0);
          return ks && (Cs /= 65535), Cs
        }
        case 5131:
          return (0, os.d)(ss.getUint16(ts, !0));
        case 5124:
          return ss.getInt32(ts, !0);
        case 5125:
          return ss.getUint32(ts, !0);
        case 5126:
          return ss.getFloat32(ts, !0);
        default:
          throw new Error(`Invalid component type ${Cs}`)
      }
    }

    function Ps(ss, Cs, ts, ks, Es) {
      switch (Cs) {
        case 5120:
          ks && (Es = Math.round(127 * Es)), ss.setInt8(ts, Es);
          break;
        case 5121:
          ks && (Es = Math.round(255 * Es)), ss.setUint8(ts, Es);
          break;
        case 5122:
          ks && (Es = Math.round(32767 * Es)), ss.setInt16(ts, Es, !0);
          break;
        case 5123:
          ks && (Es = Math.round(65535 * Es)), ss.setUint16(ts, Es, !0);
          break;
        case 5131:
          ss.setUint16(ts, (0, os.j)(Es), !0);
          break;
        case 5124:
          ss.setInt32(ts, Es, !0);
          break;
        case 5125:
          ss.setUint32(ts, Es, !0);
          break;
        case 5126:
          ss.setFloat32(ts, Es, !0);
          break;
        default:
          throw new Error(`Invalid component type ${Cs}`)
      }
    }

    function Os(ss) {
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

    function zs(ss, Cs, ts, ks, os, zs, hs, ps) {
      const xs = new Array(ks),
        Ds = new Array(ks);
      if (ss instanceof Array) {
        let os = Cs / 4;
        const Es = ts / 4;
        for (let Cs = 0; Cs < zs; Cs += ks) {
          for (let Cs = 0; Cs < ks; Cs++) xs[Cs] = Ds[Cs] = ss[os + Cs];
          ps(Ds, Cs);
          for (let Cs = 0; Cs < ks; Cs++) xs[Cs] !== Ds[Cs] && (ss[os + Cs] = Ds[Cs]);
          os += Es
        }
      } else {
        const qs = ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
          fs = Os(os);
        for (let ss = 0; ss < zs; ss += ks) {
          for (let ss = 0, ts = Cs; ss < ks; ss++, ts += fs) xs[ss] = Ds[ss] = Es(qs, os, ts, hs);
          ps(Ds, ss);
          for (let ss = 0, ts = Cs; ss < ks; ss++, ts += fs) xs[ss] !== Ds[ss] && Ps(qs, os, ts, hs, Ds[ss]);
          Cs += ts
        }
      }
    }

    function hs(ss, Cs, ts, os, Es, Ps, hs, ps) {
      const xs = Cs * Os(ts),
        Ds = hs * Cs;
      if (5126 !== ts || Es !== xs) {
        const ks = new Float32Array(Ds);
        return zs(ss, os, Es, Cs, ts, Ds, Ps, ((ss, ts) => {
          for (let os = 0; os < Cs; os++) ks[ts + os] = ss[os]
        })), ks
      }
      if (!(ss instanceof Array || ss instanceof Float32Array) || 0 !== os || ss.length !== Ds) {
        if (ss instanceof Array) {
          const Cs = os / 4;
          return ss.slice(Cs, Cs + Ds)
        }
        if (ArrayBuffer.isView(ss)) {
          const Cs = ss.byteOffset + os;
          return 0 !== (3 & Cs) && (ks.e.Warn("Float array must be aligned to 4-bytes border"), ps = !0), ps ? new Float32Array(ss.buffer.slice(Cs, Cs + Ds * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ss.buffer, Cs, Ds)
        }
        return new Float32Array(ss, os, Ds)
      }
      return ps ? ss.slice() : ss
    }

    function ps(ss, Cs, ts, os, Es, Ps, hs) {
      const ps = Os(ts),
        xs = function(ss) {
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
        }(ts),
        Ds = Ps * Cs;
      if (Array.isArray(ss)) {
        if (0 !== (3 & os) || 0 !== (3 & Es)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const ks = os / 4,
          Os = Es / 4;
        if (ks + (Ps - 1) * Os + Cs > ss.length) throw new Error("Last accessed index is out of bounds.");
        if (Os < Cs) throw new Error("Data stride cannot be smaller than the component size.");
        if (Os !== Cs) {
          const ks = new xs(Ds);
          return zs(ss, os, Es, Cs, ts, Ds, !1, ((ss, ts) => {
            for (let os = 0; os < Cs; os++) ks[ts + os] = ss[os]
          })), ks
        }
        return new xs(ss.slice(ks, ks + Ds))
      }
      let qs, fs = os;
      ArrayBuffer.isView(ss) ? (qs = ss.buffer, fs += ss.byteOffset) : qs = ss;
      if (fs + (Ps - 1) * Es + Cs * ps > qs.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const Hs = Cs * ps;
      if (Es < Hs) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Es !== Hs) {
        const ss = new xs(Ds),
          ts = new Uint8Array(qs, fs),
          ks = new Uint8Array(ss.buffer),
          os = Cs * ps;
        for (let Cs = 0, Os = 0, zs = 0; Cs < Ps; Cs++, Os += Es, zs += os) ks.set(ts.subarray(Os, Os + os), zs);
        return ss
      }
      return 1 !== ps && 0 !== (fs & ps - 1) && (ks.e.Warn("Array must be aligned to border of element size. Data will be copied."), hs = !0), hs ? new xs(qs.slice(fs, fs + Ds * ps)) : new xs(qs, fs, Ds)
    }

    function xs(ss, Cs, ts, os, Es, Ps, hs, ps) {
      const xs = Cs * Os(ts),
        Ds = hs * Cs;
      if (ps.length !== Ds) throw new Error("Output length is not valid");
      if (5126 === ts && Es === xs)
        if (ss instanceof Array) {
          const Cs = os / 4;
          ps.set(ss, Cs)
        } else if (ArrayBuffer.isView(ss)) {
        const Cs = ss.byteOffset + os;
        if (0 !== (3 & Cs)) return ks.e.Warn("Float array must be aligned to 4-bytes border"), void ps.set(new Float32Array(ss.buffer.slice(Cs, Cs + Ds * Float32Array.BYTES_PER_ELEMENT)));
        const ts = new Float32Array(ss.buffer, Cs, Ds);
        ps.set(ts)
      } else {
        const Cs = new Float32Array(ss, os, Ds);
        ps.set(Cs)
      } else zs(ss, os, Es, Cs, ts, Ds, Ps, ((ss, ts) => {
        for (let ks = 0; ks < Cs; ks++) ps[ts + ks] = ss[ks]
      }))
    }

    function Ds(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(ss)) {
        for (let os = 0; os < Cs; os++)
          if (ss[ts + os] - ks > 65535) return !0;
        return !1
      }
      return 4 === ss.BYTES_PER_ELEMENT
    }

    function qs(ss) {
      const Cs = ss.buffer;
      if (Cs instanceof ArrayBuffer) return ss;
      const ts = new ArrayBuffer(ss.byteLength);
      return new Uint8Array(ts).set(new Uint8Array(Cs, ss.byteOffset, ss.byteLength)), ts
    }
  },
  43476: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => vs,
      h: () => us,
      k: () => ns,
      j: () => bs,
      l: () => cs
    });
    class ks {
      constructor() {
        this.children = []
      }
      isValid(ss) {
        return !0
      }
      process(ss, Cs, ts) {
        let ks = "";
        if (this.line) {
          let ts = this.line;
          const os = Cs.processor;
          if (os) {
            os.lineProcessor && (ts = os.lineProcessor(ts, Cs.isFragment, Cs.processingContext));
            const ks = Cs.processor?.attributeKeywordName ?? "attribute",
              Es = Cs.isFragment && Cs.processor?.varyingFragmentKeywordName ? Cs.processor?.varyingFragmentKeywordName : !Cs.isFragment && Cs.processor?.varyingVertexKeywordName ? Cs.processor?.varyingVertexKeywordName : "varying";
            if (!Cs.isFragment && os.attributeProcessor && this.line.startsWith(ks)) ts = os.attributeProcessor(this.line, ss, Cs.processingContext);
            else if (os.varyingProcessor && (os.varyingCheck?.(this.line, Cs.isFragment) || !os.varyingCheck && this.line.startsWith(Es))) ts = os.varyingProcessor(this.line, Cs.isFragment, ss, Cs.processingContext);
            else if (os.uniformProcessor && os.uniformRegexp && os.uniformRegexp.test(this.line)) Cs.lookForClosingBracketForUniformBuffer || (ts = os.uniformProcessor(this.line, Cs.isFragment, ss, Cs.processingContext));
            else if (os.uniformBufferProcessor && os.uniformBufferRegexp && os.uniformBufferRegexp.test(this.line)) Cs.lookForClosingBracketForUniformBuffer || (ts = os.uniformBufferProcessor(this.line, Cs.isFragment, Cs.processingContext), Cs.lookForClosingBracketForUniformBuffer = !0);
            else if (os.textureProcessor && os.textureRegexp && os.textureRegexp.test(this.line)) ts = os.textureProcessor(this.line, Cs.isFragment, ss, Cs.processingContext);
            else if ((os.uniformProcessor || os.uniformBufferProcessor) && this.line.startsWith("uniform") && !Cs.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? os.uniformProcessor && (ts = os.uniformProcessor(this.line, Cs.isFragment, ss, Cs.processingContext)) : os.uniformBufferProcessor && (ts = os.uniformBufferProcessor(this.line, Cs.isFragment, Cs.processingContext), Cs.lookForClosingBracketForUniformBuffer = !0)
            }
            Cs.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Cs.lookForClosingBracketForUniformBuffer = !1, os.endOfUniformBufferProcessor && (ts = os.endOfUniformBufferProcessor(this.line, Cs.isFragment, Cs.processingContext)))
          }
          ks += ts + "\n"
        }
        for (const os of this.children) ks += os.process(ss, Cs, ts);
        return this.additionalDefineKey && (ss[this.additionalDefineKey] = this.additionalDefineValue || "true", ts[this.additionalDefineKey] = ss[this.additionalDefineKey]), ks
      }
    }
    class os {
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
        for (const Cs of ss) {
          if (!Cs || "\r" === Cs) continue;
          if ("#" === Cs[0]) {
            this._lines.push(Cs);
            continue
          }
          const ss = Cs.trim();
          if (!ss) continue;
          if (ss.startsWith("//")) {
            this._lines.push(Cs);
            continue
          }
          const ts = ss.indexOf(";");
          if (-1 === ts) this._lines.push(ss);
          else if (ts === ss.length - 1) ss.length > 1 && this._lines.push(ss);
          else {
            const ss = Cs.split(";");
            for (let Cs = 0; Cs < ss.length; Cs++) {
              let ts = ss[Cs];
              ts && (ts = ts.trim(), ts && this._lines.push(ts + (Cs !== ss.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Es extends ks {
      process(ss, Cs, ts) {
        for (let ks = 0; ks < this.children.length; ks++) {
          const os = this.children[ks];
          if (os.isValid(ss)) return os.process(ss, Cs, ts)
        }
        return ""
      }
    }
    class Ps extends ks {
      isValid(ss) {
        return this.testExpression.isTrue(ss)
      }
    }
    class Os {
      isTrue(ss) {
        return !0
      }
      static postfixToInfix(ss) {
        const Cs = [];
        for (const ts of ss)
          if (void 0 === Os._OperatorPriority[ts]) Cs.push(ts);
          else {
            const ss = Cs[Cs.length - 1],
              ks = Cs[Cs.length - 2];
            Cs.length -= 2, Cs.push(`(${ks}${ts}${ss})`)
          } return Cs[Cs.length - 1]
      }
      static infixToPostfix(ss) {
        const Cs = Os._InfixToPostfixCache.get(ss);
        if (Cs) return Cs.accessTime = Date.now(), Cs.result;
        if (!ss.includes("&&") && !ss.includes("||") && !ss.includes(")") && !ss.includes("(")) return [ss];
        const ts = [];
        let ks = -1;
        const os = () => {
            ps = ps.trim(), "" !== ps && (ts.push(ps), ps = "")
          },
          Es = ss => {
            ks < Os._Stack.length - 1 && (Os._Stack[++ks] = ss)
          },
          Ps = () => Os._Stack[ks],
          zs = () => -1 === ks ? "!!INVALID EXPRESSION!!" : Os._Stack[ks--];
        let hs = 0,
          ps = "";
        for (; hs < ss.length;) {
          const Cs = ss.charAt(hs),
            xs = hs < ss.length - 1 ? ss.substring(hs, 2 + hs) : "";
          if ("(" === Cs) ps = "", Es(Cs);
          else if (")" === Cs) {
            for (os(); - 1 !== ks && "(" !== Ps();) ts.push(zs());
            zs()
          } else if (Os._OperatorPriority[xs] > 1) {
            for (os(); - 1 !== ks && Os._OperatorPriority[Ps()] >= Os._OperatorPriority[xs];) ts.push(zs());
            Es(xs), hs++
          } else ps += Cs;
          hs++
        }
        for (os(); - 1 !== ks;) "(" === Ps() ? zs() : ts.push(zs());
        return Os._InfixToPostfixCache.size >= Os.InfixToPostfixCacheLimitSize && Os.ClearCache(), Os._InfixToPostfixCache.set(ss, {
          result: ts,
          accessTime: Date.now()
        }), ts
      }
      static ClearCache() {
        const ss = Array.from(Os._InfixToPostfixCache.entries()).sort(((ss, Cs) => ss[1].accessTime - Cs[1].accessTime));
        for (let Cs = 0; Cs < Os.InfixToPostfixCacheCleanupSize; Cs++) Os._InfixToPostfixCache.delete(ss[Cs][0])
      }
    }
    Os.InfixToPostfixCacheLimitSize = 5e4, Os.InfixToPostfixCacheCleanupSize = 25e3, Os._InfixToPostfixCache = new Map, Os._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, Os._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class zs extends Os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = ss, this.not = Cs
      }
      isTrue(ss) {
        let Cs = void 0 !== ss[this.define];
        return this.not && (Cs = !Cs), Cs
      }
    }
    class hs extends Os {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) || this.rightOperand.isTrue(ss)
      }
    }
    class ps extends Os {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) && this.rightOperand.isTrue(ss)
      }
    }
    class xs extends Os {
      constructor(ss, Cs, ts) {
        super(), this.define = ss, this.operand = Cs, this.testValue = ts
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(ss) {
        let Cs = !1;
        const ts = parseInt(void 0 != ss[this.define] ? ss[this.define] : this.define),
          ks = parseInt(void 0 != ss[this.testValue] ? ss[this.testValue] : this.testValue);
        if (isNaN(ts) || isNaN(ks)) return !1;
        switch (this.operand) {
          case ">":
            Cs = ts > ks;
            break;
          case "<":
            Cs = ts < ks;
            break;
          case "<=":
            Cs = ts <= ks;
            break;
          case ">=":
            Cs = ts >= ks;
            break;
          case "==":
            Cs = ts === ks;
            break;
          case "!=":
            Cs = ts !== ks
        }
        return Cs
      }
    }
    var Ds = ts(43468),
      qs = ts(43463);
    const fs = /defined\s*?\((.+?)\)/g,
      Hs = /defined\s*?\[(.+?)\]/g,
      Ts = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      Ms = /__decl__/,
      ws = /light\{X\}.(\w*)/g,
      Xs = /\{X\}/g,
      As = [],
      Ss = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function us(ss) {
      ss.processor && ss.processor.initializeShaders && ss.processor.initializeShaders(ss.processingContext)
    }

    function ns(ss, Cs, ts, ks) {
      Cs.processor?.preProcessShaderCode && (ss = Cs.processor.preProcessShaderCode(ss, Cs.isFragment)), bs(ss, Cs, (ss => {
        Cs.processCodeAfterIncludes && (ss = Cs.processCodeAfterIncludes(Cs.isFragment ? "fragment" : "vertex", ss, Cs.defines));
        const os = function(ss, Cs, ts) {
          let ks = function(ss, Cs) {
            if (Cs.processor?.noPrecision) return ss;
            const ts = Cs.shouldUseHighPrecisionShader; - 1 === ss.indexOf("precision highp float") ? ss = ts ? "precision highp float;\n" + ss : "precision mediump float;\n" + ss : ts || (ss = ss.replace("precision highp float", "precision mediump float"));
            return ss
          }(ss, Cs);
          if (!Cs.processor) return ks;
          if (0 === Cs.processor.shaderLanguage && -1 !== ks.indexOf("#version 3") && (ks = ks.replace("#version 300 es", ""), !Cs.processor.parseGLES3)) return ks;
          const os = Cs.defines,
            Es = Bs(Cs, ts);
          Cs.processor.preProcessor && (ks = Cs.processor.preProcessor(ks, os, Es, Cs.isFragment, Cs.processingContext));
          const Ps = {};
          ks = Fs(ks, Es, Cs, Ps), Cs.processor.postProcessor && (ks = Cs.processor.postProcessor(ks, os, Cs.isFragment, Cs.processingContext, ts ? {
            drawBuffersExtensionDisabled: !ts.getCaps().drawBuffersExtension
          } : {}, Es, Ps));
          ts?._features.needShaderCodeInlining && (ks = ts.inlineShaderCode(ks));
          return ks
        }(ss, Cs, ks);
        ts(os, ss)
      }))
    }

    function vs(ss, Cs, ts) {
      return ts.processor && ts.processor.finalizeShaders ? ts.processor.finalizeShaders(ss, Cs, ts.processingContext) : {
        vertexCode: ss,
        fragmentCode: Cs
      }
    }

    function ls(ss) {
      const Cs = /defined\((.+)\)/.exec(ss);
      if (Cs && Cs.length) return new zs(Cs[1].trim(), "!" === ss[0]);
      const ts = ["==", "!=", ">=", "<=", "<", ">"];
      let ks = "",
        os = 0;
      for (ks of ts)
        if (os = ss.indexOf(ks), os > -1) break;
      if (-1 === os) return new zs(ss);
      const Es = ss.substring(0, os).trim(),
        Ps = ss.substring(os + ks.length).trim();
      return new xs(Es, ks, Ps)
    }

    function Vs(ss, Cs) {
      const ts = new Ps,
        ks = ss.substring(0, Cs);
      let os = ss.substring(Cs);
      return os = os.substring(0, (os.indexOf("//") + 1 || os.length + 1) - 1).trim(), ts.testExpression = "#ifdef" === ks ? new zs(os) : "#ifndef" === ks ? new zs(os, !0) : function(ss) {
        ss = ss.replace(fs, "defined[$1]");
        const Cs = Os.infixToPostfix(ss),
          ts = [];
        for (const os of Cs)
          if ("||" !== os && "&&" !== os) ts.push(os);
          else if (ts.length >= 2) {
          let ss = ts[ts.length - 1],
            Cs = ts[ts.length - 2];
          ts.length -= 2;
          const ks = "&&" == os ? new ps : new hs;
          "string" === typeof ss && (ss = ss.replace(Hs, "defined($1)")), "string" === typeof Cs && (Cs = Cs.replace(Hs, "defined($1)")), ks.leftOperand = "string" === typeof Cs ? ls(Cs) : Cs, ks.rightOperand = "string" === typeof ss ? ls(ss) : ss, ts.push(ks)
        }
        let ks = ts[ts.length - 1];
        return "string" === typeof ks && (ks = ks.replace(Hs, "defined($1)")), "string" === typeof ks ? ls(ks) : ks
      }(os), ts
    }

    function Gs(ss, Cs, ts, os) {
      let Es;
      for (; as(ss, ts, os);) {
        Es = ss.currentLine;
        const Ps = Es.substring(0, 5).toLowerCase();
        if ("#else" === Ps) {
          const ts = new ks;
          return Cs.children.push(ts), void as(ss, ts, os)
        }
        if ("#elif" === Ps) {
          const ss = Vs(Es, 5);
          Cs.children.push(ss), ts = ss
        }
      }
    }

    function as(ss, Cs, ts) {
      for (; ss.canRead;) {
        ss.lineIndex++;
        const os = ss.currentLine;
        if (os.indexOf("#") >= 0) {
          const ks = Ss.exec(os);
          if (ks && ks.length) {
            switch (ks[0]) {
              case "#ifdef": {
                const ks = new Es;
                Cs.children.push(ks);
                const Ps = Vs(os, 6);
                ks.children.push(Ps), Gs(ss, ks, Ps, ts);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const ks = new Es;
                Cs.children.push(ks);
                const Ps = Vs(os, 7);
                ks.children.push(Ps), Gs(ss, ks, Ps, ts);
                break
              }
              case "#if": {
                const ks = new Es,
                  Ps = Vs(os, 3);
                Cs.children.push(ks), ks.children.push(Ps), Gs(ss, ks, Ps, ts);
                break
              }
            }
            continue
          }
        }
        const Ps = new ks;
        if (Ps.line = os, Cs.children.push(Ps), "#" === os[0] && "d" === os[1]) {
          const ss = os.replace(";", "").split(" ");
          Ps.additionalDefineKey = ss[1], 3 === ss.length && (Ps.additionalDefineValue = ss[2])
        }
      }
      return !1
    }

    function Fs(ss, Cs, ts, Es) {
      const Ps = new ks,
        Os = new os;
      return Os.lineIndex = -1, Os.lines = ss.split("\n"), as(Os, Ps, Es), Ps.process(Cs, ts, Es)
    }

    function Bs(ss, Cs) {
      const ts = ss.defines,
        ks = {};
      for (const os of ts) {
        const ss = os.replace("#define", "").replace(";", "").trim().split(" ");
        ks[ss[0]] = ss.length > 1 ? ss[1] : ""
      }
      return 0 === ss.processor?.shaderLanguage && (ks.GL_ES = "true"), ks.__VERSION__ = ss.version, ks[ss.platformName] = "true", (0, qs.h)(ks, Cs?.isNDCHalfZRange, Cs?.hOs, Cs?.useExactSrgbConversions), ks
    }

    function bs(ss, Cs, ts) {
      let ks;
      for (As.length = 0; null !== (ks = Ts.exec(ss));) As.push(ks);
      let os = [ss],
        Es = !1;
      for (const Os of As) {
        let ss = Os[1];
        if (-1 !== ss.indexOf("__decl__") && (ss = ss.replace(Ms, ""), Cs.supportsUniformBuffers && (ss = ss.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ss += "Declaration"), !Cs.includesShadersStore[ss]) {
          const ks = Cs.shadersRepository + "ShadersInclude/" + ss + ".fx";
          return void cs.loadFile(ks, (ks => {
            Cs.includesShadersStore[ss] = ks, bs(os.join(""), Cs, ts)
          }))
        } {
          let ts = Cs.includesShadersStore[ss];
          if (Os[2]) {
            const ss = Os[3].split(",");
            for (let Cs = 0; Cs < ss.length; Cs += 2) {
              const ks = new RegExp(ss[Cs], "g"),
                os = ss[Cs + 1];
              ts = ts.replace(ks, os)
            }
          }
          if (Os[4]) {
            const ss = Os[5];
            if (-1 !== ss.indexOf("..")) {
              const ks = ss.split(".."),
                os = parseInt(ks[0]);
              let Es = parseInt(ks[1]),
                Ps = ts.slice(0);
              ts = "", isNaN(Es) && (Es = Cs.indexParameters[ks[1]]);
              for (let ss = os; ss < Es; ss++) Cs.supportsUniformBuffers || (Ps = Ps.replace(ws, ((ss, Cs) => Cs + "{X}"))), ts += Ps.replace(Xs, ss.toString()) + "\n"
            } else Cs.supportsUniformBuffers || (ts = ts.replace(ws, ((ss, Cs) => Cs + "{X}"))), ts = ts.replace(Xs, ss)
          }
          const ks = [];
          for (const ss of os) {
            const Cs = ss.split(Os[0]);
            for (let ss = 0; ss < Cs.length - 1; ss++) ks.push(Cs[ss]), ks.push(ts);
            ks.push(Cs[Cs.length - 1])
          }
          os = ks, Es = Es || ts.indexOf("#include<") >= 0 || ts.indexOf("#include <") >= 0
        }
      }
      As.length = 0;
      const Ps = os.join("");
      Es ? bs(Ps.toString(), Cs, ts) : ts(Ps)
    }
    const cs = {
      loadFile: (ss, Cs, ts, ks, os, Es) => {
        throw (0, Ds.j)("FileTools")
      }
    }
  },
  43463: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      e: () => Es,
      h: () => Os,
      i: () => Ps,
      m: () => zs
    });
    var ks = ts(43468);
    const os = {};

    function Es(ss, Cs) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Cs ? Cs + "\n" : "") + ss
    }

    function Ps(ss, Cs, ts, Es, Ps, Os, zs) {
      const hs = zs || os.loadFile;
      if (!hs) throw (0, ks.j)("FileTools");
      return hs(ss, Cs, ts, Es, Ps, Os)
    }

    function Os(ss, Cs, ts, ks) {
      if (ss) return Cs ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, ts ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(ks ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
      {
        let ss = "";
        return Cs && (ss += "#define IS_NDC_HALF_ZRANGE"), ts && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), ks && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
      }
    }

    function zs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ks = arguments.length > 3 ? arguments[3] : void 0;
      switch (ss) {
        case 3: {
          const ss = new Int8Array(Cs);
          return ks && ss.set(new Int8Array(ks)), ss
        }
        case 0: {
          const ss = new Uint8Array(Cs);
          return ks && ss.set(new Uint8Array(ks)), ss
        }
        case 4: {
          const ss = "number" !== typeof Cs ? new Int16Array(Cs) : new Int16Array(ts ? Cs / 2 : Cs);
          return ks && ss.set(new Int16Array(ks)), ss
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const ss = "number" !== typeof Cs ? new Uint16Array(Cs) : new Uint16Array(ts ? Cs / 2 : Cs);
          return ks && ss.set(new Uint16Array(ks)), ss
        }
        case 6: {
          const ss = "number" !== typeof Cs ? new Int32Array(Cs) : new Int32Array(ts ? Cs / 4 : Cs);
          return ks && ss.set(new Int32Array(ks)), ss
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const ss = "number" !== typeof Cs ? new Uint32Array(Cs) : new Uint32Array(ts ? Cs / 4 : Cs);
          return ks && ss.set(new Uint32Array(ks)), ss
        }
        case 1: {
          const ss = "number" !== typeof Cs ? new Float32Array(Cs) : new Float32Array(ts ? Cs / 4 : Cs);
          return ks && ss.set(new Float32Array(ks)), ss
        }
      }
      const os = new Uint8Array(Cs);
      return ks && os.set(new Uint8Array(ks)), os
    }
  },
  43468: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs,
      g: () => ps,
      i: () => zs,
      j: () => os
    });
    const ks = {};

    function os(ss) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !ks[ss]) return ks[ss] = !0, `${ss} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Es = {};
    let Ps = !1,
      Os = 0;

    function zs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ks = function() {
        if ((ts || Ps) && 0 === Os) {
          const ts = `${ss}.${Cs}`;
          Es[ts] || (Es[ts] = !0, console.warn(`[Babylon.js] ${ts}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return ks.__isSideEffectStub = !0, ks
    }

    function hs(ss) {
      return !!ss && !ss.__isSideEffectStub
    }

    function ps(ss, Cs) {
      return {
        get() {},
        set(ss) {
          Object.defineProperty(this, Cs, {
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
  43456: (ss, Cs, ts) => {
    function ks() {
      return "undefined" !== typeof window
    }

    function os() {
      return "undefined" !== typeof navigator
    }

    function Es() {
      return "undefined" !== typeof document
    }

    function Ps(ss) {
      let Cs = "",
        ts = ss.firstChild;
      for (; ts;) 3 === ts.nodeType && (Cs += ts.textContent), ts = ts.nextSibling;
      return Cs
    }
    ts.d(Cs, {
      c: () => Ps,
      d: () => Es,
      e: () => os,
      h: () => ks
    })
  },
  43643: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      g: () => os,
      k: () => Es
    });
    class ks extends Error {}
    ks._setPrototypeOf = Object.setPrototypeOf || ((ss, Cs) => (ss.__proto__ = Cs, ss));
    const os = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Es extends ks {
      constructor(ss, Cs, ts) {
        super(ss), this.errorCode = Cs, this.innerError = ts, this.name = "RuntimeError", ks._setPrototypeOf(this, Es.prototype)
      }
    }
  },
  43632: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Bs,
      i: () => Xs,
      j: () => Vs,
      l: () => as,
      n: () => vs,
      q: () => us,
      r: () => ns,
      u: () => Ls,
      x: () => ls,
      z: () => As
    });
    var ks = ts(43640),
      os = ts(43456),
      Es = ts(40199);
    class Ps {}
    Ps.FilesToLoad = {};
    var Os = ts(43643),
      zs = ts(43652),
      hs = ts(40194),
      ps = ts(43463),
      xs = ts(43476),
      Ds = ts(41872),
      qs = ts(43478),
      fs = ts(43659);
    const Hs = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Ts extends Os.k {
      constructor(ss, Cs) {
        super(ss, Os.g.LoadFileError), this.name = "LoadFileError", Os.c._setPrototypeOf(this, Ts.prototype), Cs instanceof ks.e ? this.request = Cs : this.file = Cs
      }
    }
    class Ms extends Os.k {
      constructor(ss, Cs) {
        super(ss, Os.g.RequestFileError), this.request = Cs, this.name = "RequestFileError", Os.c._setPrototypeOf(this, Ms.prototype)
      }
    }
    class ws extends Os.k {
      constructor(ss, Cs) {
        super(ss, Os.g.ReadFileError), this.file = Cs, this.name = "ReadFileError", Os.c._setPrototypeOf(this, ws.prototype)
      }
    }
    const Xs = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (ts, ks, os) => 0 !== ks.status || os >= ss || -1 !== ts.indexOf("file:") ? -1 : Math.pow(2, os) * Cs
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: ss => ss,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: ss => ss,
        CleanUrl: ss => ss = ss.replace(/#/gm, "%23")
      },
      As = (ss, Cs) => {
        if ((!ss || 0 !== ss.indexOf("data:")) && Xs.CorsBehavior)
          if ("string" === typeof Xs.CorsBehavior || Xs.CorsBehavior instanceof String) Cs.crossOrigin = Xs.CorsBehavior;
          else {
            const ts = Xs.CorsBehavior(ss);
            ts && (Cs.crossOrigin = ts)
          }
      },
      Ss = {
        getRequiredSize: null
      },
      us = function(ss, Cs, ts, os) {
        let Es, Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          ps = arguments.length > 5 ? arguments[5] : void 0,
          xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : hs.e.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !xs?._features.forceBitmapOverHTMLImageElement) return ts("LoadImage is only supported in web or BabylonNative environments."), null;
        if (xs?._features.forceBitmapOverHTMLImageElement && "string" !== typeof ss && "undefined" !== typeof Blob) {
          let ks;
          if (ss instanceof Blob) ks = ss;
          else {
            const Cs = ss instanceof ArrayBuffer ? ss : (0, fs.k)(ss);
            ks = new Blob([Cs], {
              type: Os
            })
          }
          return xs.createImageBitmap(ks, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...ps
          }).then(Cs).catch((Cs => {
            ts && ts("Error while trying to load image: " + ss, Cs)
          })), null
        }
        let Ds = !1;
        if (ss instanceof ArrayBuffer || ArrayBuffer.isView(ss))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let Cs;
            Cs = ss instanceof ArrayBuffer ? ss : (0, fs.k)(ss), Es = URL.createObjectURL(new Blob([Cs], {
              type: Os
            })), Ds = !0
          } else Es = `data:${Os};base64,` + (0, zs.i)(ss);
        else ss instanceof Blob ? (Es = URL.createObjectURL(ss), Ds = !0) : (Es = Xs.CleanUrl(ss), Es = Xs.PreprocessUrl(Es));
        const qs = Cs => {
          if (ts) {
            const ks = Es || ss.toString();
            ts(`Error while trying to load image: ${0===ks.indexOf("http")||ks.length<=128?ks:ks.slice(0,128)+"..."}`, Cs)
          }
        };
        if (xs?._features.forceBitmapOverHTMLImageElement) return vs(Es, (ks => {
          xs.createImageBitmap(new Blob([ks], {
            type: Os
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...ps
          }).then((ss => {
            Cs(ss), Ds && URL.revokeObjectURL(Es)
          })).catch((Cs => {
            ts && ts("Error while trying to load image: " + ss, Cs)
          }))
        }), void 0, os || void 0, !0, ((ss, Cs) => {
          qs(Cs)
        })), null;
        const Hs = new Image;
        if (Ss.getRequiredSize) {
          const Cs = Ss.getRequiredSize(ss);
          Cs.width && (Hs.width = Cs.width), Cs.height && (Hs.height = Cs.height)
        }
        As(Es, Hs);
        const Ts = [],
          Ms = () => {
            for (const ss of Ts) ss.target.removeEventListener(ss.name, ss.handler);
            Ts.length = 0
          };
        Ts.push({
          target: Hs,
          name: "load",
          handler: () => {
            Ms(), Cs(Hs), Ds && Hs.src && URL.revokeObjectURL(Hs.src)
          }
        }), Ts.push({
          target: Hs,
          name: "error",
          handler: ss => {
            Ms(), qs(ss), Ds && Hs.src && URL.revokeObjectURL(Hs.src)
          }
        }), Ts.push({
          target: document,
          name: "securitypolicyviolation",
          handler: ss => {
            if (ss.blockedURI !== Hs.src || "Rx" === ss.disposition) return;
            Ms();
            const Cs = new Error(`CSP violation of policy ${ss.effectiveDirective} ${ss.blockedURI}. Current policy is ${ss.originalPolicy}`);
            hs.e.UseFallbackTexture = !1, qs(Cs), Ds && Hs.src && URL.revokeObjectURL(Hs.src), Hs.src = ""
          }
        }), (() => {
          for (const ss of Ts) ss.target.addEventListener(ss.name, ss.handler)
        })();
        const ws = "blob:" === Es.substring(0, 5),
          us = "data:" === Es.substring(0, 5),
          ns = () => {
            ws || us || !ks.e.IsCustomRequestAvailable ? Hs.src = Es : vs(Es, ((ss, Cs, ts) => {
              const ks = new Blob([ss], {
                  type: !Os && ts ? ts : Os
                }),
                os = URL.createObjectURL(ks);
              Ds = !0, Hs.src = os
            }), void 0, os || void 0, !0, ((ss, Cs) => {
              qs(Cs)
            }))
          },
          ls = () => {
            os && os.loadImage(Es, Hs)
          };
        if (!ws && !us && os && os.enableTexturesOffline) os.open(ls, ns);
        else {
          if (-1 !== Es.indexOf("file:")) {
            const ss = decodeURIComponent(Es.substring(5).toLowerCase());
            if (Ps.FilesToLoad[ss] && "undefined" !== typeof URL) {
              try {
                let Cs;
                try {
                  Cs = URL.createObjectURL(Ps.FilesToLoad[ss])
                } catch (Vs) {
                  Cs = URL.createObjectURL(Ps.FilesToLoad[ss])
                }
                Hs.src = Cs, Ds = !0
              } catch (Gs) {
                Hs.src = ""
              }
              return Hs
            }
          }
          ns()
        }
        return Hs
      },
      ns = (ss, Cs, ts, ks, os) => {
        const Ps = new FileReader,
          Os = {
            onCompleteObservable: new Es.e,
            abort: () => Ps.abort()
          };
        return Ps.onloadend = () => Os.onCompleteObservable.notifyObservers(Os), os && (Ps.onerror = () => {
          os(new ws(`Unable to read ${ss.name}`, ss))
        }), Ps.onload = ss => {
          Cs(ss.target.result)
        }, ts && (Ps.onprogress = ts), ks ? Ps.readAsArrayBuffer(ss) : Ps.readAsText(ss), Os
      },
      vs = (ss, Cs, ts, ks, os, zs, hs) => {
        if (ss.name) return ns(ss, Cs, ts, os, zs ? ss => {
          zs(void 0, ss)
        } : void 0);
        const ps = ss;
        if (-1 !== ps.indexOf("file:")) {
          let ss = decodeURIComponent(ps.substring(5).toLowerCase());
          0 === ss.indexOf("./") && (ss = ss.substring(2));
          const ks = Ps.FilesToLoad[ss];
          if (ks) return ns(ks, Cs, ts, os, zs ? ss => zs(void 0, new Ts(ss.message, ss.file)) : void 0)
        }
        const {
          match: xs,
          type: fs
        } = Fs(ps);
        if (xs) {
          const ss = {
            onCompleteObservable: new Es.e,
            abort: () => () => {}
          };
          try {
            const ss = os ? Bs(ps) : bs(ps);
            Cs(ss, void 0, fs)
          } catch (Os) {
            zs ? zs(void 0, Os) : Ds.e.Error(Os.message || "Failed to parse the Data URL")
          }
          return qs.b.SetImmediate((() => {
            ss.onCompleteObservable.notifyObservers(ss)
          })), ss
        }
        return ls(ps, ((ss, ts) => {
          Cs(ss, ts?.responseURL, ts?.getResponseHeader("content-type"))
        }), ts, ks, os, zs ? ss => {
          zs(ss.request, new Ts(ss.message, ss.request))
        } : void 0, hs)
      },
      ls = (ss, Cs, ts, Ps, Os, zs, ps) => {
        null !== Ps && (Ps ?? (Ps = hs.e.LastCreatedScene?.offlineProvider)), ss = Xs.CleanUrl(ss), ss = Xs.PreprocessUrl(ss);
        const xs = Xs.BaseUrl + ss;
        let qs = !1;
        const fs = {
            onCompleteObservable: new Es.e,
            abort: () => qs = !0
          },
          Hs = () => {
            let ss, Es = new ks.e,
              Ps = null;
            const hs = () => {
              Es && (ts && Es.removeEventListener("progress", ts), ss && Es.removeEventListener("readystatechange", ss), Es.removeEventListener("loadend", Hs))
            };
            let Hs = () => {
              hs(), fs.onCompleteObservable.notifyObservers(fs), fs.onCompleteObservable.clear(), ts = void 0, ss = null, Hs = null, zs = void 0, ps = void 0, Cs = void 0
            };
            fs.abort = () => {
              qs = !0, Hs && Hs(), Es && Es.readyState !== (XMLHttpRequest.DONE || 4) && Es.abort(), null !== Ps && (clearTimeout(Ps), Ps = null), Es = null
            };
            const Ts = ss => {
                const Cs = ss.message || "Unknown error";
                zs && Es ? zs(new Ms(Cs, Es)) : Ds.e.Error(Cs)
              },
              ws = Ds => {
                if (Es) {
                  if (Es.open("GET", xs), ps) try {
                    ps(Es)
                  } catch (fs) {
                    return void Ts(fs)
                  }
                  Os && (Es.responseType = "arraybuffer"), ts && Es.addEventListener("progress", ts), Hs && Es.addEventListener("loadend", Hs), ss = () => {
                    if (!qs && Es && Es.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (ss && Es.removeEventListener("readystatechange", ss), Es.status >= 200 && Es.status < 300 || 0 === Es.status && (!(0, os.h)() || Gs())) {
                        const ss = Os ? Es.response : Es.responseText;
                        if (null !== ss) {
                          try {
                            Cs && Cs(ss, Es)
                          } catch (fs) {
                            Ts(fs)
                          }
                          return
                        }
                      }
                      const ts = Xs.DefaultRetryStrategy;
                      if (ts) {
                        const ss = ts(xs, Es, Ds);
                        if (-1 !== ss) return hs(), Es = new ks.e, void(Ps = setTimeout((() => ws(Ds + 1)), ss))
                      }
                      const ps = new Ms("Error status: " + Es.status + " " + Es.statusText + " - Unable to load " + xs, Es);
                      zs && zs(ps)
                    }
                  }, Es.addEventListener("readystatechange", ss), Es.send()
                }
              };
            ws(0)
          };
        if (Ps && Ps.enableSceneOffline && !ss.startsWith("blob:")) {
          const ks = ss => {
              ss && ss.status > 400 ? zs && zs(ss) : Hs()
            },
            os = () => {
              Ps && Ps.loadFile(Xs.BaseUrl + ss, (ss => {
                !qs && Cs && Cs(ss), fs.onCompleteObservable.notifyObservers(fs)
              }), ts ? ss => {
                !qs && ts && ts(ss)
              } : void 0, ks, Os)
            };
          Ps.open(os, ks)
        } else Hs();
        return fs
      },
      Vs = ss => {
        const {
          match: Cs,
          type: ts
        } = Fs(ss);
        if (Cs) return ts || void 0;
        const ks = ss.lastIndexOf(".");
        switch (ss.substring(ks + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "mJ":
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
      Gs = () => "undefined" !== typeof location && "file:" === location.protocol,
      as = ss => Hs.test(ss),
      Fs = ss => {
        const Cs = Hs.exec(ss);
        if (null === Cs || 0 === Cs.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: Cs[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function Bs(ss) {
      return (0, zs.c)(ss.split(",")[1])
    }
    const bs = ss => (0, zs.f)(ss.split(",")[1]);
    let cs;
    const Ks = (ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) => {
      cs = {
        DecodeBase64UrlToBinary: ss,
        DecodeBase64UrlToString: Cs,
        DefaultRetryStrategy: ts.DefaultRetryStrategy,
        BaseUrl: ts.BaseUrl,
        CorsBehavior: ts.CorsBehavior,
        PreprocessUrl: ts.PreprocessUrl,
        IsBase64DataUrl: ks,
        IsFileURL: os,
        LoadFile: Es,
        LoadImage: Ps,
        ReadFile: Os,
        RequestFile: zs,
        SetCorsBehavior: hs
      }, Object.defineProperty(cs, "DefaultRetryStrategy", {
        get: function() {
          return ts.DefaultRetryStrategy
        },
        set: function(ss) {
          ts.DefaultRetryStrategy = ss
        }
      }), Object.defineProperty(cs, "BaseUrl", {
        get: function() {
          return ts.BaseUrl
        },
        set: function(ss) {
          ts.BaseUrl = ss
        }
      }), Object.defineProperty(cs, "PreprocessUrl", {
        get: function() {
          return ts.PreprocessUrl
        },
        set: function(ss) {
          ts.PreprocessUrl = ss
        }
      }), Object.defineProperty(cs, "CorsBehavior", {
        get: function() {
          return ts.CorsBehavior
        },
        set: function(ss) {
          ts.CorsBehavior = ss
        }
      })
    };
    let Rs = !1;

    function Ls() {
      Rs || (Rs = !0, Ks(Bs, bs, Xs, as, Gs, vs, us, ns, ls, As), ps.b.loadFile = vs, ps.b.loadImage = us, xs.l.loadFile = vs)
    }
  },
  43664: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => Es,
      j: () => Ps
    });
    let ks = null;

    function os() {
      if (ks) return ks;
      const ss = new ArrayBuffer(4),
        Cs = new Float32Array(ss),
        ts = new Uint32Array(ss),
        os = new Uint32Array(512),
        Es = new Uint32Array(512);
      for (let ks = 0; ks < 256; ++ks) {
        const ss = ks - 127;
        ss < -24 ? (os[ks] = 0, os[256 | ks] = 32768, Es[ks] = 24, Es[256 | ks] = 24) : ss < -14 ? (os[ks] = 1024 >> -ss - 14, os[256 | ks] = 1024 >> -ss - 14 | 32768, Es[ks] = -ss - 1, Es[256 | ks] = -ss - 1) : ss <= 15 ? (os[ks] = ss + 15 << 10, os[256 | ks] = ss + 15 << 10 | 32768, Es[ks] = 13, Es[256 | ks] = 13) : ss < 128 ? (os[ks] = 31744, os[256 | ks] = 64512, Es[ks] = 24, Es[256 | ks] = 24) : (os[ks] = 31744, os[256 | ks] = 64512, Es[ks] = 13, Es[256 | ks] = 13)
      }
      const Ps = new Uint32Array(2048),
        Os = new Uint32Array(64),
        zs = new Uint32Array(64);
      for (let ks = 1; ks < 1024; ++ks) {
        let ss = ks << 13,
          Cs = 0;
        for (; 0 === (8388608 & ss);) ss <<= 1, Cs -= 8388608;
        ss &= -8388609, Cs += 947912704, Ps[ks] = ss | Cs
      }
      for (let ks = 1024; ks < 2048; ++ks) Ps[ks] = 939524096 + (ks - 1024 << 13);
      for (let ks = 1; ks < 31; ++ks) Os[ks] = ks << 23;
      Os[31] = 1199570944, Os[32] = 2147483648;
      for (let ks = 33; ks < 63; ++ks) Os[ks] = 2147483648 + (ks - 32 << 23);
      Os[63] = 3347054592;
      for (let ks = 1; ks < 64; ++ks) 32 !== ks && (zs[ks] = 1024);
      return ks = {
        floatView: Cs,
        uint32View: ts,
        baseTable: os,
        shiftTable: Es,
        mantissaTable: Ps,
        exponentTable: Os,
        offsetTable: zs
      }, ks
    }
    const Es = 65504;

    function Ps(ss) {
      const Cs = os();
      Cs.floatView[0] = ss;
      const ts = Cs.uint32View[0],
        ks = ts >> 23 & 511;
      return Cs.baseTable[ks] + ((8388607 & ts) >> Cs.shiftTable[ks])
    }

    function Os(ss) {
      const Cs = os();
      return Cs.uint32View[0] = Cs.mantissaTable[Cs.offsetTable[ss >> 10] + (1023 & ss)] + Cs.exponentTable[ss >> 10], Cs.floatView[0]
    }
  },
  43652: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      f: () => os,
      i: () => ks
    });
    const ks = ss => {
        const Cs = ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss);
        return "function" === typeof Cs.toBase64 ? Cs.toBase64() : function(ss) {
          const Cs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let ts, ks, os, Es, Ps, Os, zs, hs = "",
            ps = 0;
          for (; ps < ss.length;) ts = ss[ps++], ks = ps < ss.length ? ss[ps++] : Number.NaN, os = ps < ss.length ? ss[ps++] : Number.NaN, Es = ts >> 2, Ps = (3 & ts) << 4 | ks >> 4, Os = (15 & ks) << 2 | os >> 6, zs = 63 & os, isNaN(ks) ? Os = zs = 64 : isNaN(os) && (zs = 64), hs += Cs.charAt(Es) + Cs.charAt(Ps) + Cs.charAt(Os) + Cs.charAt(zs);
          return hs
        }(Cs)
      },
      os = ss => atob(ss),
      Es = ss => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(ss).buffer : function(ss) {
        const Cs = os(ss),
          ts = Cs.length,
          ks = new Uint8Array(new ArrayBuffer(ts));
        for (let os = 0; os < ts; os++) ks[os] = Cs.charCodeAt(os);
        return ks.buffer
      }(ss)
  },
  43478: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      e: () => Ps
    });
    let ks = [];
    class os {
      static SetImmediate(ss) {
        0 === ks.length && setTimeout((() => {
          const ss = ks;
          ks = [];
          for (const Cs of ss) Cs()
        }), 1), ks.push(ss)
      }
    }

    function Es(ss, Cs, ts) {
      try {
        if (ss()) return Cs(), !0
      } catch (ks) {
        return ts?.(ks), !0
      }
      return !1
    }
    const Ps = function(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Ps = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Es(ss, Cs, ts)) return null;
      const Os = setInterval((() => {
        Es(ss, Cs, ts) ? clearInterval(Os) : (os -= ks, os < 0 && (clearInterval(Os), ts?.(new Error("Operation timed out after maximum retries. " + (Ps || "")), !0)))
      }), ks);
      return () => clearInterval(Os)
    }
  },
  43640: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(ks.CustomRequestHeaders).length > 0 || ks.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(ss) {
        return ss = (ss = ss.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(ss) {
        return ks.SkipRequestModificationForBabylonCDN && (ss.includes("preview.babylonjs.com") || ss.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(ss) {
        const Cs = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (ks._ShouldSkipRequestModifications(ss)) return {
          url: ss,
          headers: Cs
        };
        for (const os in ks.CustomRequestHeaders) {
          const ss = ks.CustomRequestHeaders[os];
          ss && (Cs[os] = ss)
        }
        const ts = {
          setRequestHeader: (ss, ts) => {
            Cs[ss] = ts
          }
        };
        for (const os of ks.CustomRequestModifiers) {
          if (ks._ShouldSkipRequestModifications(ss)) break;
          const Cs = os(ts, ss);
          "string" === typeof Cs && (ss = Cs)
        }
        return {
          url: ss,
          headers: Cs
        }
      }
      static async FetchAsync(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ts = Cs.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: os,
            headers: Es
          } = ks._CollectCustomizations(ks._CleanUrl(ss), Cs.headers ?? {});
          return await fetch(os, {
            method: ts,
            headers: Es,
            body: Cs.body ?? void 0
          })
        }
        return await new Promise(((os, Es) => {
          const Ps = new ks;
          Ps.responseType = "arraybuffer", Ps.addEventListener("readystatechange", (() => {
            if (4 === Ps.readyState)
              if (Ps.status >= 200 && Ps.status < 300) {
                const ss = "undefined" !== typeof Headers ? new Headers : void 0,
                  Cs = Ps.getResponseHeader("Content-Type");
                Cs && ss && ss.set("Content-Type", Cs), "undefined" !== typeof Response ? os(new Response(Ps.response, {
                  status: Ps.status,
                  statusText: Ps.statusText,
                  headers: ss
                })) : os({
                  ok: !0,
                  status: Ps.status,
                  statusText: Ps.statusText,
                  headers: {
                    get: ss => Ps.getResponseHeader(ss)
                  },
                  arrayBuffer: async () => await Promise.resolve(Ps.response)
                })
              } else Es(new Error(`HTTP ${Ps.status} loading '${Ps.requestURL}': ${Ps.statusText}`))
          })), Ps.open(ts, ss, Cs.headers), Ps.send(Cs.body ?? null)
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
      addEventListener(ss, Cs, ts) {
        this._xhr.addEventListener(ss, Cs, ts)
      }
      removeEventListener(ss, Cs, ts) {
        this._xhr.removeEventListener(ss, Cs, ts)
      }
      abort() {
        this._xhr.abort()
      }
      send(ss) {
        this._xhr.send(ss)
      }
      open(ss, Cs, ts) {
        const {
          url: os,
          headers: Es
        } = ks._CollectCustomizations(Cs, ts);
        this._requestURL = ks._CleanUrl(os), this._xhr.open(ss, this._requestURL, !0);
        for (const ks in Es) this._xhr.setRequestHeader(ks, Es[ks])
      }
      setRequestHeader(ss, Cs) {
        this._xhr.setRequestHeader(ss, Cs)
      }
      getResponseHeader(ss) {
        return this._xhr.getResponseHeader(ss)
      }
    }
    ks.CustomRequestHeaders = {}, ks.CustomRequestModifiers = new Array, ks.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);