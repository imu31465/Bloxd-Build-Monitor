export const id = 315;
export const ids = [315];
export const modules = {
  43604: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ds,
      f: () => Xs,
      g: () => vs,
      i: () => os,
      m: () => Fs,
      q: () => gs,
      r: () => zs
    });
    var Ps = qs(41789),
      as = qs(43611);

    function Ys(ss, Ms, qs, Ps) {
      switch (Ms) {
        case 5120: {
          let Ms = ss.getInt8(qs);
          return Ps && (Ms = Math.max(Ms / 127, -1)), Ms
        }
        case 5121: {
          let Ms = ss.getUint8(qs);
          return Ps && (Ms /= 255), Ms
        }
        case 5122: {
          let Ms = ss.getInt16(qs, !0);
          return Ps && (Ms = Math.max(Ms / 32767, -1)), Ms
        }
        case 5123: {
          let Ms = ss.getUint16(qs, !0);
          return Ps && (Ms /= 65535), Ms
        }
        case 5131:
          return (0, as.d)(ss.getUint16(qs, !0));
        case 5124:
          return ss.getInt32(qs, !0);
        case 5125:
          return ss.getUint32(qs, !0);
        case 5126:
          return ss.getFloat32(qs, !0);
        default:
          throw new Error(`Invalid component type ${Ms}`)
      }
    }

    function bs(ss, Ms, qs, Ps, Ys) {
      switch (Ms) {
        case 5120:
          Ps && (Ys = Math.round(127 * Ys)), ss.setInt8(qs, Ys);
          break;
        case 5121:
          Ps && (Ys = Math.round(255 * Ys)), ss.setUint8(qs, Ys);
          break;
        case 5122:
          Ps && (Ys = Math.round(32767 * Ys)), ss.setInt16(qs, Ys, !0);
          break;
        case 5123:
          Ps && (Ys = Math.round(65535 * Ys)), ss.setUint16(qs, Ys, !0);
          break;
        case 5131:
          ss.setUint16(qs, (0, as.f)(Ys), !0);
          break;
        case 5124:
          ss.setInt32(qs, Ys, !0);
          break;
        case 5125:
          ss.setUint32(qs, Ys, !0);
          break;
        case 5126:
          ss.setFloat32(qs, Ys, !0);
          break;
        default:
          throw new Error(`Invalid component type ${Ms}`)
      }
    }

    function gs(ss) {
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

    function vs(ss, Ms, qs, Ps, as, vs, Fs, zs) {
      const Xs = new Array(Ps),
        ds = new Array(Ps);
      if (ss instanceof Array) {
        let as = Ms / 4;
        const Ys = qs / 4;
        for (let Ms = 0; Ms < vs; Ms += Ps) {
          for (let Ms = 0; Ms < Ps; Ms++) Xs[Ms] = ds[Ms] = ss[as + Ms];
          zs(ds, Ms);
          for (let Ms = 0; Ms < Ps; Ms++) Xs[Ms] !== ds[Ms] && (ss[as + Ms] = ds[Ms]);
          as += Ys
        }
      } else {
        const os = ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
          Bs = gs(as);
        for (let ss = 0; ss < vs; ss += Ps) {
          for (let ss = 0, qs = Ms; ss < Ps; ss++, qs += Bs) Xs[ss] = ds[ss] = Ys(os, as, qs, Fs);
          zs(ds, ss);
          for (let ss = 0, qs = Ms; ss < Ps; ss++, qs += Bs) Xs[ss] !== ds[ss] && bs(os, as, qs, Fs, ds[ss]);
          Ms += qs
        }
      }
    }

    function Fs(ss, Ms, qs, as, Ys, bs, Fs, zs) {
      const Xs = Ms * gs(qs),
        ds = Fs * Ms;
      if (5126 !== qs || Ys !== Xs) {
        const Ps = new Float32Array(ds);
        return vs(ss, as, Ys, Ms, qs, ds, bs, ((ss, qs) => {
          for (let as = 0; as < Ms; as++) Ps[qs + as] = ss[as]
        })), Ps
      }
      if (!(ss instanceof Array || ss instanceof Float32Array) || 0 !== as || ss.length !== ds) {
        if (ss instanceof Array) {
          const Ms = as / 4;
          return ss.slice(Ms, Ms + ds)
        }
        if (ArrayBuffer.isView(ss)) {
          const Ms = ss.byteOffset + as;
          return 0 !== (3 & Ms) && (Ps.e.Warn("Float array must be aligned to 4-bytes border"), zs = !0), zs ? new Float32Array(ss.buffer.slice(Ms, Ms + ds * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ss.buffer, Ms, ds)
        }
        return new Float32Array(ss, as, ds)
      }
      return zs ? ss.slice() : ss
    }

    function zs(ss, Ms, qs, as, Ys, bs, Fs) {
      const zs = gs(qs),
        Xs = function(ss) {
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
        }(qs),
        ds = bs * Ms;
      if (Array.isArray(ss)) {
        if (0 !== (3 & as) || 0 !== (3 & Ys)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const Ps = as / 4,
          gs = Ys / 4;
        if (Ps + (bs - 1) * gs + Ms > ss.length) throw new Error("Last accessed index is out of bounds.");
        if (gs < Ms) throw new Error("Data stride cannot be smaller than the component size.");
        if (gs !== Ms) {
          const Ps = new Xs(ds);
          return vs(ss, as, Ys, Ms, qs, ds, !1, ((ss, qs) => {
            for (let as = 0; as < Ms; as++) Ps[qs + as] = ss[as]
          })), Ps
        }
        return new Xs(ss.slice(Ps, Ps + ds))
      }
      let os, Bs = as;
      ArrayBuffer.isView(ss) ? (os = ss.buffer, Bs += ss.byteOffset) : os = ss;
      if (Bs + (bs - 1) * Ys + Ms * zs > os.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const Os = Ms * zs;
      if (Ys < Os) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Ys !== Os) {
        const ss = new Xs(ds),
          qs = new Uint8Array(os, Bs),
          Ps = new Uint8Array(ss.buffer),
          as = Ms * zs;
        for (let Ms = 0, gs = 0, vs = 0; Ms < bs; Ms++, gs += Ys, vs += as) Ps.set(qs.subarray(gs, gs + as), vs);
        return ss
      }
      return 1 !== zs && 0 !== (Bs & zs - 1) && (Ps.e.Warn("Array must be aligned to border of element size. Data will be copied."), Fs = !0), Fs ? new Xs(os.slice(Bs, Bs + ds * zs)) : new Xs(os, Bs, ds)
    }

    function Xs(ss, Ms, qs, as, Ys, bs, Fs, zs) {
      const Xs = Ms * gs(qs),
        ds = Fs * Ms;
      if (zs.length !== ds) throw new Error("Output length is not valid");
      if (5126 === qs && Ys === Xs)
        if (ss instanceof Array) {
          const Ms = as / 4;
          zs.set(ss, Ms)
        } else if (ArrayBuffer.isView(ss)) {
        const Ms = ss.byteOffset + as;
        if (0 !== (3 & Ms)) return Ps.e.Warn("Float array must be aligned to 4-bytes border"), void zs.set(new Float32Array(ss.buffer.slice(Ms, Ms + ds * Float32Array.BYTES_PER_ELEMENT)));
        const qs = new Float32Array(ss.buffer, Ms, ds);
        zs.set(qs)
      } else {
        const Ms = new Float32Array(ss, as, ds);
        zs.set(Ms)
      } else vs(ss, as, Ys, Ms, qs, ds, bs, ((ss, qs) => {
        for (let Ps = 0; Ps < Ms; Ps++) zs[qs + Ps] = ss[Ps]
      }))
    }

    function ds(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(ss)) {
        for (let as = 0; as < Ms; as++)
          if (ss[qs + as] - Ps > 65535) return !0;
        return !1
      }
      return 4 === ss.BYTES_PER_ELEMENT
    }

    function os(ss) {
      const Ms = ss.buffer;
      if (Ms instanceof ArrayBuffer) return ss;
      const qs = new ArrayBuffer(ss.byteLength);
      return new Uint8Array(qs).set(new Uint8Array(Ms, ss.byteOffset, ss.byteLength)), qs
    }
  },
  43413: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Es,
      f: () => Qs,
      k: () => Ws,
      i: () => Is,
      m: () => ks
    });
    class Ps {
      constructor() {
        this.children = []
      }
      isValid(ss) {
        return !0
      }
      process(ss, Ms, qs) {
        let Ps = "";
        if (this.line) {
          let qs = this.line;
          const as = Ms.processor;
          if (as) {
            as.lineProcessor && (qs = as.lineProcessor(qs, Ms.isFragment, Ms.processingContext));
            const Ps = Ms.processor?.attributeKeywordName ?? "attribute",
              Ys = Ms.isFragment && Ms.processor?.varyingFragmentKeywordName ? Ms.processor?.varyingFragmentKeywordName : !Ms.isFragment && Ms.processor?.varyingVertexKeywordName ? Ms.processor?.varyingVertexKeywordName : "varying";
            if (!Ms.isFragment && as.attributeProcessor && this.line.startsWith(Ps)) qs = as.attributeProcessor(this.line, ss, Ms.processingContext);
            else if (as.varyingProcessor && (as.varyingCheck?.(this.line, Ms.isFragment) || !as.varyingCheck && this.line.startsWith(Ys))) qs = as.varyingProcessor(this.line, Ms.isFragment, ss, Ms.processingContext);
            else if (as.uniformProcessor && as.uniformRegexp && as.uniformRegexp.test(this.line)) Ms.lookForClosingBracketForUniformBuffer || (qs = as.uniformProcessor(this.line, Ms.isFragment, ss, Ms.processingContext));
            else if (as.uniformBufferProcessor && as.uniformBufferRegexp && as.uniformBufferRegexp.test(this.line)) Ms.lookForClosingBracketForUniformBuffer || (qs = as.uniformBufferProcessor(this.line, Ms.isFragment, Ms.processingContext), Ms.lookForClosingBracketForUniformBuffer = !0);
            else if (as.textureProcessor && as.textureRegexp && as.textureRegexp.test(this.line)) qs = as.textureProcessor(this.line, Ms.isFragment, ss, Ms.processingContext);
            else if ((as.uniformProcessor || as.uniformBufferProcessor) && this.line.startsWith("uniform") && !Ms.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? as.uniformProcessor && (qs = as.uniformProcessor(this.line, Ms.isFragment, ss, Ms.processingContext)) : as.uniformBufferProcessor && (qs = as.uniformBufferProcessor(this.line, Ms.isFragment, Ms.processingContext), Ms.lookForClosingBracketForUniformBuffer = !0)
            }
            Ms.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Ms.lookForClosingBracketForUniformBuffer = !1, as.endOfUniformBufferProcessor && (qs = as.endOfUniformBufferProcessor(this.line, Ms.isFragment, Ms.processingContext)))
          }
          Ps += qs + "\n"
        }
        for (const as of this.children) Ps += as.process(ss, Ms, qs);
        return this.additionalDefineKey && (ss[this.additionalDefineKey] = this.additionalDefineValue || "true", qs[this.additionalDefineKey] = ss[this.additionalDefineKey]), Ps
      }
    }
    class as {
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
        for (const Ms of ss) {
          if (!Ms || "\r" === Ms) continue;
          if ("#" === Ms[0]) {
            this._lines.push(Ms);
            continue
          }
          const ss = Ms.trim();
          if (!ss) continue;
          if (ss.startsWith("//")) {
            this._lines.push(Ms);
            continue
          }
          const qs = ss.indexOf(";");
          if (-1 === qs) this._lines.push(ss);
          else if (qs === ss.length - 1) ss.length > 1 && this._lines.push(ss);
          else {
            const ss = Ms.split(";");
            for (let Ms = 0; Ms < ss.length; Ms++) {
              let qs = ss[Ms];
              qs && (qs = qs.trim(), qs && this._lines.push(qs + (Ms !== ss.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Ys extends Ps {
      process(ss, Ms, qs) {
        for (let Ps = 0; Ps < this.children.length; Ps++) {
          const as = this.children[Ps];
          if (as.isValid(ss)) return as.process(ss, Ms, qs)
        }
        return ""
      }
    }
    class bs extends Ps {
      isValid(ss) {
        return this.testExpression.isTrue(ss)
      }
    }
    class gs {
      isTrue(ss) {
        return !0
      }
      static postfixToInfix(ss) {
        const Ms = [];
        for (const qs of ss)
          if (void 0 === gs._OperatorPriority[qs]) Ms.push(qs);
          else {
            const ss = Ms[Ms.length - 1],
              Ps = Ms[Ms.length - 2];
            Ms.length -= 2, Ms.push(`(${Ps}${qs}${ss})`)
          } return Ms[Ms.length - 1]
      }
      static infixToPostfix(ss) {
        const Ms = gs._InfixToPostfixCache.get(ss);
        if (Ms) return Ms.accessTime = Date.now(), Ms.result;
        if (!ss.includes("&&") && !ss.includes("||") && !ss.includes(")") && !ss.includes("(")) return [ss];
        const qs = [];
        let Ps = -1;
        const as = () => {
            zs = zs.trim(), "" !== zs && (qs.push(zs), zs = "")
          },
          Ys = ss => {
            Ps < gs._Stack.length - 1 && (gs._Stack[++Ps] = ss)
          },
          bs = () => gs._Stack[Ps],
          vs = () => -1 === Ps ? "!!INVALID EXPRESSION!!" : gs._Stack[Ps--];
        let Fs = 0,
          zs = "";
        for (; Fs < ss.length;) {
          const Ms = ss.charAt(Fs),
            Xs = Fs < ss.length - 1 ? ss.substring(Fs, 2 + Fs) : "";
          if ("(" === Ms) zs = "", Ys(Ms);
          else if (")" === Ms) {
            for (as(); - 1 !== Ps && "(" !== bs();) qs.push(vs());
            vs()
          } else if (gs._OperatorPriority[Xs] > 1) {
            for (as(); - 1 !== Ps && gs._OperatorPriority[bs()] >= gs._OperatorPriority[Xs];) qs.push(vs());
            Ys(Xs), Fs++
          } else zs += Ms;
          Fs++
        }
        for (as(); - 1 !== Ps;) "(" === bs() ? vs() : qs.push(vs());
        return gs._InfixToPostfixCache.size >= gs.InfixToPostfixCacheLimitSize && gs.ClearCache(), gs._InfixToPostfixCache.set(ss, {
          result: qs,
          accessTime: Date.now()
        }), qs
      }
      static ClearCache() {
        const ss = Array.from(gs._InfixToPostfixCache.entries()).sort(((ss, Ms) => ss[1].accessTime - Ms[1].accessTime));
        for (let Ms = 0; Ms < gs.InfixToPostfixCacheCleanupSize; Ms++) gs._InfixToPostfixCache.delete(ss[Ms][0])
      }
    }
    gs.InfixToPostfixCacheLimitSize = 5e4, gs.InfixToPostfixCacheCleanupSize = 25e3, gs._InfixToPostfixCache = new Map, gs._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, gs._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class vs extends gs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = ss, this.not = Ms
      }
      isTrue(ss) {
        let Ms = void 0 !== ss[this.define];
        return this.not && (Ms = !Ms), Ms
      }
    }
    class Fs extends gs {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) || this.rightOperand.isTrue(ss)
      }
    }
    class zs extends gs {
      isTrue(ss) {
        return this.leftOperand.isTrue(ss) && this.rightOperand.isTrue(ss)
      }
    }
    class Xs extends gs {
      constructor(ss, Ms, qs) {
        super(), this.define = ss, this.operand = Ms, this.testValue = qs
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(ss) {
        let Ms = !1;
        const qs = parseInt(void 0 != ss[this.define] ? ss[this.define] : this.define),
          Ps = parseInt(void 0 != ss[this.testValue] ? ss[this.testValue] : this.testValue);
        if (isNaN(qs) || isNaN(Ps)) return !1;
        switch (this.operand) {
          case ">":
            Ms = qs > Ps;
            break;
          case "<":
            Ms = qs < Ps;
            break;
          case "<=":
            Ms = qs <= Ps;
            break;
          case ">=":
            Ms = qs >= Ps;
            break;
          case "==":
            Ms = qs === Ps;
            break;
          case "!=":
            Ms = qs !== Ps
        }
        return Ms
      }
    }
    var ds = qs(43408),
      os = qs(43404);
    const Bs = /defined\s*?\((.+?)\)/g,
      Os = /defined\s*?\[(.+?)\]/g,
      is = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      Ds = /__decl__/,
      ts = /light\{X\}.(\w*)/g,
      Gs = /\{X\}/g,
      Zs = [],
      Us = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function Qs(ss) {
      ss.processor && ss.processor.initializeShaders && ss.processor.initializeShaders(ss.processingContext)
    }

    function Ws(ss, Ms, qs, Ps) {
      Ms.processor?.preProcessShaderCode && (ss = Ms.processor.preProcessShaderCode(ss, Ms.isFragment)), Is(ss, Ms, (ss => {
        Ms.processCodeAfterIncludes && (ss = Ms.processCodeAfterIncludes(Ms.isFragment ? "fragment" : "vertex", ss, Ms.defines));
        const as = function(ss, Ms, qs) {
          let Ps = function(ss, Ms) {
            if (Ms.processor?.noPrecision) return ss;
            const qs = Ms.shouldUseHighPrecisionShader; - 1 === ss.indexOf("precision highp float") ? ss = qs ? "precision highp float;\n" + ss : "precision mediump float;\n" + ss : qs || (ss = ss.replace("precision highp float", "precision mediump float"));
            return ss
          }(ss, Ms);
          if (!Ms.processor) return Ps;
          if (0 === Ms.processor.shaderLanguage && -1 !== Ps.indexOf("#version 3") && (Ps = Ps.replace("#version 300 es", ""), !Ms.processor.parseGLES3)) return Ps;
          const as = Ms.defines,
            Ys = ns(Ms, qs);
          Ms.processor.preProcessor && (Ps = Ms.processor.preProcessor(Ps, as, Ys, Ms.isFragment, Ms.processingContext));
          const bs = {};
          Ps = Ks(Ps, Ys, Ms, bs), Ms.processor.postProcessor && (Ps = Ms.processor.postProcessor(Ps, as, Ms.isFragment, Ms.processingContext, qs ? {
            drawBuffersExtensionDisabled: !qs.getCaps().drawBuffersExtension
          } : {}, Ys, bs));
          qs?._features.needShaderCodeInlining && (Ps = qs.inlineShaderCode(Ps));
          return Ps
        }(ss, Ms, Ps);
        qs(as, ss)
      }))
    }

    function Es(ss, Ms, qs) {
      return qs.processor && qs.processor.finalizeShaders ? qs.processor.finalizeShaders(ss, Ms, qs.processingContext) : {
        vertexCode: ss,
        fragmentCode: Ms
      }
    }

    function cs(ss) {
      const Ms = /defined\((.+)\)/.exec(ss);
      if (Ms && Ms.length) return new vs(Ms[1].trim(), "!" === ss[0]);
      const qs = ["==", "!=", ">=", "<=", "<", ">"];
      let Ps = "",
        as = 0;
      for (Ps of qs)
        if (as = ss.indexOf(Ps), as > -1) break;
      if (-1 === as) return new vs(ss);
      const Ys = ss.substring(0, as).trim(),
        bs = ss.substring(as + Ps.length).trim();
      return new Xs(Ys, Ps, bs)
    }

    function Ss(ss, Ms) {
      const qs = new bs,
        Ps = ss.substring(0, Ms);
      let as = ss.substring(Ms);
      return as = as.substring(0, (as.indexOf("//") + 1 || as.length + 1) - 1).trim(), qs.testExpression = "#ifdef" === Ps ? new vs(as) : "#ifndef" === Ps ? new vs(as, !0) : function(ss) {
        ss = ss.replace(Bs, "defined[$1]");
        const Ms = gs.infixToPostfix(ss),
          qs = [];
        for (const as of Ms)
          if ("||" !== as && "&&" !== as) qs.push(as);
          else if (qs.length >= 2) {
          let ss = qs[qs.length - 1],
            Ms = qs[qs.length - 2];
          qs.length -= 2;
          const Ps = "&&" == as ? new zs : new Fs;
          "string" === typeof ss && (ss = ss.replace(Os, "defined($1)")), "string" === typeof Ms && (Ms = Ms.replace(Os, "defined($1)")), Ps.leftOperand = "string" === typeof Ms ? cs(Ms) : Ms, Ps.rightOperand = "string" === typeof ss ? cs(ss) : ss, qs.push(Ps)
        }
        let Ps = qs[qs.length - 1];
        return "string" === typeof Ps && (Ps = Ps.replace(Os, "defined($1)")), "string" === typeof Ps ? cs(Ps) : Ps
      }(as), qs
    }

    function ps(ss, Ms, qs, as) {
      let Ys;
      for (; Hs(ss, qs, as);) {
        Ys = ss.currentLine;
        const bs = Ys.substring(0, 5).toLowerCase();
        if ("#else" === bs) {
          const qs = new Ps;
          return Ms.children.push(qs), void Hs(ss, qs, as)
        }
        if ("#elif" === bs) {
          const ss = Ss(Ys, 5);
          Ms.children.push(ss), qs = ss
        }
      }
    }

    function Hs(ss, Ms, qs) {
      for (; ss.canRead;) {
        ss.lineIndex++;
        const as = ss.currentLine;
        if (as.indexOf("#") >= 0) {
          const Ps = Us.exec(as);
          if (Ps && Ps.length) {
            switch (Ps[0]) {
              case "#ifdef": {
                const Ps = new Ys;
                Ms.children.push(Ps);
                const bs = Ss(as, 6);
                Ps.children.push(bs), ps(ss, Ps, bs, qs);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const Ps = new Ys;
                Ms.children.push(Ps);
                const bs = Ss(as, 7);
                Ps.children.push(bs), ps(ss, Ps, bs, qs);
                break
              }
              case "#if": {
                const Ps = new Ys,
                  bs = Ss(as, 3);
                Ms.children.push(Ps), Ps.children.push(bs), ps(ss, Ps, bs, qs);
                break
              }
            }
            continue
          }
        }
        const bs = new Ps;
        if (bs.line = as, Ms.children.push(bs), "#" === as[0] && "d" === as[1]) {
          const ss = as.replace(";", "").split(" ");
          bs.additionalDefineKey = ss[1], 3 === ss.length && (bs.additionalDefineValue = ss[2])
        }
      }
      return !1
    }

    function Ks(ss, Ms, qs, Ys) {
      const bs = new Ps,
        gs = new as;
      return gs.lineIndex = -1, gs.lines = ss.split("\n"), Hs(gs, bs, Ys), bs.process(Ms, qs, Ys)
    }

    function ns(ss, Ms) {
      const qs = ss.defines,
        Ps = {};
      for (const as of qs) {
        const ss = as.replace("#define", "").replace(";", "").trim().split(" ");
        Ps[ss[0]] = ss.length > 1 ? ss[1] : ""
      }
      return 0 === ss.processor?.shaderLanguage && (Ps.GL_ES = "true"), Ps.__VERSION__ = ss.version, Ps[ss.platformName] = "true", (0, os.f)(Ps, Ms?.isNDCHalfZRange, Ms?.wbs, Ms?.useExactSrgbConversions), Ps
    }

    function Is(ss, Ms, qs) {
      let Ps;
      for (Zs.length = 0; null !== (Ps = is.exec(ss));) Zs.push(Ps);
      let as = [ss],
        Ys = !1;
      for (const gs of Zs) {
        let ss = gs[1];
        if (-1 !== ss.indexOf("__decl__") && (ss = ss.replace(Ds, ""), Ms.supportsUniformBuffers && (ss = ss.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ss += "Declaration"), !Ms.includesShadersStore[ss]) {
          const Ps = Ms.shadersRepository + "ShadersInclude/" + ss + ".fx";
          return void ks.loadFile(Ps, (Ps => {
            Ms.includesShadersStore[ss] = Ps, Is(as.join(""), Ms, qs)
          }))
        } {
          let qs = Ms.includesShadersStore[ss];
          if (gs[2]) {
            const ss = gs[3].split(",");
            for (let Ms = 0; Ms < ss.length; Ms += 2) {
              const Ps = new RegExp(ss[Ms], "g"),
                as = ss[Ms + 1];
              qs = qs.replace(Ps, as)
            }
          }
          if (gs[4]) {
            const ss = gs[5];
            if (-1 !== ss.indexOf("..")) {
              const Ps = ss.split(".."),
                as = parseInt(Ps[0]);
              let Ys = parseInt(Ps[1]),
                bs = qs.slice(0);
              qs = "", isNaN(Ys) && (Ys = Ms.indexParameters[Ps[1]]);
              for (let ss = as; ss < Ys; ss++) Ms.supportsUniformBuffers || (bs = bs.replace(ts, ((ss, Ms) => Ms + "{X}"))), qs += bs.replace(Gs, ss.toString()) + "\n"
            } else Ms.supportsUniformBuffers || (qs = qs.replace(ts, ((ss, Ms) => Ms + "{X}"))), qs = qs.replace(Gs, ss)
          }
          const Ps = [];
          for (const ss of as) {
            const Ms = ss.split(gs[0]);
            for (let ss = 0; ss < Ms.length - 1; ss++) Ps.push(Ms[ss]), Ps.push(qs);
            Ps.push(Ms[Ms.length - 1])
          }
          as = Ps, Ys = Ys || qs.indexOf("#include<") >= 0 || qs.indexOf("#include <") >= 0
        }
      }
      Zs.length = 0;
      const bs = as.join("");
      Ys ? Is(bs.toString(), Ms, qs) : qs(bs)
    }
    const ks = {
      loadFile: (ss, Ms, qs, Ps, as, Ys) => {
        throw (0, ds.m)("FileTools")
      }
    }
  },
  43404: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys,
      f: () => gs,
      i: () => bs,
      l: () => vs
    });
    var Ps = qs(43408);
    const as = {};

    function Ys(ss, Ms) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Ms ? Ms + "\n" : "") + ss
    }

    function bs(ss, Ms, qs, Ys, bs, gs, vs) {
      const Fs = vs || as.loadFile;
      if (!Fs) throw (0, Ps.m)("FileTools");
      return Fs(ss, Ms, qs, Ys, bs, gs)
    }

    function gs(ss, Ms, qs, Ps) {
      if (ss) return Ms ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, qs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(Ps ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
      {
        let ss = "";
        return Ms && (ss += "#define IS_NDC_HALF_ZRANGE"), qs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), Ps && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
      }
    }

    function vs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ps = arguments.length > 3 ? arguments[3] : void 0;
      switch (ss) {
        case 3: {
          const ss = new Int8Array(Ms);
          return Ps && ss.set(new Int8Array(Ps)), ss
        }
        case 0: {
          const ss = new Uint8Array(Ms);
          return Ps && ss.set(new Uint8Array(Ps)), ss
        }
        case 4: {
          const ss = "number" !== typeof Ms ? new Int16Array(Ms) : new Int16Array(qs ? Ms / 2 : Ms);
          return Ps && ss.set(new Int16Array(Ps)), ss
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const ss = "number" !== typeof Ms ? new Uint16Array(Ms) : new Uint16Array(qs ? Ms / 2 : Ms);
          return Ps && ss.set(new Uint16Array(Ps)), ss
        }
        case 6: {
          const ss = "number" !== typeof Ms ? new Int32Array(Ms) : new Int32Array(qs ? Ms / 4 : Ms);
          return Ps && ss.set(new Int32Array(Ps)), ss
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const ss = "number" !== typeof Ms ? new Uint32Array(Ms) : new Uint32Array(qs ? Ms / 4 : Ms);
          return Ps && ss.set(new Uint32Array(Ps)), ss
        }
        case 1: {
          const ss = "number" !== typeof Ms ? new Float32Array(Ms) : new Float32Array(qs ? Ms / 4 : Ms);
          return Ps && ss.set(new Float32Array(Ps)), ss
        }
      }
      const as = new Uint8Array(Ms);
      return Ps && as.set(new Uint8Array(Ps)), as
    }
  },
  43408: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs,
      g: () => zs,
      k: () => vs,
      m: () => as
    });
    const Ps = {};

    function as(ss) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Ps[ss]) return Ps[ss] = !0, `${ss} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Ys = {};
    let bs = !1,
      gs = 0;

    function vs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ps = function() {
        if ((qs || bs) && 0 === gs) {
          const qs = `${ss}.${Ms}`;
          Ys[qs] || (Ys[qs] = !0, console.warn(`[Babylon.js] ${qs}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return Ps.__isSideEffectStub = !0, Ps
    }

    function Fs(ss) {
      return !!ss && !ss.__isSideEffectStub
    }

    function zs(ss, Ms) {
      return {
        get() {},
        set(ss) {
          Object.defineProperty(this, Ms, {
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
  43395: (ss, Ms, qs) => {
    function Ps() {
      return "undefined" !== typeof window
    }

    function as() {
      return "undefined" !== typeof navigator
    }

    function Ys() {
      return "undefined" !== typeof document
    }

    function bs(ss) {
      let Ms = "",
        qs = ss.firstChild;
      for (; qs;) 3 === qs.nodeType && (Ms += qs.textContent), qs = qs.nextSibling;
      return Ms
    }
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys,
      h: () => as,
      j: () => Ps
    })
  },
  43593: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      f: () => as,
      h: () => Ys
    });
    class Ps extends Error {}
    Ps._setPrototypeOf = Object.setPrototypeOf || ((ss, Ms) => (ss.__proto__ = Ms, ss));
    const as = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Ys extends Ps {
      constructor(ss, Ms, qs) {
        super(ss), this.errorCode = Ms, this.innerError = qs, this.name = "RuntimeError", Ps._setPrototypeOf(this, Ys.prototype)
      }
    }
  },
  43580: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ns,
      h: () => Gs,
      i: () => Ss,
      k: () => Hs,
      n: () => Es,
      p: () => Qs,
      s: () => Ws,
      v: () => Ts,
      x: () => cs,
      z: () => Zs
    });
    var Ps = qs(43586),
      as = qs(43395),
      Ys = qs(40093);
    class bs {}
    bs.FilesToLoad = {};
    var gs = qs(43593),
      vs = qs(43598),
      Fs = qs(40091),
      zs = qs(43404),
      Xs = qs(43413),
      ds = qs(41789),
      os = qs(43419),
      Bs = qs(43604);
    const Os = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class is extends gs.h {
      constructor(ss, Ms) {
        super(ss, gs.f.LoadFileError), this.name = "LoadFileError", gs.c._setPrototypeOf(this, is.prototype), Ms instanceof Ps.e ? this.request = Ms : this.file = Ms
      }
    }
    class Ds extends gs.h {
      constructor(ss, Ms) {
        super(ss, gs.f.RequestFileError), this.request = Ms, this.name = "RequestFileError", gs.c._setPrototypeOf(this, Ds.prototype)
      }
    }
    class ts extends gs.h {
      constructor(ss, Ms) {
        super(ss, gs.f.ReadFileError), this.file = Ms, this.name = "ReadFileError", gs.c._setPrototypeOf(this, ts.prototype)
      }
    }
    const Gs = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (qs, Ps, as) => 0 !== Ps.status || as >= ss || -1 !== qs.indexOf("file:") ? -1 : Math.pow(2, as) * Ms
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: ss => ss,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: ss => ss,
        CleanUrl: ss => ss = ss.replace(/#/gm, "%23")
      },
      Zs = (ss, Ms) => {
        if ((!ss || 0 !== ss.indexOf("data:")) && Gs.CorsBehavior)
          if ("string" === typeof Gs.CorsBehavior || Gs.CorsBehavior instanceof String) Ms.crossOrigin = Gs.CorsBehavior;
          else {
            const qs = Gs.CorsBehavior(ss);
            qs && (Ms.crossOrigin = qs)
          }
      },
      Us = {
        getRequiredSize: null
      },
      Qs = function(ss, Ms, qs, as) {
        let Ys, gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          zs = arguments.length > 5 ? arguments[5] : void 0,
          Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Fs.d.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Xs?._features.forceBitmapOverHTMLImageElement) return qs("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Xs?._features.forceBitmapOverHTMLImageElement && "string" !== typeof ss && "undefined" !== typeof Blob) {
          let Ps;
          if (ss instanceof Blob) Ps = ss;
          else {
            const Ms = ss instanceof ArrayBuffer ? ss : (0, Bs.i)(ss);
            Ps = new Blob([Ms], {
              type: gs
            })
          }
          return Xs.createImageBitmap(Ps, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...zs
          }).then(Ms).catch((Ms => {
            qs && qs("Error while trying to load image: " + ss, Ms)
          })), null
        }
        let ds = !1;
        if (ss instanceof ArrayBuffer || ArrayBuffer.isView(ss))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let Ms;
            Ms = ss instanceof ArrayBuffer ? ss : (0, Bs.i)(ss), Ys = URL.createObjectURL(new Blob([Ms], {
              type: gs
            })), ds = !0
          } else Ys = `data:${gs};base64,` + (0, vs.i)(ss);
        else ss instanceof Blob ? (Ys = URL.createObjectURL(ss), ds = !0) : (Ys = Gs.CleanUrl(ss), Ys = Gs.PreprocessUrl(Ys));
        const os = Ms => {
          if (qs) {
            const Ps = Ys || ss.toString();
            qs(`Error while trying to load image: ${0===Ps.indexOf("http")||Ps.length<=128?Ps:Ps.slice(0,128)+"..."}`, Ms)
          }
        };
        if (Xs?._features.forceBitmapOverHTMLImageElement) return Es(Ys, (Ps => {
          Xs.createImageBitmap(new Blob([Ps], {
            type: gs
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...zs
          }).then((ss => {
            Ms(ss), ds && URL.revokeObjectURL(Ys)
          })).catch((Ms => {
            qs && qs("Error while trying to load image: " + ss, Ms)
          }))
        }), void 0, as || void 0, !0, ((ss, Ms) => {
          os(Ms)
        })), null;
        const Os = new Image;
        if (Us.getRequiredSize) {
          const Ms = Us.getRequiredSize(ss);
          Ms.width && (Os.width = Ms.width), Ms.height && (Os.height = Ms.height)
        }
        Zs(Ys, Os);
        const is = [],
          Ds = () => {
            for (const ss of is) ss.target.removeEventListener(ss.name, ss.handler);
            is.length = 0
          };
        is.push({
          target: Os,
          name: "load",
          handler: () => {
            Ds(), Ms(Os), ds && Os.src && URL.revokeObjectURL(Os.src)
          }
        }), is.push({
          target: Os,
          name: "error",
          handler: ss => {
            Ds(), os(ss), ds && Os.src && URL.revokeObjectURL(Os.src)
          }
        }), is.push({
          target: document,
          name: "securitypolicyviolation",
          handler: ss => {
            if (ss.blockedURI !== Os.src || "mz" === ss.disposition) return;
            Ds();
            const Ms = new Error(`CSP violation of policy ${ss.effectiveDirective} ${ss.blockedURI}. Current policy is ${ss.originalPolicy}`);
            Fs.d.UseFallbackTexture = !1, os(Ms), ds && Os.src && URL.revokeObjectURL(Os.src), Os.src = ""
          }
        }), (() => {
          for (const ss of is) ss.target.addEventListener(ss.name, ss.handler)
        })();
        const ts = "blob:" === Ys.substring(0, 5),
          Qs = "data:" === Ys.substring(0, 5),
          Ws = () => {
            ts || Qs || !Ps.e.IsCustomRequestAvailable ? Os.src = Ys : Es(Ys, ((ss, Ms, qs) => {
              const Ps = new Blob([ss], {
                  type: !gs && qs ? qs : gs
                }),
                as = URL.createObjectURL(Ps);
              ds = !0, Os.src = as
            }), void 0, as || void 0, !0, ((ss, Ms) => {
              os(Ms)
            }))
          },
          cs = () => {
            as && as.loadImage(Ys, Os)
          };
        if (!ts && !Qs && as && as.enableTexturesOffline) as.open(cs, Ws);
        else {
          if (-1 !== Ys.indexOf("file:")) {
            const ss = decodeURIComponent(Ys.substring(5).toLowerCase());
            if (bs.FilesToLoad[ss] && "undefined" !== typeof URL) {
              try {
                let Ms;
                try {
                  Ms = URL.createObjectURL(bs.FilesToLoad[ss])
                } catch (Ss) {
                  Ms = URL.createObjectURL(bs.FilesToLoad[ss])
                }
                Os.src = Ms, ds = !0
              } catch (ps) {
                Os.src = ""
              }
              return Os
            }
          }
          Ws()
        }
        return Os
      },
      Ws = (ss, Ms, qs, Ps, as) => {
        const bs = new FileReader,
          gs = {
            onCompleteObservable: new Ys.d,
            abort: () => bs.abort()
          };
        return bs.onloadend = () => gs.onCompleteObservable.notifyObservers(gs), as && (bs.onerror = () => {
          as(new ts(`Unable to read ${ss.name}`, ss))
        }), bs.onload = ss => {
          Ms(ss.target.result)
        }, qs && (bs.onprogress = qs), Ps ? bs.readAsArrayBuffer(ss) : bs.readAsText(ss), gs
      },
      Es = (ss, Ms, qs, Ps, as, vs, Fs) => {
        if (ss.name) return Ws(ss, Ms, qs, as, vs ? ss => {
          vs(void 0, ss)
        } : void 0);
        const zs = ss;
        if (-1 !== zs.indexOf("file:")) {
          let ss = decodeURIComponent(zs.substring(5).toLowerCase());
          0 === ss.indexOf("./") && (ss = ss.substring(2));
          const Ps = bs.FilesToLoad[ss];
          if (Ps) return Ws(Ps, Ms, qs, as, vs ? ss => vs(void 0, new is(ss.message, ss.file)) : void 0)
        }
        const {
          match: Xs,
          type: Bs
        } = Ks(zs);
        if (Xs) {
          const ss = {
            onCompleteObservable: new Ys.d,
            abort: () => () => {}
          };
          try {
            const ss = as ? ns(zs) : Is(zs);
            Ms(ss, void 0, Bs)
          } catch (gs) {
            vs ? vs(void 0, gs) : ds.e.Error(gs.message || "Failed to parse the Data URL")
          }
          return os.c.SetImmediate((() => {
            ss.onCompleteObservable.notifyObservers(ss)
          })), ss
        }
        return cs(zs, ((ss, qs) => {
          Ms(ss, qs?.responseURL, qs?.getResponseHeader("content-type"))
        }), qs, Ps, as, vs ? ss => {
          vs(ss.request, new is(ss.message, ss.request))
        } : void 0, Fs)
      },
      cs = (ss, Ms, qs, bs, gs, vs, zs) => {
        null !== bs && (bs ?? (bs = Fs.d.LastCreatedScene?.offlineProvider)), ss = Gs.CleanUrl(ss), ss = Gs.PreprocessUrl(ss);
        const Xs = Gs.BaseUrl + ss;
        let os = !1;
        const Bs = {
            onCompleteObservable: new Ys.d,
            abort: () => os = !0
          },
          Os = () => {
            let ss, Ys = new Ps.e,
              bs = null;
            const Fs = () => {
              Ys && (qs && Ys.removeEventListener("progress", qs), ss && Ys.removeEventListener("readystatechange", ss), Ys.removeEventListener("loadend", Os))
            };
            let Os = () => {
              Fs(), Bs.onCompleteObservable.notifyObservers(Bs), Bs.onCompleteObservable.clear(), qs = void 0, ss = null, Os = null, vs = void 0, zs = void 0, Ms = void 0
            };
            Bs.abort = () => {
              os = !0, Os && Os(), Ys && Ys.readyState !== (XMLHttpRequest.DONE || 4) && Ys.abort(), null !== bs && (clearTimeout(bs), bs = null), Ys = null
            };
            const is = ss => {
                const Ms = ss.message || "Unknown error";
                vs && Ys ? vs(new Ds(Ms, Ys)) : ds.e.Error(Ms)
              },
              ts = ds => {
                if (Ys) {
                  if (Ys.open("GET", Xs), zs) try {
                    zs(Ys)
                  } catch (Bs) {
                    return void is(Bs)
                  }
                  gs && (Ys.responseType = "arraybuffer"), qs && Ys.addEventListener("progress", qs), Os && Ys.addEventListener("loadend", Os), ss = () => {
                    if (!os && Ys && Ys.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (ss && Ys.removeEventListener("readystatechange", ss), Ys.status >= 200 && Ys.status < 300 || 0 === Ys.status && (!(0, as.j)() || ps())) {
                        const ss = gs ? Ys.response : Ys.responseText;
                        if (null !== ss) {
                          try {
                            Ms && Ms(ss, Ys)
                          } catch (Bs) {
                            is(Bs)
                          }
                          return
                        }
                      }
                      const qs = Gs.DefaultRetryStrategy;
                      if (qs) {
                        const ss = qs(Xs, Ys, ds);
                        if (-1 !== ss) return Fs(), Ys = new Ps.e, void(bs = setTimeout((() => ts(ds + 1)), ss))
                      }
                      const zs = new Ds("Error status: " + Ys.status + " " + Ys.statusText + " - Unable to load " + Xs, Ys);
                      vs && vs(zs)
                    }
                  }, Ys.addEventListener("readystatechange", ss), Ys.send()
                }
              };
            ts(0)
          };
        if (bs && bs.enableSceneOffline && !ss.startsWith("blob:")) {
          const Ps = ss => {
              ss && ss.status > 400 ? vs && vs(ss) : Os()
            },
            as = () => {
              bs && bs.loadFile(Gs.BaseUrl + ss, (ss => {
                !os && Ms && Ms(ss), Bs.onCompleteObservable.notifyObservers(Bs)
              }), qs ? ss => {
                !os && qs && qs(ss)
              } : void 0, Ps, gs)
            };
          bs.open(as, Ps)
        } else Os();
        return Bs
      },
      Ss = ss => {
        const {
          match: Ms,
          type: qs
        } = Ks(ss);
        if (Ms) return qs || void 0;
        const Ps = ss.lastIndexOf(".");
        switch (ss.substring(Ps + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "JC":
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
      ps = () => "undefined" !== typeof location && "file:" === location.protocol,
      Hs = ss => Os.test(ss),
      Ks = ss => {
        const Ms = Os.exec(ss);
        if (null === Ms || 0 === Ms.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: Ms[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function ns(ss) {
      return (0, vs.c)(ss.split(",")[1])
    }
    const Is = ss => (0, vs.e)(ss.split(",")[1]);
    let ks;
    const xs = (ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) => {
      ks = {
        DecodeBase64UrlToBinary: ss,
        DecodeBase64UrlToString: Ms,
        DefaultRetryStrategy: qs.DefaultRetryStrategy,
        BaseUrl: qs.BaseUrl,
        CorsBehavior: qs.CorsBehavior,
        PreprocessUrl: qs.PreprocessUrl,
        IsBase64DataUrl: Ps,
        IsFileURL: as,
        LoadFile: Ys,
        LoadImage: bs,
        ReadFile: gs,
        RequestFile: vs,
        SetCorsBehavior: Fs
      }, Object.defineProperty(ks, "DefaultRetryStrategy", {
        get: function() {
          return qs.DefaultRetryStrategy
        },
        set: function(ss) {
          qs.DefaultRetryStrategy = ss
        }
      }), Object.defineProperty(ks, "BaseUrl", {
        get: function() {
          return qs.BaseUrl
        },
        set: function(ss) {
          qs.BaseUrl = ss
        }
      }), Object.defineProperty(ks, "PreprocessUrl", {
        get: function() {
          return qs.PreprocessUrl
        },
        set: function(ss) {
          qs.PreprocessUrl = ss
        }
      }), Object.defineProperty(ks, "CorsBehavior", {
        get: function() {
          return qs.CorsBehavior
        },
        set: function(ss) {
          qs.CorsBehavior = ss
        }
      })
    };
    let Ls = !1;

    function Ts() {
      Ls || (Ls = !0, xs(ns, Is, Gs, Hs, ps, Es, Qs, Ws, cs, Zs), zs.c.loadFile = Es, zs.c.loadImage = Qs, Xs.m.loadFile = Es)
    }
  },
  43611: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      e: () => Ys,
      f: () => bs
    });
    let Ps = null;

    function as() {
      if (Ps) return Ps;
      const ss = new ArrayBuffer(4),
        Ms = new Float32Array(ss),
        qs = new Uint32Array(ss),
        as = new Uint32Array(512),
        Ys = new Uint32Array(512);
      for (let Ps = 0; Ps < 256; ++Ps) {
        const ss = Ps - 127;
        ss < -24 ? (as[Ps] = 0, as[256 | Ps] = 32768, Ys[Ps] = 24, Ys[256 | Ps] = 24) : ss < -14 ? (as[Ps] = 1024 >> -ss - 14, as[256 | Ps] = 1024 >> -ss - 14 | 32768, Ys[Ps] = -ss - 1, Ys[256 | Ps] = -ss - 1) : ss <= 15 ? (as[Ps] = ss + 15 << 10, as[256 | Ps] = ss + 15 << 10 | 32768, Ys[Ps] = 13, Ys[256 | Ps] = 13) : ss < 128 ? (as[Ps] = 31744, as[256 | Ps] = 64512, Ys[Ps] = 24, Ys[256 | Ps] = 24) : (as[Ps] = 31744, as[256 | Ps] = 64512, Ys[Ps] = 13, Ys[256 | Ps] = 13)
      }
      const bs = new Uint32Array(2048),
        gs = new Uint32Array(64),
        vs = new Uint32Array(64);
      for (let Ps = 1; Ps < 1024; ++Ps) {
        let ss = Ps << 13,
          Ms = 0;
        for (; 0 === (8388608 & ss);) ss <<= 1, Ms -= 8388608;
        ss &= -8388609, Ms += 947912704, bs[Ps] = ss | Ms
      }
      for (let Ps = 1024; Ps < 2048; ++Ps) bs[Ps] = 939524096 + (Ps - 1024 << 13);
      for (let Ps = 1; Ps < 31; ++Ps) gs[Ps] = Ps << 23;
      gs[31] = 1199570944, gs[32] = 2147483648;
      for (let Ps = 33; Ps < 63; ++Ps) gs[Ps] = 2147483648 + (Ps - 32 << 23);
      gs[63] = 3347054592;
      for (let Ps = 1; Ps < 64; ++Ps) 32 !== Ps && (vs[Ps] = 1024);
      return Ps = {
        floatView: Ms,
        uint32View: qs,
        baseTable: as,
        shiftTable: Ys,
        mantissaTable: bs,
        exponentTable: gs,
        offsetTable: vs
      }, Ps
    }
    const Ys = 65504;

    function bs(ss) {
      const Ms = as();
      Ms.floatView[0] = ss;
      const qs = Ms.uint32View[0],
        Ps = qs >> 23 & 511;
      return Ms.baseTable[Ps] + ((8388607 & qs) >> Ms.shiftTable[Ps])
    }

    function gs(ss) {
      const Ms = as();
      return Ms.uint32View[0] = Ms.mantissaTable[Ms.offsetTable[ss >> 10] + (1023 & ss)] + Ms.exponentTable[ss >> 10], Ms.floatView[0]
    }
  },
  43598: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as,
      i: () => Ps
    });
    const Ps = ss => {
        const Ms = ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss);
        return "function" === typeof Ms.toBase64 ? Ms.toBase64() : function(ss) {
          const Ms = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let qs, Ps, as, Ys, bs, gs, vs, Fs = "",
            zs = 0;
          for (; zs < ss.length;) qs = ss[zs++], Ps = zs < ss.length ? ss[zs++] : Number.NaN, as = zs < ss.length ? ss[zs++] : Number.NaN, Ys = qs >> 2, bs = (3 & qs) << 4 | Ps >> 4, gs = (15 & Ps) << 2 | as >> 6, vs = 63 & as, isNaN(Ps) ? gs = vs = 64 : isNaN(as) && (vs = 64), Fs += Ms.charAt(Ys) + Ms.charAt(bs) + Ms.charAt(gs) + Ms.charAt(vs);
          return Fs
        }(Ms)
      },
      as = ss => atob(ss),
      Ys = ss => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(ss).buffer : function(ss) {
        const Ms = as(ss),
          qs = Ms.length,
          Ps = new Uint8Array(new ArrayBuffer(qs));
        for (let as = 0; as < qs; as++) Ps[as] = Ms.charCodeAt(as);
        return Ps.buffer
      }(ss)
  },
  43419: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => bs
    });
    let Ps = [];
    class as {
      static SetImmediate(ss) {
        0 === Ps.length && setTimeout((() => {
          const ss = Ps;
          Ps = [];
          for (const Ms of ss) Ms()
        }), 1), Ps.push(ss)
      }
    }

    function Ys(ss, Ms, qs) {
      try {
        if (ss()) return Ms(), !0
      } catch (Ps) {
        return qs?.(Ps), !0
      }
      return !1
    }
    const bs = function(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        bs = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Ys(ss, Ms, qs)) return null;
      const gs = setInterval((() => {
        Ys(ss, Ms, qs) ? clearInterval(gs) : (as -= Ps, as < 0 && (clearInterval(gs), qs?.(new Error("Operation timed out after maximum retries. " + (bs || "")), !0)))
      }), Ps);
      return () => clearInterval(gs)
    }
  },
  43586: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(Ps.CustomRequestHeaders).length > 0 || Ps.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(ss) {
        return ss = (ss = ss.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(ss) {
        return Ps.SkipRequestModificationForBabylonCDN && (ss.includes("preview.babylonjs.com") || ss.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(ss) {
        const Ms = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (Ps._ShouldSkipRequestModifications(ss)) return {
          url: ss,
          headers: Ms
        };
        for (const as in Ps.CustomRequestHeaders) {
          const ss = Ps.CustomRequestHeaders[as];
          ss && (Ms[as] = ss)
        }
        const qs = {
          setRequestHeader: (ss, qs) => {
            Ms[ss] = qs
          }
        };
        for (const as of Ps.CustomRequestModifiers) {
          if (Ps._ShouldSkipRequestModifications(ss)) break;
          const Ms = as(qs, ss);
          "string" === typeof Ms && (ss = Ms)
        }
        return {
          url: ss,
          headers: Ms
        }
      }
      static async FetchAsync(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qs = Ms.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: as,
            headers: Ys
          } = Ps._CollectCustomizations(Ps._CleanUrl(ss), Ms.headers ?? {});
          return await fetch(as, {
            method: qs,
            headers: Ys,
            body: Ms.body ?? void 0
          })
        }
        return await new Promise(((as, Ys) => {
          const bs = new Ps;
          bs.responseType = "arraybuffer", bs.addEventListener("readystatechange", (() => {
            if (4 === bs.readyState)
              if (bs.status >= 200 && bs.status < 300) {
                const ss = "undefined" !== typeof Headers ? new Headers : void 0,
                  Ms = bs.getResponseHeader("Content-Type");
                Ms && ss && ss.set("Content-Type", Ms), "undefined" !== typeof Response ? as(new Response(bs.response, {
                  status: bs.status,
                  statusText: bs.statusText,
                  headers: ss
                })) : as({
                  ok: !0,
                  status: bs.status,
                  statusText: bs.statusText,
                  headers: {
                    get: ss => bs.getResponseHeader(ss)
                  },
                  arrayBuffer: async () => await Promise.resolve(bs.response)
                })
              } else Ys(new Error(`HTTP ${bs.status} loading '${bs.requestURL}': ${bs.statusText}`))
          })), bs.open(qs, ss, Ms.headers), bs.send(Ms.body ?? null)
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
      addEventListener(ss, Ms, qs) {
        this._xhr.addEventListener(ss, Ms, qs)
      }
      removeEventListener(ss, Ms, qs) {
        this._xhr.removeEventListener(ss, Ms, qs)
      }
      abort() {
        this._xhr.abort()
      }
      send(ss) {
        this._xhr.send(ss)
      }
      open(ss, Ms, qs) {
        const {
          url: as,
          headers: Ys
        } = Ps._CollectCustomizations(Ms, qs);
        this._requestURL = Ps._CleanUrl(as), this._xhr.open(ss, this._requestURL, !0);
        for (const Ps in Ys) this._xhr.setRequestHeader(Ps, Ys[Ps])
      }
      setRequestHeader(ss, Ms) {
        this._xhr.setRequestHeader(ss, Ms)
      }
      getResponseHeader(ss) {
        return this._xhr.getResponseHeader(ss)
      }
    }
    Ps.CustomRequestHeaders = {}, Ps.CustomRequestModifiers = new Array, Ps.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);