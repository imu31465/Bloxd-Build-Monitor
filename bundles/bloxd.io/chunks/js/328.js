export const id = 328;
export const ids = [328];
export const modules = {
  44897: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt,
      g: () => mt,
      i: () => Gt,
      k: () => Ot,
      m: () => et,
      p: () => Ut,
      t: () => kt
    });
    var Lt = ht(42964),
      Rt = ht(44903);

    function At(tt, pt, ht, Lt) {
      switch (pt) {
        case 5120: {
          let pt = tt.getInt8(ht);
          return Lt && (pt = Math.max(pt / 127, -1)), pt
        }
        case 5121: {
          let pt = tt.getUint8(ht);
          return Lt && (pt /= 255), pt
        }
        case 5122: {
          let pt = tt.getInt16(ht, !0);
          return Lt && (pt = Math.max(pt / 32767, -1)), pt
        }
        case 5123: {
          let pt = tt.getUint16(ht, !0);
          return Lt && (pt /= 65535), pt
        }
        case 5131:
          return (0, Rt.c)(tt.getUint16(ht, !0));
        case 5124:
          return tt.getInt32(ht, !0);
        case 5125:
          return tt.getUint32(ht, !0);
        case 5126:
          return tt.getFloat32(ht, !0);
        default:
          throw new Error(`Invalid component type ${pt}`)
      }
    }

    function bt(tt, pt, ht, Lt, At) {
      switch (pt) {
        case 5120:
          Lt && (At = Math.round(127 * At)), tt.setInt8(ht, At);
          break;
        case 5121:
          Lt && (At = Math.round(255 * At)), tt.setUint8(ht, At);
          break;
        case 5122:
          Lt && (At = Math.round(32767 * At)), tt.setInt16(ht, At, !0);
          break;
        case 5123:
          Lt && (At = Math.round(65535 * At)), tt.setUint16(ht, At, !0);
          break;
        case 5131:
          tt.setUint16(ht, (0, Rt.h)(At), !0);
          break;
        case 5124:
          tt.setInt32(ht, At, !0);
          break;
        case 5125:
          tt.setUint32(ht, At, !0);
          break;
        case 5126:
          tt.setFloat32(ht, At, !0);
          break;
        default:
          throw new Error(`Invalid component type ${pt}`)
      }
    }

    function Ut(tt) {
      switch (tt) {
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
          throw new Error(`Invalid type '${tt}'`)
      }
    }

    function Gt(tt, pt, ht, Lt, Rt, Gt, et, kt) {
      const mt = new Array(Lt),
        Tt = new Array(Lt);
      if (tt instanceof Array) {
        let Rt = pt / 4;
        const At = ht / 4;
        for (let pt = 0; pt < Gt; pt += Lt) {
          for (let pt = 0; pt < Lt; pt++) mt[pt] = Tt[pt] = tt[Rt + pt];
          kt(Tt, pt);
          for (let pt = 0; pt < Lt; pt++) mt[pt] !== Tt[pt] && (tt[Rt + pt] = Tt[pt]);
          Rt += At
        }
      } else {
        const Ot = ArrayBuffer.isView(tt) ? new DataView(tt.buffer, tt.byteOffset, tt.byteLength) : new DataView(tt),
          rt = Ut(Rt);
        for (let tt = 0; tt < Gt; tt += Lt) {
          for (let tt = 0, ht = pt; tt < Lt; tt++, ht += rt) mt[tt] = Tt[tt] = At(Ot, Rt, ht, et);
          kt(Tt, tt);
          for (let tt = 0, ht = pt; tt < Lt; tt++, ht += rt) mt[tt] !== Tt[tt] && bt(Ot, Rt, ht, et, Tt[tt]);
          pt += ht
        }
      }
    }

    function et(tt, pt, ht, Rt, At, bt, et, kt) {
      const mt = pt * Ut(ht),
        Tt = et * pt;
      if (5126 !== ht || At !== mt) {
        const Lt = new Float32Array(Tt);
        return Gt(tt, Rt, At, pt, ht, Tt, bt, ((tt, ht) => {
          for (let Rt = 0; Rt < pt; Rt++) Lt[ht + Rt] = tt[Rt]
        })), Lt
      }
      if (!(tt instanceof Array || tt instanceof Float32Array) || 0 !== Rt || tt.length !== Tt) {
        if (tt instanceof Array) {
          const pt = Rt / 4;
          return tt.slice(pt, pt + Tt)
        }
        if (ArrayBuffer.isView(tt)) {
          const pt = tt.byteOffset + Rt;
          return 0 !== (3 & pt) && (Lt.c.Warn("Float array must be aligned to 4-bytes border"), kt = !0), kt ? new Float32Array(tt.buffer.slice(pt, pt + Tt * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(tt.buffer, pt, Tt)
        }
        return new Float32Array(tt, Rt, Tt)
      }
      return kt ? tt.slice() : tt
    }

    function kt(tt, pt, ht, Rt, At, bt, et) {
      const kt = Ut(ht),
        mt = function(tt) {
          switch (tt) {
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
              throw new Error(`Invalid component type '${tt}'`)
          }
        }(ht),
        Tt = bt * pt;
      if (Array.isArray(tt)) {
        if (0 !== (3 & Rt) || 0 !== (3 & At)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const Lt = Rt / 4,
          Ut = At / 4;
        if (Lt + (bt - 1) * Ut + pt > tt.length) throw new Error("Last accessed index is out of bounds.");
        if (Ut < pt) throw new Error("Data stride cannot be smaller than the component size.");
        if (Ut !== pt) {
          const Lt = new mt(Tt);
          return Gt(tt, Rt, At, pt, ht, Tt, !1, ((tt, ht) => {
            for (let Rt = 0; Rt < pt; Rt++) Lt[ht + Rt] = tt[Rt]
          })), Lt
        }
        return new mt(tt.slice(Lt, Lt + Tt))
      }
      let Ot, rt = Rt;
      ArrayBuffer.isView(tt) ? (Ot = tt.buffer, rt += tt.byteOffset) : Ot = tt;
      if (rt + (bt - 1) * At + pt * kt > Ot.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const ft = pt * kt;
      if (At < ft) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (At !== ft) {
        const tt = new mt(Tt),
          ht = new Uint8Array(Ot, rt),
          Lt = new Uint8Array(tt.buffer),
          Rt = pt * kt;
        for (let pt = 0, Ut = 0, Gt = 0; pt < bt; pt++, Ut += At, Gt += Rt) Lt.set(ht.subarray(Ut, Ut + Rt), Gt);
        return tt
      }
      return 1 !== kt && 0 !== (rt & kt - 1) && (Lt.c.Warn("Array must be aligned to border of element size. Data will be copied."), et = !0), et ? new mt(Ot.slice(rt, rt + Tt * kt)) : new mt(Ot, rt, Tt)
    }

    function mt(tt, pt, ht, Rt, At, bt, et, kt) {
      const mt = pt * Ut(ht),
        Tt = et * pt;
      if (kt.length !== Tt) throw new Error("Output length is not valid");
      if (5126 === ht && At === mt)
        if (tt instanceof Array) {
          const pt = Rt / 4;
          kt.set(tt, pt)
        } else if (ArrayBuffer.isView(tt)) {
        const pt = tt.byteOffset + Rt;
        if (0 !== (3 & pt)) return Lt.c.Warn("Float array must be aligned to 4-bytes border"), void kt.set(new Float32Array(tt.buffer.slice(pt, pt + Tt * Float32Array.BYTES_PER_ELEMENT)));
        const ht = new Float32Array(tt.buffer, pt, Tt);
        kt.set(ht)
      } else {
        const pt = new Float32Array(tt, Rt, Tt);
        kt.set(pt)
      } else Gt(tt, Rt, At, pt, ht, Tt, bt, ((tt, ht) => {
        for (let Lt = 0; Lt < pt; Lt++) kt[ht + Lt] = tt[Lt]
      }))
    }

    function Tt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(tt)) {
        for (let Rt = 0; Rt < pt; Rt++)
          if (tt[ht + Rt] - Lt > 65535) return !0;
        return !1
      }
      return 4 === tt.BYTES_PER_ELEMENT
    }

    function Ot(tt) {
      const pt = tt.buffer;
      if (pt instanceof ArrayBuffer) return tt;
      const ht = new ArrayBuffer(tt.byteLength);
      return new Uint8Array(ht).set(new Uint8Array(pt, tt.byteOffset, tt.byteLength)), ht
    }
  },
  44725: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Dt,
      d: () => Yt,
      l: () => Bt,
      h: () => dt,
      p: () => Wt
    });
    class Lt {
      constructor() {
        this.children = []
      }
      isValid(tt) {
        return !0
      }
      process(tt, pt, ht) {
        let Lt = "";
        if (this.line) {
          let ht = this.line;
          const Rt = pt.processor;
          if (Rt) {
            Rt.lineProcessor && (ht = Rt.lineProcessor(ht, pt.isFragment, pt.processingContext));
            const Lt = pt.processor?.attributeKeywordName ?? "attribute",
              At = pt.isFragment && pt.processor?.varyingFragmentKeywordName ? pt.processor?.varyingFragmentKeywordName : !pt.isFragment && pt.processor?.varyingVertexKeywordName ? pt.processor?.varyingVertexKeywordName : "varying";
            if (!pt.isFragment && Rt.attributeProcessor && this.line.startsWith(Lt)) ht = Rt.attributeProcessor(this.line, tt, pt.processingContext);
            else if (Rt.varyingProcessor && (Rt.varyingCheck?.(this.line, pt.isFragment) || !Rt.varyingCheck && this.line.startsWith(At))) ht = Rt.varyingProcessor(this.line, pt.isFragment, tt, pt.processingContext);
            else if (Rt.uniformProcessor && Rt.uniformRegexp && Rt.uniformRegexp.test(this.line)) pt.lookForClosingBracketForUniformBuffer || (ht = Rt.uniformProcessor(this.line, pt.isFragment, tt, pt.processingContext));
            else if (Rt.uniformBufferProcessor && Rt.uniformBufferRegexp && Rt.uniformBufferRegexp.test(this.line)) pt.lookForClosingBracketForUniformBuffer || (ht = Rt.uniformBufferProcessor(this.line, pt.isFragment, pt.processingContext), pt.lookForClosingBracketForUniformBuffer = !0);
            else if (Rt.textureProcessor && Rt.textureRegexp && Rt.textureRegexp.test(this.line)) ht = Rt.textureProcessor(this.line, pt.isFragment, tt, pt.processingContext);
            else if ((Rt.uniformProcessor || Rt.uniformBufferProcessor) && this.line.startsWith("uniform") && !pt.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Rt.uniformProcessor && (ht = Rt.uniformProcessor(this.line, pt.isFragment, tt, pt.processingContext)) : Rt.uniformBufferProcessor && (ht = Rt.uniformBufferProcessor(this.line, pt.isFragment, pt.processingContext), pt.lookForClosingBracketForUniformBuffer = !0)
            }
            pt.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (pt.lookForClosingBracketForUniformBuffer = !1, Rt.endOfUniformBufferProcessor && (ht = Rt.endOfUniformBufferProcessor(this.line, pt.isFragment, pt.processingContext)))
          }
          Lt += ht + "\n"
        }
        for (const Rt of this.children) Lt += Rt.process(tt, pt, ht);
        return this.additionalDefineKey && (tt[this.additionalDefineKey] = this.additionalDefineValue || "true", ht[this.additionalDefineKey] = tt[this.additionalDefineKey]), Lt
      }
    }
    class Rt {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(tt) {
        this._lines.length = 0;
        for (const pt of tt) {
          if (!pt || "\r" === pt) continue;
          if ("#" === pt[0]) {
            this._lines.push(pt);
            continue
          }
          const tt = pt.trim();
          if (!tt) continue;
          if (tt.startsWith("//")) {
            this._lines.push(pt);
            continue
          }
          const ht = tt.indexOf(";");
          if (-1 === ht) this._lines.push(tt);
          else if (ht === tt.length - 1) tt.length > 1 && this._lines.push(tt);
          else {
            const tt = pt.split(";");
            for (let pt = 0; pt < tt.length; pt++) {
              let ht = tt[pt];
              ht && (ht = ht.trim(), ht && this._lines.push(ht + (pt !== tt.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class At extends Lt {
      process(tt, pt, ht) {
        for (let Lt = 0; Lt < this.children.length; Lt++) {
          const Rt = this.children[Lt];
          if (Rt.isValid(tt)) return Rt.process(tt, pt, ht)
        }
        return ""
      }
    }
    class bt extends Lt {
      isValid(tt) {
        return this.testExpression.isTrue(tt)
      }
    }
    class Ut {
      isTrue(tt) {
        return !0
      }
      static postfixToInfix(tt) {
        const pt = [];
        for (const ht of tt)
          if (void 0 === Ut._OperatorPriority[ht]) pt.push(ht);
          else {
            const tt = pt[pt.length - 1],
              Lt = pt[pt.length - 2];
            pt.length -= 2, pt.push(`(${Lt}${ht}${tt})`)
          } return pt[pt.length - 1]
      }
      static infixToPostfix(tt) {
        const pt = Ut._InfixToPostfixCache.get(tt);
        if (pt) return pt.accessTime = Date.now(), pt.result;
        if (!tt.includes("&&") && !tt.includes("||") && !tt.includes(")") && !tt.includes("(")) return [tt];
        const ht = [];
        let Lt = -1;
        const Rt = () => {
            kt = kt.trim(), "" !== kt && (ht.push(kt), kt = "")
          },
          At = tt => {
            Lt < Ut._Stack.length - 1 && (Ut._Stack[++Lt] = tt)
          },
          bt = () => Ut._Stack[Lt],
          Gt = () => -1 === Lt ? "!!INVALID EXPRESSION!!" : Ut._Stack[Lt--];
        let et = 0,
          kt = "";
        for (; et < tt.length;) {
          const pt = tt.charAt(et),
            mt = et < tt.length - 1 ? tt.substring(et, 2 + et) : "";
          if ("(" === pt) kt = "", At(pt);
          else if (")" === pt) {
            for (Rt(); - 1 !== Lt && "(" !== bt();) ht.push(Gt());
            Gt()
          } else if (Ut._OperatorPriority[mt] > 1) {
            for (Rt(); - 1 !== Lt && Ut._OperatorPriority[bt()] >= Ut._OperatorPriority[mt];) ht.push(Gt());
            At(mt), et++
          } else kt += pt;
          et++
        }
        for (Rt(); - 1 !== Lt;) "(" === bt() ? Gt() : ht.push(Gt());
        return Ut._InfixToPostfixCache.size >= Ut.InfixToPostfixCacheLimitSize && Ut.ClearCache(), Ut._InfixToPostfixCache.set(tt, {
          result: ht,
          accessTime: Date.now()
        }), ht
      }
      static ClearCache() {
        const tt = Array.from(Ut._InfixToPostfixCache.entries()).sort(((tt, pt) => tt[1].accessTime - pt[1].accessTime));
        for (let pt = 0; pt < Ut.InfixToPostfixCacheCleanupSize; pt++) Ut._InfixToPostfixCache.delete(tt[pt][0])
      }
    }
    Ut.InfixToPostfixCacheLimitSize = 5e4, Ut.InfixToPostfixCacheCleanupSize = 25e3, Ut._InfixToPostfixCache = new Map, Ut._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, Ut._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class Gt extends Ut {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = tt, this.not = pt
      }
      isTrue(tt) {
        let pt = void 0 !== tt[this.define];
        return this.not && (pt = !pt), pt
      }
    }
    class et extends Ut {
      isTrue(tt) {
        return this.leftOperand.isTrue(tt) || this.rightOperand.isTrue(tt)
      }
    }
    class kt extends Ut {
      isTrue(tt) {
        return this.leftOperand.isTrue(tt) && this.rightOperand.isTrue(tt)
      }
    }
    class mt extends Ut {
      constructor(tt, pt, ht) {
        super(), this.define = tt, this.operand = pt, this.testValue = ht
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(tt) {
        let pt = !1;
        const ht = parseInt(void 0 != tt[this.define] ? tt[this.define] : this.define),
          Lt = parseInt(void 0 != tt[this.testValue] ? tt[this.testValue] : this.testValue);
        if (isNaN(ht) || isNaN(Lt)) return !1;
        switch (this.operand) {
          case ">":
            pt = ht > Lt;
            break;
          case "<":
            pt = ht < Lt;
            break;
          case "<=":
            pt = ht <= Lt;
            break;
          case ">=":
            pt = ht >= Lt;
            break;
          case "==":
            pt = ht === Lt;
            break;
          case "!=":
            pt = ht !== Lt
        }
        return pt
      }
    }
    var Tt = ht(44716),
      Ot = ht(44714);
    const rt = /defined\s*?\((.+?)\)/g,
      ft = /defined\s*?\[(.+?)\]/g,
      Kt = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      it = /__decl__/,
      qt = /light\{X\}.(\w*)/g,
      ot = /\{X\}/g,
      It = [],
      Qt = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function Yt(tt) {
      tt.processor && tt.processor.initializeShaders && tt.processor.initializeShaders(tt.processingContext)
    }

    function Bt(tt, pt, ht, Lt) {
      pt.processor?.preProcessShaderCode && (tt = pt.processor.preProcessShaderCode(tt, pt.isFragment)), dt(tt, pt, (tt => {
        pt.processCodeAfterIncludes && (tt = pt.processCodeAfterIncludes(pt.isFragment ? "fragment" : "vertex", tt, pt.defines));
        const Rt = function(tt, pt, ht) {
          let Lt = function(tt, pt) {
            if (pt.processor?.noPrecision) return tt;
            const ht = pt.shouldUseHighPrecisionShader; - 1 === tt.indexOf("precision highp float") ? tt = ht ? "precision highp float;\n" + tt : "precision mediump float;\n" + tt : ht || (tt = tt.replace("precision highp float", "precision mediump float"));
            return tt
          }(tt, pt);
          if (!pt.processor) return Lt;
          if (0 === pt.processor.shaderLanguage && -1 !== Lt.indexOf("#version 3") && (Lt = Lt.replace("#version 300 es", ""), !pt.processor.parseGLES3)) return Lt;
          const Rt = pt.defines,
            At = st(pt, ht);
          pt.processor.preProcessor && (Lt = pt.processor.preProcessor(Lt, Rt, At, pt.isFragment, pt.processingContext));
          const bt = {};
          Lt = Xt(Lt, At, pt, bt), pt.processor.postProcessor && (Lt = pt.processor.postProcessor(Lt, Rt, pt.isFragment, pt.processingContext, ht ? {
            drawBuffersExtensionDisabled: !ht.getCaps().drawBuffersExtension
          } : {}, At, bt));
          ht?._features.needShaderCodeInlining && (Lt = ht.inlineShaderCode(Lt));
          return Lt
        }(tt, pt, Lt);
        ht(Rt, tt)
      }))
    }

    function Dt(tt, pt, ht) {
      return ht.processor && ht.processor.finalizeShaders ? ht.processor.finalizeShaders(tt, pt, ht.processingContext) : {
        vertexCode: tt,
        fragmentCode: pt
      }
    }

    function Mt(tt) {
      const pt = /defined\((.+)\)/.exec(tt);
      if (pt && pt.length) return new Gt(pt[1].trim(), "!" === tt[0]);
      const ht = ["==", "!=", ">=", "<=", "<", ">"];
      let Lt = "",
        Rt = 0;
      for (Lt of ht)
        if (Rt = tt.indexOf(Lt), Rt > -1) break;
      if (-1 === Rt) return new Gt(tt);
      const At = tt.substring(0, Rt).trim(),
        bt = tt.substring(Rt + Lt.length).trim();
      return new mt(At, Lt, bt)
    }

    function Ct(tt, pt) {
      const ht = new bt,
        Lt = tt.substring(0, pt);
      let Rt = tt.substring(pt);
      return Rt = Rt.substring(0, (Rt.indexOf("//") + 1 || Rt.length + 1) - 1).trim(), ht.testExpression = "#ifdef" === Lt ? new Gt(Rt) : "#ifndef" === Lt ? new Gt(Rt, !0) : function(tt) {
        tt = tt.replace(rt, "defined[$1]");
        const pt = Ut.infixToPostfix(tt),
          ht = [];
        for (const Rt of pt)
          if ("||" !== Rt && "&&" !== Rt) ht.push(Rt);
          else if (ht.length >= 2) {
          let tt = ht[ht.length - 1],
            pt = ht[ht.length - 2];
          ht.length -= 2;
          const Lt = "&&" == Rt ? new kt : new et;
          "string" === typeof tt && (tt = tt.replace(ft, "defined($1)")), "string" === typeof pt && (pt = pt.replace(ft, "defined($1)")), Lt.leftOperand = "string" === typeof pt ? Mt(pt) : pt, Lt.rightOperand = "string" === typeof tt ? Mt(tt) : tt, ht.push(Lt)
        }
        let Lt = ht[ht.length - 1];
        return "string" === typeof Lt && (Lt = Lt.replace(ft, "defined($1)")), "string" === typeof Lt ? Mt(Lt) : Lt
      }(Rt), ht
    }

    function jt(tt, pt, ht, Rt) {
      let At;
      for (; lt(tt, ht, Rt);) {
        At = tt.currentLine;
        const bt = At.substring(0, 5).toLowerCase();
        if ("#else" === bt) {
          const ht = new Lt;
          return pt.children.push(ht), void lt(tt, ht, Rt)
        }
        if ("#elif" === bt) {
          const tt = Ct(At, 5);
          pt.children.push(tt), ht = tt
        }
      }
    }

    function lt(tt, pt, ht) {
      for (; tt.canRead;) {
        tt.lineIndex++;
        const Rt = tt.currentLine;
        if (Rt.indexOf("#") >= 0) {
          const Lt = Qt.exec(Rt);
          if (Lt && Lt.length) {
            switch (Lt[0]) {
              case "#ifdef": {
                const Lt = new At;
                pt.children.push(Lt);
                const bt = Ct(Rt, 6);
                Lt.children.push(bt), jt(tt, Lt, bt, ht);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const Lt = new At;
                pt.children.push(Lt);
                const bt = Ct(Rt, 7);
                Lt.children.push(bt), jt(tt, Lt, bt, ht);
                break
              }
              case "#if": {
                const Lt = new At,
                  bt = Ct(Rt, 3);
                pt.children.push(Lt), Lt.children.push(bt), jt(tt, Lt, bt, ht);
                break
              }
            }
            continue
          }
        }
        const bt = new Lt;
        if (bt.line = Rt, pt.children.push(bt), "#" === Rt[0] && "d" === Rt[1]) {
          const tt = Rt.replace(";", "").split(" ");
          bt.additionalDefineKey = tt[1], 3 === tt.length && (bt.additionalDefineValue = tt[2])
        }
      }
      return !1
    }

    function Xt(tt, pt, ht, At) {
      const bt = new Lt,
        Ut = new Rt;
      return Ut.lineIndex = -1, Ut.lines = tt.split("\n"), lt(Ut, bt, At), bt.process(pt, ht, At)
    }

    function st(tt, pt) {
      const ht = tt.defines,
        Lt = {};
      for (const Rt of ht) {
        const tt = Rt.replace("#define", "").replace(";", "").trim().split(" ");
        Lt[tt[0]] = tt.length > 1 ? tt[1] : ""
      }
      return 0 === tt.processor?.shaderLanguage && (Lt.GL_ES = "true"), Lt.__VERSION__ = tt.version, Lt[tt.platformName] = "true", (0, Ot.f)(Lt, pt?.isNDCHalfZRange, pt?.RUt, pt?.useExactSrgbConversions), Lt
    }

    function dt(tt, pt, ht) {
      let Lt;
      for (It.length = 0; null !== (Lt = Kt.exec(tt));) It.push(Lt);
      let Rt = [tt],
        At = !1;
      for (const Ut of It) {
        let tt = Ut[1];
        if (-1 !== tt.indexOf("__decl__") && (tt = tt.replace(it, ""), pt.supportsUniformBuffers && (tt = tt.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), tt += "Declaration"), !pt.includesShadersStore[tt]) {
          const Lt = pt.shadersRepository + "ShadersInclude/" + tt + ".fx";
          return void Wt.loadFile(Lt, (Lt => {
            pt.includesShadersStore[tt] = Lt, dt(Rt.join(""), pt, ht)
          }))
        } {
          let ht = pt.includesShadersStore[tt];
          if (Ut[2]) {
            const tt = Ut[3].split(",");
            for (let pt = 0; pt < tt.length; pt += 2) {
              const Lt = new RegExp(tt[pt], "g"),
                Rt = tt[pt + 1];
              ht = ht.replace(Lt, Rt)
            }
          }
          if (Ut[4]) {
            const tt = Ut[5];
            if (-1 !== tt.indexOf("..")) {
              const Lt = tt.split(".."),
                Rt = parseInt(Lt[0]);
              let At = parseInt(Lt[1]),
                bt = ht.slice(0);
              ht = "", isNaN(At) && (At = pt.indexParameters[Lt[1]]);
              for (let tt = Rt; tt < At; tt++) pt.supportsUniformBuffers || (bt = bt.replace(qt, ((tt, pt) => pt + "{X}"))), ht += bt.replace(ot, tt.toString()) + "\n"
            } else pt.supportsUniformBuffers || (ht = ht.replace(qt, ((tt, pt) => pt + "{X}"))), ht = ht.replace(ot, tt)
          }
          const Lt = [];
          for (const tt of Rt) {
            const pt = tt.split(Ut[0]);
            for (let tt = 0; tt < pt.length - 1; tt++) Lt.push(pt[tt]), Lt.push(ht);
            Lt.push(pt[pt.length - 1])
          }
          Rt = Lt, At = At || ht.indexOf("#include<") >= 0 || ht.indexOf("#include <") >= 0
        }
      }
      It.length = 0;
      const bt = Rt.join("");
      At ? dt(bt.toString(), pt, ht) : ht(bt)
    }
    const Wt = {
      loadFile: (tt, pt, ht, Lt, Rt, At) => {
        throw (0, Tt.k)("FileTools")
      }
    }
  },
  44714: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      e: () => At,
      f: () => Ut,
      h: () => bt,
      k: () => Gt
    });
    var Lt = ht(44716);
    const Rt = {};

    function At(tt, pt) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (pt ? pt + "\n" : "") + tt
    }

    function bt(tt, pt, ht, At, bt, Ut, Gt) {
      const et = Gt || Rt.loadFile;
      if (!et) throw (0, Lt.k)("FileTools");
      return et(tt, pt, ht, At, bt, Ut)
    }

    function Ut(tt, pt, ht, Lt) {
      if (tt) return pt ? tt.IS_NDC_HALF_ZRANGE = "" : delete tt.IS_NDC_HALF_ZRANGE, ht ? tt.USE_REVERSE_DEPTHBUFFER = "" : delete tt.USE_REVERSE_DEPTHBUFFER, void(Lt ? tt.USE_EXACT_SRGB_CONVERSIONS = "" : delete tt.USE_EXACT_SRGB_CONVERSIONS);
      {
        let tt = "";
        return pt && (tt += "#define IS_NDC_HALF_ZRANGE"), ht && (tt && (tt += "\n"), tt += "#define USE_REVERSE_DEPTHBUFFER"), Lt && (tt && (tt += "\n"), tt += "#define USE_EXACT_SRGB_CONVERSIONS"), tt
      }
    }

    function Gt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Lt = arguments.length > 3 ? arguments[3] : void 0;
      switch (tt) {
        case 3: {
          const tt = new Int8Array(pt);
          return Lt && tt.set(new Int8Array(Lt)), tt
        }
        case 0: {
          const tt = new Uint8Array(pt);
          return Lt && tt.set(new Uint8Array(Lt)), tt
        }
        case 4: {
          const tt = "number" !== typeof pt ? new Int16Array(pt) : new Int16Array(ht ? pt / 2 : pt);
          return Lt && tt.set(new Int16Array(Lt)), tt
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const tt = "number" !== typeof pt ? new Uint16Array(pt) : new Uint16Array(ht ? pt / 2 : pt);
          return Lt && tt.set(new Uint16Array(Lt)), tt
        }
        case 6: {
          const tt = "number" !== typeof pt ? new Int32Array(pt) : new Int32Array(ht ? pt / 4 : pt);
          return Lt && tt.set(new Int32Array(Lt)), tt
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const tt = "number" !== typeof pt ? new Uint32Array(pt) : new Uint32Array(ht ? pt / 4 : pt);
          return Lt && tt.set(new Uint32Array(Lt)), tt
        }
        case 1: {
          const tt = "number" !== typeof pt ? new Float32Array(pt) : new Float32Array(ht ? pt / 4 : pt);
          return Lt && tt.set(new Float32Array(Lt)), tt
        }
      }
      const Rt = new Uint8Array(pt);
      return Lt && Rt.set(new Uint8Array(Lt)), Rt
    }
  },
  44716: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      g: () => kt,
      j: () => Gt,
      k: () => Rt
    });
    const Lt = {};

    function Rt(tt) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Lt[tt]) return Lt[tt] = !0, `${tt} needs to be imported before as it contains a side-effect required by your code.`
    }
    const At = {};
    let bt = !1,
      Ut = 0;

    function Gt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Lt = function() {
        if ((ht || bt) && 0 === Ut) {
          const ht = `${tt}.${pt}`;
          At[ht] || (At[ht] = !0, console.warn(`[Babylon.js] ${ht}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return Lt.__isSideEffectStub = !0, Lt
    }

    function et(tt) {
      return !!tt && !tt.__isSideEffectStub
    }

    function kt(tt, pt) {
      return {
        get() {},
        set(tt) {
          Object.defineProperty(this, pt, {
            value: tt,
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
  44708: (tt, pt, ht) => {
    function Lt() {
      return "undefined" !== typeof window
    }

    function Rt() {
      return "undefined" !== typeof navigator
    }

    function At() {
      return "undefined" !== typeof document
    }

    function bt(tt) {
      let pt = "",
        ht = tt.firstChild;
      for (; ht;) 3 === ht.nodeType && (pt += ht.textContent), ht = ht.nextSibling;
      return pt
    }
    ht.d(pt, {
      e: () => bt,
      g: () => At,
      j: () => Rt,
      l: () => Lt
    })
  },
  44882: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      f: () => Rt,
      j: () => At
    });
    class Lt extends Error {}
    Lt._setPrototypeOf = Object.setPrototypeOf || ((tt, pt) => (tt.__proto__ = pt, tt));
    const Rt = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class At extends Lt {
      constructor(tt, pt, ht) {
        super(tt), this.errorCode = pt, this.innerError = ht, this.name = "RuntimeError", Lt._setPrototypeOf(this, At.prototype)
      }
    }
  },
  44872: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => st,
      h: () => ot,
      l: () => Ct,
      p: () => lt,
      s: () => Dt,
      t: () => Yt,
      x: () => Bt,
      z: () => gt,
      D: () => Mt,
      G: () => It
    });
    var Lt = ht(44877),
      Rt = ht(44708),
      At = ht(41258);
    class bt {}
    bt.FilesToLoad = {};
    var Ut = ht(44882),
      Gt = ht(44890),
      et = ht(41251),
      kt = ht(44714),
      mt = ht(44725),
      Tt = ht(42964),
      Ot = ht(44734),
      rt = ht(44897);
    const ft = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Kt extends Ut.j {
      constructor(tt, pt) {
        super(tt, Ut.f.LoadFileError), this.name = "LoadFileError", Ut.e._setPrototypeOf(this, Kt.prototype), pt instanceof Lt.b ? this.request = pt : this.file = pt
      }
    }
    class it extends Ut.j {
      constructor(tt, pt) {
        super(tt, Ut.f.RequestFileError), this.request = pt, this.name = "RequestFileError", Ut.e._setPrototypeOf(this, it.prototype)
      }
    }
    class qt extends Ut.j {
      constructor(tt, pt) {
        super(tt, Ut.f.ReadFileError), this.file = pt, this.name = "ReadFileError", Ut.e._setPrototypeOf(this, qt.prototype)
      }
    }
    const ot = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (ht, Lt, Rt) => 0 !== Lt.status || Rt >= tt || -1 !== ht.indexOf("file:") ? -1 : Math.pow(2, Rt) * pt
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: tt => tt,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: tt => tt,
        CleanUrl: tt => tt = tt.replace(/#/gm, "%23")
      },
      It = (tt, pt) => {
        if ((!tt || 0 !== tt.indexOf("data:")) && ot.CorsBehavior)
          if ("string" === typeof ot.CorsBehavior || ot.CorsBehavior instanceof String) pt.crossOrigin = ot.CorsBehavior;
          else {
            const ht = ot.CorsBehavior(tt);
            ht && (pt.crossOrigin = ht)
          }
      },
      Qt = {
        getRequiredSize: null
      },
      Yt = function(tt, pt, ht, Rt) {
        let At, Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          kt = arguments.length > 5 ? arguments[5] : void 0,
          mt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : et.d.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !mt?._features.forceBitmapOverHTMLImageElement) return ht("LoadImage is only supported in web or BabylonNative environments."), null;
        if (mt?._features.forceBitmapOverHTMLImageElement && "string" !== typeof tt && "undefined" !== typeof Blob) {
          let Lt;
          if (tt instanceof Blob) Lt = tt;
          else {
            const pt = tt instanceof ArrayBuffer ? tt : (0, rt.k)(tt);
            Lt = new Blob([pt], {
              type: Ut
            })
          }
          return mt.createImageBitmap(Lt, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...kt
          }).then(pt).catch((pt => {
            ht && ht("Error while trying to load image: " + tt, pt)
          })), null
        }
        let Tt = !1;
        if (tt instanceof ArrayBuffer || ArrayBuffer.isView(tt))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let pt;
            pt = tt instanceof ArrayBuffer ? tt : (0, rt.k)(tt), At = URL.createObjectURL(new Blob([pt], {
              type: Ut
            })), Tt = !0
          } else At = `data:${Ut};base64,` + (0, Gt.m)(tt);
        else tt instanceof Blob ? (At = URL.createObjectURL(tt), Tt = !0) : (At = ot.CleanUrl(tt), At = ot.PreprocessUrl(At));
        const Ot = pt => {
          if (ht) {
            const Lt = At || tt.toString();
            ht(`Error while trying to load image: ${0===Lt.indexOf("http")||Lt.length<=128?Lt:Lt.slice(0,128)+"..."}`, pt)
          }
        };
        if (mt?._features.forceBitmapOverHTMLImageElement) return Dt(At, (Lt => {
          mt.createImageBitmap(new Blob([Lt], {
            type: Ut
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...kt
          }).then((tt => {
            pt(tt), Tt && URL.revokeObjectURL(At)
          })).catch((pt => {
            ht && ht("Error while trying to load image: " + tt, pt)
          }))
        }), void 0, Rt || void 0, !0, ((tt, pt) => {
          Ot(pt)
        })), null;
        const ft = new Image;
        if (Qt.getRequiredSize) {
          const pt = Qt.getRequiredSize(tt);
          pt.width && (ft.width = pt.width), pt.height && (ft.height = pt.height)
        }
        It(At, ft);
        const Kt = [],
          it = () => {
            for (const tt of Kt) tt.target.removeEventListener(tt.name, tt.handler);
            Kt.length = 0
          };
        Kt.push({
          target: ft,
          name: "load",
          handler: () => {
            it(), pt(ft), Tt && ft.src && URL.revokeObjectURL(ft.src)
          }
        }), Kt.push({
          target: ft,
          name: "error",
          handler: tt => {
            it(), Ot(tt), Tt && ft.src && URL.revokeObjectURL(ft.src)
          }
        }), Kt.push({
          target: document,
          name: "securitypolicyviolation",
          handler: tt => {
            if (tt.blockedURI !== ft.src || "Km" === tt.disposition) return;
            it();
            const pt = new Error(`CSP violation of policy ${tt.effectiveDirective} ${tt.blockedURI}. Current policy is ${tt.originalPolicy}`);
            et.d.UseFallbackTexture = !1, Ot(pt), Tt && ft.src && URL.revokeObjectURL(ft.src), ft.src = ""
          }
        }), (() => {
          for (const tt of Kt) tt.target.addEventListener(tt.name, tt.handler)
        })();
        const qt = "blob:" === At.substring(0, 5),
          Yt = "data:" === At.substring(0, 5),
          Bt = () => {
            qt || Yt || !Lt.b.IsCustomRequestAvailable ? ft.src = At : Dt(At, ((tt, pt, ht) => {
              const Lt = new Blob([tt], {
                  type: !Ut && ht ? ht : Ut
                }),
                Rt = URL.createObjectURL(Lt);
              Tt = !0, ft.src = Rt
            }), void 0, Rt || void 0, !0, ((tt, pt) => {
              Ot(pt)
            }))
          },
          Mt = () => {
            Rt && Rt.loadImage(At, ft)
          };
        if (!qt && !Yt && Rt && Rt.enableTexturesOffline) Rt.open(Mt, Bt);
        else {
          if (-1 !== At.indexOf("file:")) {
            const tt = decodeURIComponent(At.substring(5).toLowerCase());
            if (bt.FilesToLoad[tt] && "undefined" !== typeof URL) {
              try {
                let pt;
                try {
                  pt = URL.createObjectURL(bt.FilesToLoad[tt])
                } catch (Ct) {
                  pt = URL.createObjectURL(bt.FilesToLoad[tt])
                }
                ft.src = pt, Tt = !0
              } catch (jt) {
                ft.src = ""
              }
              return ft
            }
          }
          Bt()
        }
        return ft
      },
      Bt = (tt, pt, ht, Lt, Rt) => {
        const bt = new FileReader,
          Ut = {
            onCompleteObservable: new At.c,
            abort: () => bt.abort()
          };
        return bt.onloadend = () => Ut.onCompleteObservable.notifyObservers(Ut), Rt && (bt.onerror = () => {
          Rt(new qt(`Unable to read ${tt.name}`, tt))
        }), bt.onload = tt => {
          pt(tt.target.result)
        }, ht && (bt.onprogress = ht), Lt ? bt.readAsArrayBuffer(tt) : bt.readAsText(tt), Ut
      },
      Dt = (tt, pt, ht, Lt, Rt, Gt, et) => {
        if (tt.name) return Bt(tt, pt, ht, Rt, Gt ? tt => {
          Gt(void 0, tt)
        } : void 0);
        const kt = tt;
        if (-1 !== kt.indexOf("file:")) {
          let tt = decodeURIComponent(kt.substring(5).toLowerCase());
          0 === tt.indexOf("./") && (tt = tt.substring(2));
          const Lt = bt.FilesToLoad[tt];
          if (Lt) return Bt(Lt, pt, ht, Rt, Gt ? tt => Gt(void 0, new Kt(tt.message, tt.file)) : void 0)
        }
        const {
          match: mt,
          type: rt
        } = Xt(kt);
        if (mt) {
          const tt = {
            onCompleteObservable: new At.c,
            abort: () => () => {}
          };
          try {
            const tt = Rt ? st(kt) : dt(kt);
            pt(tt, void 0, rt)
          } catch (Ut) {
            Gt ? Gt(void 0, Ut) : Tt.c.Error(Ut.message || "Failed to parse the Data URL")
          }
          return Ot.d.SetImmediate((() => {
            tt.onCompleteObservable.notifyObservers(tt)
          })), tt
        }
        return Mt(kt, ((tt, ht) => {
          pt(tt, ht?.responseURL, ht?.getResponseHeader("content-type"))
        }), ht, Lt, Rt, Gt ? tt => {
          Gt(tt.request, new Kt(tt.message, tt.request))
        } : void 0, et)
      },
      Mt = (tt, pt, ht, bt, Ut, Gt, kt) => {
        null !== bt && (bt ?? (bt = et.d.LastCreatedScene?.offlineProvider)), tt = ot.CleanUrl(tt), tt = ot.PreprocessUrl(tt);
        const mt = ot.BaseUrl + tt;
        let Ot = !1;
        const rt = {
            onCompleteObservable: new At.c,
            abort: () => Ot = !0
          },
          ft = () => {
            let tt, At = new Lt.b,
              bt = null;
            const et = () => {
              At && (ht && At.removeEventListener("progress", ht), tt && At.removeEventListener("readystatechange", tt), At.removeEventListener("loadend", ft))
            };
            let ft = () => {
              et(), rt.onCompleteObservable.notifyObservers(rt), rt.onCompleteObservable.clear(), ht = void 0, tt = null, ft = null, Gt = void 0, kt = void 0, pt = void 0
            };
            rt.abort = () => {
              Ot = !0, ft && ft(), At && At.readyState !== (XMLHttpRequest.DONE || 4) && At.abort(), null !== bt && (clearTimeout(bt), bt = null), At = null
            };
            const Kt = tt => {
                const pt = tt.message || "Unknown error";
                Gt && At ? Gt(new it(pt, At)) : Tt.c.Error(pt)
              },
              qt = Tt => {
                if (At) {
                  if (At.open("GET", mt), kt) try {
                    kt(At)
                  } catch (rt) {
                    return void Kt(rt)
                  }
                  Ut && (At.responseType = "arraybuffer"), ht && At.addEventListener("progress", ht), ft && At.addEventListener("loadend", ft), tt = () => {
                    if (!Ot && At && At.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (tt && At.removeEventListener("readystatechange", tt), At.status >= 200 && At.status < 300 || 0 === At.status && (!(0, Rt.l)() || jt())) {
                        const tt = Ut ? At.response : At.responseText;
                        if (null !== tt) {
                          try {
                            pt && pt(tt, At)
                          } catch (rt) {
                            Kt(rt)
                          }
                          return
                        }
                      }
                      const ht = ot.DefaultRetryStrategy;
                      if (ht) {
                        const tt = ht(mt, At, Tt);
                        if (-1 !== tt) return et(), At = new Lt.b, void(bt = setTimeout((() => qt(Tt + 1)), tt))
                      }
                      const kt = new it("Error status: " + At.status + " " + At.statusText + " - Unable to load " + mt, At);
                      Gt && Gt(kt)
                    }
                  }, At.addEventListener("readystatechange", tt), At.send()
                }
              };
            qt(0)
          };
        if (bt && bt.enableSceneOffline && !tt.startsWith("blob:")) {
          const Lt = tt => {
              tt && tt.status > 400 ? Gt && Gt(tt) : ft()
            },
            Rt = () => {
              bt && bt.loadFile(ot.BaseUrl + tt, (tt => {
                !Ot && pt && pt(tt), rt.onCompleteObservable.notifyObservers(rt)
              }), ht ? tt => {
                !Ot && ht && ht(tt)
              } : void 0, Lt, Ut)
            };
          bt.open(Rt, Lt)
        } else ft();
        return rt
      },
      Ct = tt => {
        const {
          match: pt,
          type: ht
        } = Xt(tt);
        if (pt) return ht || void 0;
        const Lt = tt.lastIndexOf(".");
        switch (tt.substring(Lt + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "yV":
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
      jt = () => "undefined" !== typeof location && "file:" === location.protocol,
      lt = tt => ft.test(tt),
      Xt = tt => {
        const pt = ft.exec(tt);
        if (null === pt || 0 === pt.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: pt[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function st(tt) {
      return (0, Gt.e)(tt.split(",")[1])
    }
    const dt = tt => (0, Gt.i)(tt.split(",")[1]);
    let Wt;
    const ut = (tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) => {
      Wt = {
        DecodeBase64UrlToBinary: tt,
        DecodeBase64UrlToString: pt,
        DefaultRetryStrategy: ht.DefaultRetryStrategy,
        BaseUrl: ht.BaseUrl,
        CorsBehavior: ht.CorsBehavior,
        PreprocessUrl: ht.PreprocessUrl,
        IsBase64DataUrl: Lt,
        IsFileURL: Rt,
        LoadFile: At,
        LoadImage: bt,
        ReadFile: Ut,
        RequestFile: Gt,
        SetCorsBehavior: et
      }, Object.defineProperty(Wt, "DefaultRetryStrategy", {
        get: function() {
          return ht.DefaultRetryStrategy
        },
        set: function(tt) {
          ht.DefaultRetryStrategy = tt
        }
      }), Object.defineProperty(Wt, "BaseUrl", {
        get: function() {
          return ht.BaseUrl
        },
        set: function(tt) {
          ht.BaseUrl = tt
        }
      }), Object.defineProperty(Wt, "PreprocessUrl", {
        get: function() {
          return ht.PreprocessUrl
        },
        set: function(tt) {
          ht.PreprocessUrl = tt
        }
      }), Object.defineProperty(Wt, "CorsBehavior", {
        get: function() {
          return ht.CorsBehavior
        },
        set: function(tt) {
          ht.CorsBehavior = tt
        }
      })
    };
    let Pt = !1;

    function gt() {
      Pt || (Pt = !0, ut(st, dt, ot, lt, jt, Dt, Yt, Bt, Mt, It), kt.c.loadFile = Dt, kt.c.loadImage = Yt, mt.p.loadFile = Dt)
    }
  },
  44903: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      f: () => At,
      h: () => bt
    });
    let Lt = null;

    function Rt() {
      if (Lt) return Lt;
      const tt = new ArrayBuffer(4),
        pt = new Float32Array(tt),
        ht = new Uint32Array(tt),
        Rt = new Uint32Array(512),
        At = new Uint32Array(512);
      for (let Lt = 0; Lt < 256; ++Lt) {
        const tt = Lt - 127;
        tt < -24 ? (Rt[Lt] = 0, Rt[256 | Lt] = 32768, At[Lt] = 24, At[256 | Lt] = 24) : tt < -14 ? (Rt[Lt] = 1024 >> -tt - 14, Rt[256 | Lt] = 1024 >> -tt - 14 | 32768, At[Lt] = -tt - 1, At[256 | Lt] = -tt - 1) : tt <= 15 ? (Rt[Lt] = tt + 15 << 10, Rt[256 | Lt] = tt + 15 << 10 | 32768, At[Lt] = 13, At[256 | Lt] = 13) : tt < 128 ? (Rt[Lt] = 31744, Rt[256 | Lt] = 64512, At[Lt] = 24, At[256 | Lt] = 24) : (Rt[Lt] = 31744, Rt[256 | Lt] = 64512, At[Lt] = 13, At[256 | Lt] = 13)
      }
      const bt = new Uint32Array(2048),
        Ut = new Uint32Array(64),
        Gt = new Uint32Array(64);
      for (let Lt = 1; Lt < 1024; ++Lt) {
        let tt = Lt << 13,
          pt = 0;
        for (; 0 === (8388608 & tt);) tt <<= 1, pt -= 8388608;
        tt &= -8388609, pt += 947912704, bt[Lt] = tt | pt
      }
      for (let Lt = 1024; Lt < 2048; ++Lt) bt[Lt] = 939524096 + (Lt - 1024 << 13);
      for (let Lt = 1; Lt < 31; ++Lt) Ut[Lt] = Lt << 23;
      Ut[31] = 1199570944, Ut[32] = 2147483648;
      for (let Lt = 33; Lt < 63; ++Lt) Ut[Lt] = 2147483648 + (Lt - 32 << 23);
      Ut[63] = 3347054592;
      for (let Lt = 1; Lt < 64; ++Lt) 32 !== Lt && (Gt[Lt] = 1024);
      return Lt = {
        floatView: pt,
        uint32View: ht,
        baseTable: Rt,
        shiftTable: At,
        mantissaTable: bt,
        exponentTable: Ut,
        offsetTable: Gt
      }, Lt
    }
    const At = 65504;

    function bt(tt) {
      const pt = Rt();
      pt.floatView[0] = tt;
      const ht = pt.uint32View[0],
        Lt = ht >> 23 & 511;
      return pt.baseTable[Lt] + ((8388607 & ht) >> pt.shiftTable[Lt])
    }

    function Ut(tt) {
      const pt = Rt();
      return pt.uint32View[0] = pt.mantissaTable[pt.offsetTable[tt >> 10] + (1023 & tt)] + pt.exponentTable[tt >> 10], pt.floatView[0]
    }
  },
  44890: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      i: () => Rt,
      m: () => Lt
    });
    const Lt = tt => {
        const pt = ArrayBuffer.isView(tt) ? new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength) : new Uint8Array(tt);
        return "function" === typeof pt.toBase64 ? pt.toBase64() : function(tt) {
          const pt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let ht, Lt, Rt, At, bt, Ut, Gt, et = "",
            kt = 0;
          for (; kt < tt.length;) ht = tt[kt++], Lt = kt < tt.length ? tt[kt++] : Number.NaN, Rt = kt < tt.length ? tt[kt++] : Number.NaN, At = ht >> 2, bt = (3 & ht) << 4 | Lt >> 4, Ut = (15 & Lt) << 2 | Rt >> 6, Gt = 63 & Rt, isNaN(Lt) ? Ut = Gt = 64 : isNaN(Rt) && (Gt = 64), et += pt.charAt(At) + pt.charAt(bt) + pt.charAt(Ut) + pt.charAt(Gt);
          return et
        }(pt)
      },
      Rt = tt => atob(tt),
      At = tt => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(tt).buffer : function(tt) {
        const pt = Rt(tt),
          ht = pt.length,
          Lt = new Uint8Array(new ArrayBuffer(ht));
        for (let Rt = 0; Rt < ht; Rt++) Lt[Rt] = pt.charCodeAt(Rt);
        return Lt.buffer
      }(tt)
  },
  44734: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      e: () => bt
    });
    let Lt = [];
    class Rt {
      static SetImmediate(tt) {
        0 === Lt.length && setTimeout((() => {
          const tt = Lt;
          Lt = [];
          for (const pt of tt) pt()
        }), 1), Lt.push(tt)
      }
    }

    function At(tt, pt, ht) {
      try {
        if (tt()) return pt(), !0
      } catch (Lt) {
        return ht?.(Lt), !0
      }
      return !1
    }
    const bt = function(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        bt = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && At(tt, pt, ht)) return null;
      const Ut = setInterval((() => {
        At(tt, pt, ht) ? clearInterval(Ut) : (Rt -= Lt, Rt < 0 && (clearInterval(Ut), ht?.(new Error("Operation timed out after maximum retries. " + (bt || "")), !0)))
      }), Lt);
      return () => clearInterval(Ut)
    }
  },
  44877: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    class Lt {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(Lt.CustomRequestHeaders).length > 0 || Lt.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(tt) {
        return tt = (tt = tt.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(tt) {
        return Lt.SkipRequestModificationForBabylonCDN && (tt.includes("preview.babylonjs.com") || tt.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(tt) {
        const pt = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (Lt._ShouldSkipRequestModifications(tt)) return {
          url: tt,
          headers: pt
        };
        for (const Rt in Lt.CustomRequestHeaders) {
          const tt = Lt.CustomRequestHeaders[Rt];
          tt && (pt[Rt] = tt)
        }
        const ht = {
          setRequestHeader: (tt, ht) => {
            pt[tt] = ht
          }
        };
        for (const Rt of Lt.CustomRequestModifiers) {
          if (Lt._ShouldSkipRequestModifications(tt)) break;
          const pt = Rt(ht, tt);
          "string" === typeof pt && (tt = pt)
        }
        return {
          url: tt,
          headers: pt
        }
      }
      static async FetchAsync(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ht = pt.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: Rt,
            headers: At
          } = Lt._CollectCustomizations(Lt._CleanUrl(tt), pt.headers ?? {});
          return await fetch(Rt, {
            method: ht,
            headers: At,
            body: pt.body ?? void 0
          })
        }
        return await new Promise(((Rt, At) => {
          const bt = new Lt;
          bt.responseType = "arraybuffer", bt.addEventListener("readystatechange", (() => {
            if (4 === bt.readyState)
              if (bt.status >= 200 && bt.status < 300) {
                const tt = "undefined" !== typeof Headers ? new Headers : void 0,
                  pt = bt.getResponseHeader("Content-Type");
                pt && tt && tt.set("Content-Type", pt), "undefined" !== typeof Response ? Rt(new Response(bt.response, {
                  status: bt.status,
                  statusText: bt.statusText,
                  headers: tt
                })) : Rt({
                  ok: !0,
                  status: bt.status,
                  statusText: bt.statusText,
                  headers: {
                    get: tt => bt.getResponseHeader(tt)
                  },
                  arrayBuffer: async () => await Promise.resolve(bt.response)
                })
              } else At(new Error(`HTTP ${bt.status} loading '${bt.requestURL}': ${bt.statusText}`))
          })), bt.open(ht, tt, pt.headers), bt.send(pt.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(tt) {
        this._xhr.onprogress = tt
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
      set responseType(tt) {
        this._xhr.responseType = tt
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(tt) {
        this._xhr.timeout = tt
      }
      addEventListener(tt, pt, ht) {
        this._xhr.addEventListener(tt, pt, ht)
      }
      removeEventListener(tt, pt, ht) {
        this._xhr.removeEventListener(tt, pt, ht)
      }
      abort() {
        this._xhr.abort()
      }
      send(tt) {
        this._xhr.send(tt)
      }
      open(tt, pt, ht) {
        const {
          url: Rt,
          headers: At
        } = Lt._CollectCustomizations(pt, ht);
        this._requestURL = Lt._CleanUrl(Rt), this._xhr.open(tt, this._requestURL, !0);
        for (const Lt in At) this._xhr.setRequestHeader(Lt, At[Lt])
      }
      setRequestHeader(tt, pt) {
        this._xhr.setRequestHeader(tt, pt)
      }
      getResponseHeader(tt) {
        return this._xhr.getResponseHeader(tt)
      }
    }
    Lt.CustomRequestHeaders = {}, Lt.CustomRequestModifiers = new Array, Lt.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);