export const id = 290;
export const ids = [290];
export const modules = {
  41873: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      e: () => Vt,
      g: () => Qt,
      j: () => It,
      l: () => Ct,
      o: () => Dt,
      r: () => Jt
    });
    var dt = bt(40187),
      qt = bt(41882);

    function Kt(tt, jt, bt, dt) {
      switch (jt) {
        case 5120: {
          let jt = tt.getInt8(bt);
          return dt && (jt = Math.max(jt / 127, -1)), jt
        }
        case 5121: {
          let jt = tt.getUint8(bt);
          return dt && (jt /= 255), jt
        }
        case 5122: {
          let jt = tt.getInt16(bt, !0);
          return dt && (jt = Math.max(jt / 32767, -1)), jt
        }
        case 5123: {
          let jt = tt.getUint16(bt, !0);
          return dt && (jt /= 65535), jt
        }
        case 5131:
          return (0, qt.c)(tt.getUint16(bt, !0));
        case 5124:
          return tt.getInt32(bt, !0);
        case 5125:
          return tt.getUint32(bt, !0);
        case 5126:
          return tt.getFloat32(bt, !0);
        default:
          throw new Error(`Invalid component type ${jt}`)
      }
    }

    function Wt(tt, jt, bt, dt, Kt) {
      switch (jt) {
        case 5120:
          dt && (Kt = Math.round(127 * Kt)), tt.setInt8(bt, Kt);
          break;
        case 5121:
          dt && (Kt = Math.round(255 * Kt)), tt.setUint8(bt, Kt);
          break;
        case 5122:
          dt && (Kt = Math.round(32767 * Kt)), tt.setInt16(bt, Kt, !0);
          break;
        case 5123:
          dt && (Kt = Math.round(65535 * Kt)), tt.setUint16(bt, Kt, !0);
          break;
        case 5131:
          tt.setUint16(bt, (0, qt.g)(Kt), !0);
          break;
        case 5124:
          tt.setInt32(bt, Kt, !0);
          break;
        case 5125:
          tt.setUint32(bt, Kt, !0);
          break;
        case 5126:
          tt.setFloat32(bt, Kt, !0);
          break;
        default:
          throw new Error(`Invalid component type ${jt}`)
      }
    }

    function Dt(tt) {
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

    function Qt(tt, jt, bt, dt, qt, Qt, Ct, Jt) {
      const Vt = new Array(dt),
        pt = new Array(dt);
      if (tt instanceof Array) {
        let qt = jt / 4;
        const Kt = bt / 4;
        for (let jt = 0; jt < Qt; jt += dt) {
          for (let jt = 0; jt < dt; jt++) Vt[jt] = pt[jt] = tt[qt + jt];
          Jt(pt, jt);
          for (let jt = 0; jt < dt; jt++) Vt[jt] !== pt[jt] && (tt[qt + jt] = pt[jt]);
          qt += Kt
        }
      } else {
        const It = ArrayBuffer.isView(tt) ? new DataView(tt.buffer, tt.byteOffset, tt.byteLength) : new DataView(tt),
          Tt = Dt(qt);
        for (let tt = 0; tt < Qt; tt += dt) {
          for (let tt = 0, bt = jt; tt < dt; tt++, bt += Tt) Vt[tt] = pt[tt] = Kt(It, qt, bt, Ct);
          Jt(pt, tt);
          for (let tt = 0, bt = jt; tt < dt; tt++, bt += Tt) Vt[tt] !== pt[tt] && Wt(It, qt, bt, Ct, pt[tt]);
          jt += bt
        }
      }
    }

    function Ct(tt, jt, bt, qt, Kt, Wt, Ct, Jt) {
      const Vt = jt * Dt(bt),
        pt = Ct * jt;
      if (5126 !== bt || Kt !== Vt) {
        const dt = new Float32Array(pt);
        return Qt(tt, qt, Kt, jt, bt, pt, Wt, ((tt, bt) => {
          for (let qt = 0; qt < jt; qt++) dt[bt + qt] = tt[qt]
        })), dt
      }
      if (!(tt instanceof Array || tt instanceof Float32Array) || 0 !== qt || tt.length !== pt) {
        if (tt instanceof Array) {
          const jt = qt / 4;
          return tt.slice(jt, jt + pt)
        }
        if (ArrayBuffer.isView(tt)) {
          const jt = tt.byteOffset + qt;
          return 0 !== (3 & jt) && (dt.d.Warn("Float array must be aligned to 4-bytes border"), Jt = !0), Jt ? new Float32Array(tt.buffer.slice(jt, jt + pt * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(tt.buffer, jt, pt)
        }
        return new Float32Array(tt, qt, pt)
      }
      return Jt ? tt.slice() : tt
    }

    function Jt(tt, jt, bt, qt, Kt, Wt, Ct) {
      const Jt = Dt(bt),
        Vt = function(tt) {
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
        }(bt),
        pt = Wt * jt;
      if (Array.isArray(tt)) {
        if (0 !== (3 & qt) || 0 !== (3 & Kt)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const dt = qt / 4,
          Dt = Kt / 4;
        if (dt + (Wt - 1) * Dt + jt > tt.length) throw new Error("Last accessed index is out of bounds.");
        if (Dt < jt) throw new Error("Data stride cannot be smaller than the component size.");
        if (Dt !== jt) {
          const dt = new Vt(pt);
          return Qt(tt, qt, Kt, jt, bt, pt, !1, ((tt, bt) => {
            for (let qt = 0; qt < jt; qt++) dt[bt + qt] = tt[qt]
          })), dt
        }
        return new Vt(tt.slice(dt, dt + pt))
      }
      let It, Tt = qt;
      ArrayBuffer.isView(tt) ? (It = tt.buffer, Tt += tt.byteOffset) : It = tt;
      if (Tt + (Wt - 1) * Kt + jt * Jt > It.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const nt = jt * Jt;
      if (Kt < nt) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Kt !== nt) {
        const tt = new Vt(pt),
          bt = new Uint8Array(It, Tt),
          dt = new Uint8Array(tt.buffer),
          qt = jt * Jt;
        for (let jt = 0, Dt = 0, Qt = 0; jt < Wt; jt++, Dt += Kt, Qt += qt) dt.set(bt.subarray(Dt, Dt + qt), Qt);
        return tt
      }
      return 1 !== Jt && 0 !== (Tt & Jt - 1) && (dt.d.Warn("Array must be aligned to border of element size. Data will be copied."), Ct = !0), Ct ? new Vt(It.slice(Tt, Tt + pt * Jt)) : new Vt(It, Tt, pt)
    }

    function Vt(tt, jt, bt, qt, Kt, Wt, Ct, Jt) {
      const Vt = jt * Dt(bt),
        pt = Ct * jt;
      if (Jt.length !== pt) throw new Error("Output length is not valid");
      if (5126 === bt && Kt === Vt)
        if (tt instanceof Array) {
          const jt = qt / 4;
          Jt.set(tt, jt)
        } else if (ArrayBuffer.isView(tt)) {
        const jt = tt.byteOffset + qt;
        if (0 !== (3 & jt)) return dt.d.Warn("Float array must be aligned to 4-bytes border"), void Jt.set(new Float32Array(tt.buffer.slice(jt, jt + pt * Float32Array.BYTES_PER_ELEMENT)));
        const bt = new Float32Array(tt.buffer, jt, pt);
        Jt.set(bt)
      } else {
        const jt = new Float32Array(tt, qt, pt);
        Jt.set(jt)
      } else Qt(tt, qt, Kt, jt, bt, pt, Wt, ((tt, bt) => {
        for (let dt = 0; dt < jt; dt++) Jt[bt + dt] = tt[dt]
      }))
    }

    function pt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(tt)) {
        for (let qt = 0; qt < jt; qt++)
          if (tt[bt + qt] - dt > 65535) return !0;
        return !1
      }
      return 4 === tt.BYTES_PER_ELEMENT
    }

    function It(tt) {
      const jt = tt.buffer;
      if (jt instanceof ArrayBuffer) return tt;
      const bt = new ArrayBuffer(tt.byteLength);
      return new Uint8Array(bt).set(new Uint8Array(jt, tt.byteOffset, tt.byteLength)), bt
    }
  },
  41711: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Nt,
      d: () => Bt,
      i: () => Yt,
      f: () => st,
      l: () => mt
    });
    class dt {
      constructor() {
        this.children = []
      }
      isValid(tt) {
        return !0
      }
      process(tt, jt, bt) {
        let dt = "";
        if (this.line) {
          let bt = this.line;
          const qt = jt.processor;
          if (qt) {
            qt.lineProcessor && (bt = qt.lineProcessor(bt, jt.isFragment, jt.processingContext));
            const dt = jt.processor?.attributeKeywordName ?? "attribute",
              Kt = jt.isFragment && jt.processor?.varyingFragmentKeywordName ? jt.processor?.varyingFragmentKeywordName : !jt.isFragment && jt.processor?.varyingVertexKeywordName ? jt.processor?.varyingVertexKeywordName : "varying";
            if (!jt.isFragment && qt.attributeProcessor && this.line.startsWith(dt)) bt = qt.attributeProcessor(this.line, tt, jt.processingContext);
            else if (qt.varyingProcessor && (qt.varyingCheck?.(this.line, jt.isFragment) || !qt.varyingCheck && this.line.startsWith(Kt))) bt = qt.varyingProcessor(this.line, jt.isFragment, tt, jt.processingContext);
            else if (qt.uniformProcessor && qt.uniformRegexp && qt.uniformRegexp.test(this.line)) jt.lookForClosingBracketForUniformBuffer || (bt = qt.uniformProcessor(this.line, jt.isFragment, tt, jt.processingContext));
            else if (qt.uniformBufferProcessor && qt.uniformBufferRegexp && qt.uniformBufferRegexp.test(this.line)) jt.lookForClosingBracketForUniformBuffer || (bt = qt.uniformBufferProcessor(this.line, jt.isFragment, jt.processingContext), jt.lookForClosingBracketForUniformBuffer = !0);
            else if (qt.textureProcessor && qt.textureRegexp && qt.textureRegexp.test(this.line)) bt = qt.textureProcessor(this.line, jt.isFragment, tt, jt.processingContext);
            else if ((qt.uniformProcessor || qt.uniformBufferProcessor) && this.line.startsWith("uniform") && !jt.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? qt.uniformProcessor && (bt = qt.uniformProcessor(this.line, jt.isFragment, tt, jt.processingContext)) : qt.uniformBufferProcessor && (bt = qt.uniformBufferProcessor(this.line, jt.isFragment, jt.processingContext), jt.lookForClosingBracketForUniformBuffer = !0)
            }
            jt.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (jt.lookForClosingBracketForUniformBuffer = !1, qt.endOfUniformBufferProcessor && (bt = qt.endOfUniformBufferProcessor(this.line, jt.isFragment, jt.processingContext)))
          }
          dt += bt + "\n"
        }
        for (const qt of this.children) dt += qt.process(tt, jt, bt);
        return this.additionalDefineKey && (tt[this.additionalDefineKey] = this.additionalDefineValue || "true", bt[this.additionalDefineKey] = tt[this.additionalDefineKey]), dt
      }
    }
    class qt {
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
        for (const jt of tt) {
          if (!jt || "\r" === jt) continue;
          if ("#" === jt[0]) {
            this._lines.push(jt);
            continue
          }
          const tt = jt.trim();
          if (!tt) continue;
          if (tt.startsWith("//")) {
            this._lines.push(jt);
            continue
          }
          const bt = tt.indexOf(";");
          if (-1 === bt) this._lines.push(tt);
          else if (bt === tt.length - 1) tt.length > 1 && this._lines.push(tt);
          else {
            const tt = jt.split(";");
            for (let jt = 0; jt < tt.length; jt++) {
              let bt = tt[jt];
              bt && (bt = bt.trim(), bt && this._lines.push(bt + (jt !== tt.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Kt extends dt {
      process(tt, jt, bt) {
        for (let dt = 0; dt < this.children.length; dt++) {
          const qt = this.children[dt];
          if (qt.isValid(tt)) return qt.process(tt, jt, bt)
        }
        return ""
      }
    }
    class Wt extends dt {
      isValid(tt) {
        return this.testExpression.isTrue(tt)
      }
    }
    class Dt {
      isTrue(tt) {
        return !0
      }
      static postfixToInfix(tt) {
        const jt = [];
        for (const bt of tt)
          if (void 0 === Dt._OperatorPriority[bt]) jt.push(bt);
          else {
            const tt = jt[jt.length - 1],
              dt = jt[jt.length - 2];
            jt.length -= 2, jt.push(`(${dt}${bt}${tt})`)
          } return jt[jt.length - 1]
      }
      static infixToPostfix(tt) {
        const jt = Dt._InfixToPostfixCache.get(tt);
        if (jt) return jt.accessTime = Date.now(), jt.result;
        if (!tt.includes("&&") && !tt.includes("||") && !tt.includes(")") && !tt.includes("(")) return [tt];
        const bt = [];
        let dt = -1;
        const qt = () => {
            Jt = Jt.trim(), "" !== Jt && (bt.push(Jt), Jt = "")
          },
          Kt = tt => {
            dt < Dt._Stack.length - 1 && (Dt._Stack[++dt] = tt)
          },
          Wt = () => Dt._Stack[dt],
          Qt = () => -1 === dt ? "!!INVALID EXPRESSION!!" : Dt._Stack[dt--];
        let Ct = 0,
          Jt = "";
        for (; Ct < tt.length;) {
          const jt = tt.charAt(Ct),
            Vt = Ct < tt.length - 1 ? tt.substring(Ct, 2 + Ct) : "";
          if ("(" === jt) Jt = "", Kt(jt);
          else if (")" === jt) {
            for (qt(); - 1 !== dt && "(" !== Wt();) bt.push(Qt());
            Qt()
          } else if (Dt._OperatorPriority[Vt] > 1) {
            for (qt(); - 1 !== dt && Dt._OperatorPriority[Wt()] >= Dt._OperatorPriority[Vt];) bt.push(Qt());
            Kt(Vt), Ct++
          } else Jt += jt;
          Ct++
        }
        for (qt(); - 1 !== dt;) "(" === Wt() ? Qt() : bt.push(Qt());
        return Dt._InfixToPostfixCache.size >= Dt.InfixToPostfixCacheLimitSize && Dt.ClearCache(), Dt._InfixToPostfixCache.set(tt, {
          result: bt,
          accessTime: Date.now()
        }), bt
      }
      static ClearCache() {
        const tt = Array.from(Dt._InfixToPostfixCache.entries()).sort(((tt, jt) => tt[1].accessTime - jt[1].accessTime));
        for (let jt = 0; jt < Dt.InfixToPostfixCacheCleanupSize; jt++) Dt._InfixToPostfixCache.delete(tt[jt][0])
      }
    }
    Dt.InfixToPostfixCacheLimitSize = 5e4, Dt.InfixToPostfixCacheCleanupSize = 25e3, Dt._InfixToPostfixCache = new Map, Dt._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, Dt._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class Qt extends Dt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = tt, this.not = jt
      }
      isTrue(tt) {
        let jt = void 0 !== tt[this.define];
        return this.not && (jt = !jt), jt
      }
    }
    class Ct extends Dt {
      isTrue(tt) {
        return this.leftOperand.isTrue(tt) || this.rightOperand.isTrue(tt)
      }
    }
    class Jt extends Dt {
      isTrue(tt) {
        return this.leftOperand.isTrue(tt) && this.rightOperand.isTrue(tt)
      }
    }
    class Vt extends Dt {
      constructor(tt, jt, bt) {
        super(), this.define = tt, this.operand = jt, this.testValue = bt
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(tt) {
        let jt = !1;
        const bt = parseInt(void 0 != tt[this.define] ? tt[this.define] : this.define),
          dt = parseInt(void 0 != tt[this.testValue] ? tt[this.testValue] : this.testValue);
        if (isNaN(bt) || isNaN(dt)) return !1;
        switch (this.operand) {
          case ">":
            jt = bt > dt;
            break;
          case "<":
            jt = bt < dt;
            break;
          case "<=":
            jt = bt <= dt;
            break;
          case ">=":
            jt = bt >= dt;
            break;
          case "==":
            jt = bt === dt;
            break;
          case "!=":
            jt = bt !== dt
        }
        return jt
      }
    }
    var pt = bt(41707),
      It = bt(41702);
    const Tt = /defined\s*?\((.+?)\)/g,
      nt = /defined\s*?\[(.+?)\]/g,
      ot = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      rt = /__decl__/,
      it = /light\{X\}.(\w*)/g,
      Rt = /\{X\}/g,
      zt = [],
      lt = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function Bt(tt) {
      tt.processor && tt.processor.initializeShaders && tt.processor.initializeShaders(tt.processingContext)
    }

    function Yt(tt, jt, bt, dt) {
      jt.processor?.preProcessShaderCode && (tt = jt.processor.preProcessShaderCode(tt, jt.isFragment)), st(tt, jt, (tt => {
        jt.processCodeAfterIncludes && (tt = jt.processCodeAfterIncludes(jt.isFragment ? "fragment" : "vertex", tt, jt.defines));
        const qt = function(tt, jt, bt) {
          let dt = function(tt, jt) {
            if (jt.processor?.noPrecision) return tt;
            const bt = jt.shouldUseHighPrecisionShader; - 1 === tt.indexOf("precision highp float") ? tt = bt ? "precision highp float;\n" + tt : "precision mediump float;\n" + tt : bt || (tt = tt.replace("precision highp float", "precision mediump float"));
            return tt
          }(tt, jt);
          if (!jt.processor) return dt;
          if (0 === jt.processor.shaderLanguage && -1 !== dt.indexOf("#version 3") && (dt = dt.replace("#version 300 es", ""), !jt.processor.parseGLES3)) return dt;
          const qt = jt.defines,
            Kt = ct(jt, bt);
          jt.processor.preProcessor && (dt = jt.processor.preProcessor(dt, qt, Kt, jt.isFragment, jt.processingContext));
          const Wt = {};
          dt = Ht(dt, Kt, jt, Wt), jt.processor.postProcessor && (dt = jt.processor.postProcessor(dt, qt, jt.isFragment, jt.processingContext, bt ? {
            drawBuffersExtensionDisabled: !bt.getCaps().drawBuffersExtension
          } : {}, Kt, Wt));
          bt?._features.needShaderCodeInlining && (dt = bt.inlineShaderCode(dt));
          return dt
        }(tt, jt, dt);
        bt(qt, tt)
      }))
    }

    function Nt(tt, jt, bt) {
      return bt.processor && bt.processor.finalizeShaders ? bt.processor.finalizeShaders(tt, jt, bt.processingContext) : {
        vertexCode: tt,
        fragmentCode: jt
      }
    }

    function vt(tt) {
      const jt = /defined\((.+)\)/.exec(tt);
      if (jt && jt.length) return new Qt(jt[1].trim(), "!" === tt[0]);
      const bt = ["==", "!=", ">=", "<=", "<", ">"];
      let dt = "",
        qt = 0;
      for (dt of bt)
        if (qt = tt.indexOf(dt), qt > -1) break;
      if (-1 === qt) return new Qt(tt);
      const Kt = tt.substring(0, qt).trim(),
        Wt = tt.substring(qt + dt.length).trim();
      return new Vt(Kt, dt, Wt)
    }

    function Ot(tt, jt) {
      const bt = new Wt,
        dt = tt.substring(0, jt);
      let qt = tt.substring(jt);
      return qt = qt.substring(0, (qt.indexOf("//") + 1 || qt.length + 1) - 1).trim(), bt.testExpression = "#ifdef" === dt ? new Qt(qt) : "#ifndef" === dt ? new Qt(qt, !0) : function(tt) {
        tt = tt.replace(Tt, "defined[$1]");
        const jt = Dt.infixToPostfix(tt),
          bt = [];
        for (const qt of jt)
          if ("||" !== qt && "&&" !== qt) bt.push(qt);
          else if (bt.length >= 2) {
          let tt = bt[bt.length - 1],
            jt = bt[bt.length - 2];
          bt.length -= 2;
          const dt = "&&" == qt ? new Jt : new Ct;
          "string" === typeof tt && (tt = tt.replace(nt, "defined($1)")), "string" === typeof jt && (jt = jt.replace(nt, "defined($1)")), dt.leftOperand = "string" === typeof jt ? vt(jt) : jt, dt.rightOperand = "string" === typeof tt ? vt(tt) : tt, bt.push(dt)
        }
        let dt = bt[bt.length - 1];
        return "string" === typeof dt && (dt = dt.replace(nt, "defined($1)")), "string" === typeof dt ? vt(dt) : dt
      }(qt), bt
    }

    function St(tt, jt, bt, qt) {
      let Kt;
      for (; Mt(tt, bt, qt);) {
        Kt = tt.currentLine;
        const Wt = Kt.substring(0, 5).toLowerCase();
        if ("#else" === Wt) {
          const bt = new dt;
          return jt.children.push(bt), void Mt(tt, bt, qt)
        }
        if ("#elif" === Wt) {
          const tt = Ot(Kt, 5);
          jt.children.push(tt), bt = tt
        }
      }
    }

    function Mt(tt, jt, bt) {
      for (; tt.canRead;) {
        tt.lineIndex++;
        const qt = tt.currentLine;
        if (qt.indexOf("#") >= 0) {
          const dt = lt.exec(qt);
          if (dt && dt.length) {
            switch (dt[0]) {
              case "#ifdef": {
                const dt = new Kt;
                jt.children.push(dt);
                const Wt = Ot(qt, 6);
                dt.children.push(Wt), St(tt, dt, Wt, bt);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const dt = new Kt;
                jt.children.push(dt);
                const Wt = Ot(qt, 7);
                dt.children.push(Wt), St(tt, dt, Wt, bt);
                break
              }
              case "#if": {
                const dt = new Kt,
                  Wt = Ot(qt, 3);
                jt.children.push(dt), dt.children.push(Wt), St(tt, dt, Wt, bt);
                break
              }
            }
            continue
          }
        }
        const Wt = new dt;
        if (Wt.line = qt, jt.children.push(Wt), "#" === qt[0] && "d" === qt[1]) {
          const tt = qt.replace(";", "").split(" ");
          Wt.additionalDefineKey = tt[1], 3 === tt.length && (Wt.additionalDefineValue = tt[2])
        }
      }
      return !1
    }

    function Ht(tt, jt, bt, Kt) {
      const Wt = new dt,
        Dt = new qt;
      return Dt.lineIndex = -1, Dt.lines = tt.split("\n"), Mt(Dt, Wt, Kt), Wt.process(jt, bt, Kt)
    }

    function ct(tt, jt) {
      const bt = tt.defines,
        dt = {};
      for (const qt of bt) {
        const tt = qt.replace("#define", "").replace(";", "").trim().split(" ");
        dt[tt[0]] = tt.length > 1 ? tt[1] : ""
      }
      return 0 === tt.processor?.shaderLanguage && (dt.GL_ES = "true"), dt.__VERSION__ = tt.version, dt[tt.platformName] = "true", (0, It.k)(dt, jt?.isNDCHalfZRange, jt?.Pqt, jt?.useExactSrgbConversions), dt
    }

    function st(tt, jt, bt) {
      let dt;
      for (zt.length = 0; null !== (dt = ot.exec(tt));) zt.push(dt);
      let qt = [tt],
        Kt = !1;
      for (const Dt of zt) {
        let tt = Dt[1];
        if (-1 !== tt.indexOf("__decl__") && (tt = tt.replace(rt, ""), jt.supportsUniformBuffers && (tt = tt.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), tt += "Declaration"), !jt.includesShadersStore[tt]) {
          const dt = jt.shadersRepository + "ShadersInclude/" + tt + ".fx";
          return void mt.loadFile(dt, (dt => {
            jt.includesShadersStore[tt] = dt, st(qt.join(""), jt, bt)
          }))
        } {
          let bt = jt.includesShadersStore[tt];
          if (Dt[2]) {
            const tt = Dt[3].split(",");
            for (let jt = 0; jt < tt.length; jt += 2) {
              const dt = new RegExp(tt[jt], "g"),
                qt = tt[jt + 1];
              bt = bt.replace(dt, qt)
            }
          }
          if (Dt[4]) {
            const tt = Dt[5];
            if (-1 !== tt.indexOf("..")) {
              const dt = tt.split(".."),
                qt = parseInt(dt[0]);
              let Kt = parseInt(dt[1]),
                Wt = bt.slice(0);
              bt = "", isNaN(Kt) && (Kt = jt.indexParameters[dt[1]]);
              for (let tt = qt; tt < Kt; tt++) jt.supportsUniformBuffers || (Wt = Wt.replace(it, ((tt, jt) => jt + "{X}"))), bt += Wt.replace(Rt, tt.toString()) + "\n"
            } else jt.supportsUniformBuffers || (bt = bt.replace(it, ((tt, jt) => jt + "{X}"))), bt = bt.replace(Rt, tt)
          }
          const dt = [];
          for (const tt of qt) {
            const jt = tt.split(Dt[0]);
            for (let tt = 0; tt < jt.length - 1; tt++) dt.push(jt[tt]), dt.push(bt);
            dt.push(jt[jt.length - 1])
          }
          qt = dt, Kt = Kt || bt.indexOf("#include<") >= 0 || bt.indexOf("#include <") >= 0
        }
      }
      zt.length = 0;
      const Wt = qt.join("");
      Kt ? st(Wt.toString(), jt, bt) : bt(Wt)
    }
    const mt = {
      loadFile: (tt, jt, bt, dt, qt, Kt) => {
        throw (0, pt.m)("FileTools")
      }
    }
  },
  41702: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      g: () => Kt,
      k: () => Dt,
      l: () => Wt,
      o: () => Qt
    });
    var dt = bt(41707);
    const qt = {};

    function Kt(tt, jt) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (jt ? jt + "\n" : "") + tt
    }

    function Wt(tt, jt, bt, Kt, Wt, Dt, Qt) {
      const Ct = Qt || qt.loadFile;
      if (!Ct) throw (0, dt.m)("FileTools");
      return Ct(tt, jt, bt, Kt, Wt, Dt)
    }

    function Dt(tt, jt, bt, dt) {
      if (tt) return jt ? tt.IS_NDC_HALF_ZRANGE = "" : delete tt.IS_NDC_HALF_ZRANGE, bt ? tt.USE_REVERSE_DEPTHBUFFER = "" : delete tt.USE_REVERSE_DEPTHBUFFER, void(dt ? tt.USE_EXACT_SRGB_CONVERSIONS = "" : delete tt.USE_EXACT_SRGB_CONVERSIONS);
      {
        let tt = "";
        return jt && (tt += "#define IS_NDC_HALF_ZRANGE"), bt && (tt && (tt += "\n"), tt += "#define USE_REVERSE_DEPTHBUFFER"), dt && (tt && (tt += "\n"), tt += "#define USE_EXACT_SRGB_CONVERSIONS"), tt
      }
    }

    function Qt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        dt = arguments.length > 3 ? arguments[3] : void 0;
      switch (tt) {
        case 3: {
          const tt = new Int8Array(jt);
          return dt && tt.set(new Int8Array(dt)), tt
        }
        case 0: {
          const tt = new Uint8Array(jt);
          return dt && tt.set(new Uint8Array(dt)), tt
        }
        case 4: {
          const tt = "number" !== typeof jt ? new Int16Array(jt) : new Int16Array(bt ? jt / 2 : jt);
          return dt && tt.set(new Int16Array(dt)), tt
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const tt = "number" !== typeof jt ? new Uint16Array(jt) : new Uint16Array(bt ? jt / 2 : jt);
          return dt && tt.set(new Uint16Array(dt)), tt
        }
        case 6: {
          const tt = "number" !== typeof jt ? new Int32Array(jt) : new Int32Array(bt ? jt / 4 : jt);
          return dt && tt.set(new Int32Array(dt)), tt
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const tt = "number" !== typeof jt ? new Uint32Array(jt) : new Uint32Array(bt ? jt / 4 : jt);
          return dt && tt.set(new Uint32Array(dt)), tt
        }
        case 1: {
          const tt = "number" !== typeof jt ? new Float32Array(jt) : new Float32Array(bt ? jt / 4 : jt);
          return dt && tt.set(new Float32Array(dt)), tt
        }
      }
      const qt = new Uint8Array(jt);
      return dt && qt.set(new Uint8Array(dt)), qt
    }
  },
  41707: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      f: () => Jt,
      j: () => Qt,
      m: () => qt
    });
    const dt = {};

    function qt(tt) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !dt[tt]) return dt[tt] = !0, `${tt} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Kt = {};
    let Wt = !1,
      Dt = 0;

    function Qt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dt = function() {
        if ((bt || Wt) && 0 === Dt) {
          const bt = `${tt}.${jt}`;
          Kt[bt] || (Kt[bt] = !0, console.warn(`[Babylon.js] ${bt}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return dt.__isSideEffectStub = !0, dt
    }

    function Ct(tt) {
      return !!tt && !tt.__isSideEffectStub
    }

    function Jt(tt, jt) {
      return {
        get() {},
        set(tt) {
          Object.defineProperty(this, jt, {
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
  41688: (tt, jt, bt) => {
    function dt() {
      return "undefined" !== typeof window
    }

    function qt() {
      return "undefined" !== typeof navigator
    }

    function Kt() {
      return "undefined" !== typeof document
    }

    function Wt(tt) {
      let jt = "",
        bt = tt.firstChild;
      for (; bt;) 3 === bt.nodeType && (jt += bt.textContent), bt = bt.nextSibling;
      return jt
    }
    bt.d(jt, {
      e: () => Wt,
      f: () => Kt,
      j: () => qt,
      k: () => dt
    })
  },
  41857: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      e: () => qt,
      i: () => Kt
    });
    class dt extends Error {}
    dt._setPrototypeOf = Object.setPrototypeOf || ((tt, jt) => (tt.__proto__ = jt, tt));
    const qt = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Kt extends dt {
      constructor(tt, jt, bt) {
        super(tt), this.errorCode = jt, this.innerError = bt, this.name = "RuntimeError", dt._setPrototypeOf(this, Kt.prototype)
      }
    }
  },
  41846: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => ct,
      g: () => Rt,
      h: () => Ot,
      l: () => Mt,
      p: () => Nt,
      q: () => Bt,
      r: () => Yt,
      v: () => Gt,
      z: () => vt,
      A: () => zt
    });
    var dt = bt(41849),
      qt = bt(41688),
      Kt = bt(38578);
    class Wt {}
    Wt.FilesToLoad = {};
    var Dt = bt(41857),
      Qt = bt(41865),
      Ct = bt(38570),
      Jt = bt(41702),
      Vt = bt(41711),
      pt = bt(40187),
      It = bt(41713),
      Tt = bt(41873);
    const nt = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class ot extends Dt.i {
      constructor(tt, jt) {
        super(tt, Dt.e.LoadFileError), this.name = "LoadFileError", Dt.d._setPrototypeOf(this, ot.prototype), jt instanceof dt.b ? this.request = jt : this.file = jt
      }
    }
    class rt extends Dt.i {
      constructor(tt, jt) {
        super(tt, Dt.e.RequestFileError), this.request = jt, this.name = "RequestFileError", Dt.d._setPrototypeOf(this, rt.prototype)
      }
    }
    class it extends Dt.i {
      constructor(tt, jt) {
        super(tt, Dt.e.ReadFileError), this.file = jt, this.name = "ReadFileError", Dt.d._setPrototypeOf(this, it.prototype)
      }
    }
    const Rt = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (bt, dt, qt) => 0 !== dt.status || qt >= tt || -1 !== bt.indexOf("file:") ? -1 : Math.pow(2, qt) * jt
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: tt => tt,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: tt => tt,
        CleanUrl: tt => tt = tt.replace(/#/gm, "%23")
      },
      zt = (tt, jt) => {
        if ((!tt || 0 !== tt.indexOf("data:")) && Rt.CorsBehavior)
          if ("string" === typeof Rt.CorsBehavior || Rt.CorsBehavior instanceof String) jt.crossOrigin = Rt.CorsBehavior;
          else {
            const bt = Rt.CorsBehavior(tt);
            bt && (jt.crossOrigin = bt)
          }
      },
      lt = {
        getRequiredSize: null
      },
      Bt = function(tt, jt, bt, qt) {
        let Kt, Dt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          Jt = arguments.length > 5 ? arguments[5] : void 0,
          Vt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Ct.d.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Vt?._features.forceBitmapOverHTMLImageElement) return bt("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Vt?._features.forceBitmapOverHTMLImageElement && "string" !== typeof tt && "undefined" !== typeof Blob) {
          let dt;
          if (tt instanceof Blob) dt = tt;
          else {
            const jt = tt instanceof ArrayBuffer ? tt : (0, Tt.j)(tt);
            dt = new Blob([jt], {
              type: Dt
            })
          }
          return Vt.createImageBitmap(dt, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Jt
          }).then(jt).catch((jt => {
            bt && bt("Error while trying to load image: " + tt, jt)
          })), null
        }
        let pt = !1;
        if (tt instanceof ArrayBuffer || ArrayBuffer.isView(tt))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let jt;
            jt = tt instanceof ArrayBuffer ? tt : (0, Tt.j)(tt), Kt = URL.createObjectURL(new Blob([jt], {
              type: Dt
            })), pt = !0
          } else Kt = `data:${Dt};base64,` + (0, Qt.h)(tt);
        else tt instanceof Blob ? (Kt = URL.createObjectURL(tt), pt = !0) : (Kt = Rt.CleanUrl(tt), Kt = Rt.PreprocessUrl(Kt));
        const It = jt => {
          if (bt) {
            const dt = Kt || tt.toString();
            bt(`Error while trying to load image: ${0===dt.indexOf("http")||dt.length<=128?dt:dt.slice(0,128)+"..."}`, jt)
          }
        };
        if (Vt?._features.forceBitmapOverHTMLImageElement) return Nt(Kt, (dt => {
          Vt.createImageBitmap(new Blob([dt], {
            type: Dt
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Jt
          }).then((tt => {
            jt(tt), pt && URL.revokeObjectURL(Kt)
          })).catch((jt => {
            bt && bt("Error while trying to load image: " + tt, jt)
          }))
        }), void 0, qt || void 0, !0, ((tt, jt) => {
          It(jt)
        })), null;
        const nt = new Image;
        if (lt.getRequiredSize) {
          const jt = lt.getRequiredSize(tt);
          jt.width && (nt.width = jt.width), jt.height && (nt.height = jt.height)
        }
        zt(Kt, nt);
        const ot = [],
          rt = () => {
            for (const tt of ot) tt.target.removeEventListener(tt.name, tt.handler);
            ot.length = 0
          };
        ot.push({
          target: nt,
          name: "load",
          handler: () => {
            rt(), jt(nt), pt && nt.src && URL.revokeObjectURL(nt.src)
          }
        }), ot.push({
          target: nt,
          name: "error",
          handler: tt => {
            rt(), It(tt), pt && nt.src && URL.revokeObjectURL(nt.src)
          }
        }), ot.push({
          target: document,
          name: "securitypolicyviolation",
          handler: tt => {
            if (tt.blockedURI !== nt.src || "KJ" === tt.disposition) return;
            rt();
            const jt = new Error(`CSP violation of policy ${tt.effectiveDirective} ${tt.blockedURI}. Current policy is ${tt.originalPolicy}`);
            Ct.d.UseFallbackTexture = !1, It(jt), pt && nt.src && URL.revokeObjectURL(nt.src), nt.src = ""
          }
        }), (() => {
          for (const tt of ot) tt.target.addEventListener(tt.name, tt.handler)
        })();
        const it = "blob:" === Kt.substring(0, 5),
          Bt = "data:" === Kt.substring(0, 5),
          Yt = () => {
            it || Bt || !dt.b.IsCustomRequestAvailable ? nt.src = Kt : Nt(Kt, ((tt, jt, bt) => {
              const dt = new Blob([tt], {
                  type: !Dt && bt ? bt : Dt
                }),
                qt = URL.createObjectURL(dt);
              pt = !0, nt.src = qt
            }), void 0, qt || void 0, !0, ((tt, jt) => {
              It(jt)
            }))
          },
          vt = () => {
            qt && qt.loadImage(Kt, nt)
          };
        if (!it && !Bt && qt && qt.enableTexturesOffline) qt.open(vt, Yt);
        else {
          if (-1 !== Kt.indexOf("file:")) {
            const tt = decodeURIComponent(Kt.substring(5).toLowerCase());
            if (Wt.FilesToLoad[tt] && "undefined" !== typeof URL) {
              try {
                let jt;
                try {
                  jt = URL.createObjectURL(Wt.FilesToLoad[tt])
                } catch (Ot) {
                  jt = URL.createObjectURL(Wt.FilesToLoad[tt])
                }
                nt.src = jt, pt = !0
              } catch (St) {
                nt.src = ""
              }
              return nt
            }
          }
          Yt()
        }
        return nt
      },
      Yt = (tt, jt, bt, dt, qt) => {
        const Wt = new FileReader,
          Dt = {
            onCompleteObservable: new Kt.d,
            abort: () => Wt.abort()
          };
        return Wt.onloadend = () => Dt.onCompleteObservable.notifyObservers(Dt), qt && (Wt.onerror = () => {
          qt(new it(`Unable to read ${tt.name}`, tt))
        }), Wt.onload = tt => {
          jt(tt.target.result)
        }, bt && (Wt.onprogress = bt), dt ? Wt.readAsArrayBuffer(tt) : Wt.readAsText(tt), Dt
      },
      Nt = (tt, jt, bt, dt, qt, Qt, Ct) => {
        if (tt.name) return Yt(tt, jt, bt, qt, Qt ? tt => {
          Qt(void 0, tt)
        } : void 0);
        const Jt = tt;
        if (-1 !== Jt.indexOf("file:")) {
          let tt = decodeURIComponent(Jt.substring(5).toLowerCase());
          0 === tt.indexOf("./") && (tt = tt.substring(2));
          const dt = Wt.FilesToLoad[tt];
          if (dt) return Yt(dt, jt, bt, qt, Qt ? tt => Qt(void 0, new ot(tt.message, tt.file)) : void 0)
        }
        const {
          match: Vt,
          type: Tt
        } = Ht(Jt);
        if (Vt) {
          const tt = {
            onCompleteObservable: new Kt.d,
            abort: () => () => {}
          };
          try {
            const tt = qt ? ct(Jt) : st(Jt);
            jt(tt, void 0, Tt)
          } catch (Dt) {
            Qt ? Qt(void 0, Dt) : pt.d.Error(Dt.message || "Failed to parse the Data URL")
          }
          return It.e.SetImmediate((() => {
            tt.onCompleteObservable.notifyObservers(tt)
          })), tt
        }
        return vt(Jt, ((tt, bt) => {
          jt(tt, bt?.responseURL, bt?.getResponseHeader("content-type"))
        }), bt, dt, qt, Qt ? tt => {
          Qt(tt.request, new ot(tt.message, tt.request))
        } : void 0, Ct)
      },
      vt = (tt, jt, bt, Wt, Dt, Qt, Jt) => {
        null !== Wt && (Wt ?? (Wt = Ct.d.LastCreatedScene?.offlineProvider)), tt = Rt.CleanUrl(tt), tt = Rt.PreprocessUrl(tt);
        const Vt = Rt.BaseUrl + tt;
        let It = !1;
        const Tt = {
            onCompleteObservable: new Kt.d,
            abort: () => It = !0
          },
          nt = () => {
            let tt, Kt = new dt.b,
              Wt = null;
            const Ct = () => {
              Kt && (bt && Kt.removeEventListener("progress", bt), tt && Kt.removeEventListener("readystatechange", tt), Kt.removeEventListener("loadend", nt))
            };
            let nt = () => {
              Ct(), Tt.onCompleteObservable.notifyObservers(Tt), Tt.onCompleteObservable.clear(), bt = void 0, tt = null, nt = null, Qt = void 0, Jt = void 0, jt = void 0
            };
            Tt.abort = () => {
              It = !0, nt && nt(), Kt && Kt.readyState !== (XMLHttpRequest.DONE || 4) && Kt.abort(), null !== Wt && (clearTimeout(Wt), Wt = null), Kt = null
            };
            const ot = tt => {
                const jt = tt.message || "Unknown error";
                Qt && Kt ? Qt(new rt(jt, Kt)) : pt.d.Error(jt)
              },
              it = pt => {
                if (Kt) {
                  if (Kt.open("GET", Vt), Jt) try {
                    Jt(Kt)
                  } catch (Tt) {
                    return void ot(Tt)
                  }
                  Dt && (Kt.responseType = "arraybuffer"), bt && Kt.addEventListener("progress", bt), nt && Kt.addEventListener("loadend", nt), tt = () => {
                    if (!It && Kt && Kt.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (tt && Kt.removeEventListener("readystatechange", tt), Kt.status >= 200 && Kt.status < 300 || 0 === Kt.status && (!(0, qt.k)() || St())) {
                        const tt = Dt ? Kt.response : Kt.responseText;
                        if (null !== tt) {
                          try {
                            jt && jt(tt, Kt)
                          } catch (Tt) {
                            ot(Tt)
                          }
                          return
                        }
                      }
                      const bt = Rt.DefaultRetryStrategy;
                      if (bt) {
                        const tt = bt(Vt, Kt, pt);
                        if (-1 !== tt) return Ct(), Kt = new dt.b, void(Wt = setTimeout((() => it(pt + 1)), tt))
                      }
                      const Jt = new rt("Error status: " + Kt.status + " " + Kt.statusText + " - Unable to load " + Vt, Kt);
                      Qt && Qt(Jt)
                    }
                  }, Kt.addEventListener("readystatechange", tt), Kt.send()
                }
              };
            it(0)
          };
        if (Wt && Wt.enableSceneOffline && !tt.startsWith("blob:")) {
          const dt = tt => {
              tt && tt.status > 400 ? Qt && Qt(tt) : nt()
            },
            qt = () => {
              Wt && Wt.loadFile(Rt.BaseUrl + tt, (tt => {
                !It && jt && jt(tt), Tt.onCompleteObservable.notifyObservers(Tt)
              }), bt ? tt => {
                !It && bt && bt(tt)
              } : void 0, dt, Dt)
            };
          Wt.open(qt, dt)
        } else nt();
        return Tt
      },
      Ot = tt => {
        const {
          match: jt,
          type: bt
        } = Ht(tt);
        if (jt) return bt || void 0;
        const dt = tt.lastIndexOf(".");
        switch (tt.substring(dt + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "iG":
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
      St = () => "undefined" !== typeof location && "file:" === location.protocol,
      Mt = tt => nt.test(tt),
      Ht = tt => {
        const jt = nt.exec(tt);
        if (null === jt || 0 === jt.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: jt[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function ct(tt) {
      return (0, Qt.b)(tt.split(",")[1])
    }
    const st = tt => (0, Qt.d)(tt.split(",")[1]);
    let mt;
    const et = (tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) => {
      mt = {
        DecodeBase64UrlToBinary: tt,
        DecodeBase64UrlToString: jt,
        DefaultRetryStrategy: bt.DefaultRetryStrategy,
        BaseUrl: bt.BaseUrl,
        CorsBehavior: bt.CorsBehavior,
        PreprocessUrl: bt.PreprocessUrl,
        IsBase64DataUrl: dt,
        IsFileURL: qt,
        LoadFile: Kt,
        LoadImage: Wt,
        ReadFile: Dt,
        RequestFile: Qt,
        SetCorsBehavior: Ct
      }, Object.defineProperty(mt, "DefaultRetryStrategy", {
        get: function() {
          return bt.DefaultRetryStrategy
        },
        set: function(tt) {
          bt.DefaultRetryStrategy = tt
        }
      }), Object.defineProperty(mt, "BaseUrl", {
        get: function() {
          return bt.BaseUrl
        },
        set: function(tt) {
          bt.BaseUrl = tt
        }
      }), Object.defineProperty(mt, "PreprocessUrl", {
        get: function() {
          return bt.PreprocessUrl
        },
        set: function(tt) {
          bt.PreprocessUrl = tt
        }
      }), Object.defineProperty(mt, "CorsBehavior", {
        get: function() {
          return bt.CorsBehavior
        },
        set: function(tt) {
          bt.CorsBehavior = tt
        }
      })
    };
    let Ut = !1;

    function Gt() {
      Ut || (Ut = !0, et(ct, st, Rt, Mt, St, Nt, Bt, Yt, vt, zt), Jt.e.loadFile = Nt, Jt.e.loadImage = Bt, Vt.l.loadFile = Nt)
    }
  },
  41882: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      f: () => Kt,
      g: () => Wt
    });
    let dt = null;

    function qt() {
      if (dt) return dt;
      const tt = new ArrayBuffer(4),
        jt = new Float32Array(tt),
        bt = new Uint32Array(tt),
        qt = new Uint32Array(512),
        Kt = new Uint32Array(512);
      for (let dt = 0; dt < 256; ++dt) {
        const tt = dt - 127;
        tt < -24 ? (qt[dt] = 0, qt[256 | dt] = 32768, Kt[dt] = 24, Kt[256 | dt] = 24) : tt < -14 ? (qt[dt] = 1024 >> -tt - 14, qt[256 | dt] = 1024 >> -tt - 14 | 32768, Kt[dt] = -tt - 1, Kt[256 | dt] = -tt - 1) : tt <= 15 ? (qt[dt] = tt + 15 << 10, qt[256 | dt] = tt + 15 << 10 | 32768, Kt[dt] = 13, Kt[256 | dt] = 13) : tt < 128 ? (qt[dt] = 31744, qt[256 | dt] = 64512, Kt[dt] = 24, Kt[256 | dt] = 24) : (qt[dt] = 31744, qt[256 | dt] = 64512, Kt[dt] = 13, Kt[256 | dt] = 13)
      }
      const Wt = new Uint32Array(2048),
        Dt = new Uint32Array(64),
        Qt = new Uint32Array(64);
      for (let dt = 1; dt < 1024; ++dt) {
        let tt = dt << 13,
          jt = 0;
        for (; 0 === (8388608 & tt);) tt <<= 1, jt -= 8388608;
        tt &= -8388609, jt += 947912704, Wt[dt] = tt | jt
      }
      for (let dt = 1024; dt < 2048; ++dt) Wt[dt] = 939524096 + (dt - 1024 << 13);
      for (let dt = 1; dt < 31; ++dt) Dt[dt] = dt << 23;
      Dt[31] = 1199570944, Dt[32] = 2147483648;
      for (let dt = 33; dt < 63; ++dt) Dt[dt] = 2147483648 + (dt - 32 << 23);
      Dt[63] = 3347054592;
      for (let dt = 1; dt < 64; ++dt) 32 !== dt && (Qt[dt] = 1024);
      return dt = {
        floatView: jt,
        uint32View: bt,
        baseTable: qt,
        shiftTable: Kt,
        mantissaTable: Wt,
        exponentTable: Dt,
        offsetTable: Qt
      }, dt
    }
    const Kt = 65504;

    function Wt(tt) {
      const jt = qt();
      jt.floatView[0] = tt;
      const bt = jt.uint32View[0],
        dt = bt >> 23 & 511;
      return jt.baseTable[dt] + ((8388607 & bt) >> jt.shiftTable[dt])
    }

    function Dt(tt) {
      const jt = qt();
      return jt.uint32View[0] = jt.mantissaTable[jt.offsetTable[tt >> 10] + (1023 & tt)] + jt.exponentTable[tt >> 10], jt.floatView[0]
    }
  },
  41865: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      d: () => qt,
      h: () => dt
    });
    const dt = tt => {
        const jt = ArrayBuffer.isView(tt) ? new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength) : new Uint8Array(tt);
        return "function" === typeof jt.toBase64 ? jt.toBase64() : function(tt) {
          const jt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let bt, dt, qt, Kt, Wt, Dt, Qt, Ct = "",
            Jt = 0;
          for (; Jt < tt.length;) bt = tt[Jt++], dt = Jt < tt.length ? tt[Jt++] : Number.NaN, qt = Jt < tt.length ? tt[Jt++] : Number.NaN, Kt = bt >> 2, Wt = (3 & bt) << 4 | dt >> 4, Dt = (15 & dt) << 2 | qt >> 6, Qt = 63 & qt, isNaN(dt) ? Dt = Qt = 64 : isNaN(qt) && (Qt = 64), Ct += jt.charAt(Kt) + jt.charAt(Wt) + jt.charAt(Dt) + jt.charAt(Qt);
          return Ct
        }(jt)
      },
      qt = tt => atob(tt),
      Kt = tt => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(tt).buffer : function(tt) {
        const jt = qt(tt),
          bt = jt.length,
          dt = new Uint8Array(new ArrayBuffer(bt));
        for (let qt = 0; qt < bt; qt++) dt[qt] = jt.charCodeAt(qt);
        return dt.buffer
      }(tt)
  },
  41713: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      g: () => Wt
    });
    let dt = [];
    class qt {
      static SetImmediate(tt) {
        0 === dt.length && setTimeout((() => {
          const tt = dt;
          dt = [];
          for (const jt of tt) jt()
        }), 1), dt.push(tt)
      }
    }

    function Kt(tt, jt, bt) {
      try {
        if (tt()) return jt(), !0
      } catch (dt) {
        return bt?.(dt), !0
      }
      return !1
    }
    const Wt = function(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Wt = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Kt(tt, jt, bt)) return null;
      const Dt = setInterval((() => {
        Kt(tt, jt, bt) ? clearInterval(Dt) : (qt -= dt, qt < 0 && (clearInterval(Dt), bt?.(new Error("Operation timed out after maximum retries. " + (Wt || "")), !0)))
      }), dt);
      return () => clearInterval(Dt)
    }
  },
  41849: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(dt.CustomRequestHeaders).length > 0 || dt.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(tt) {
        return tt = (tt = tt.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(tt) {
        return dt.SkipRequestModificationForBabylonCDN && (tt.includes("preview.babylonjs.com") || tt.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(tt) {
        const jt = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (dt._ShouldSkipRequestModifications(tt)) return {
          url: tt,
          headers: jt
        };
        for (const qt in dt.CustomRequestHeaders) {
          const tt = dt.CustomRequestHeaders[qt];
          tt && (jt[qt] = tt)
        }
        const bt = {
          setRequestHeader: (tt, bt) => {
            jt[tt] = bt
          }
        };
        for (const qt of dt.CustomRequestModifiers) {
          if (dt._ShouldSkipRequestModifications(tt)) break;
          const jt = qt(bt, tt);
          "string" === typeof jt && (tt = jt)
        }
        return {
          url: tt,
          headers: jt
        }
      }
      static async FetchAsync(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bt = jt.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: qt,
            headers: Kt
          } = dt._CollectCustomizations(dt._CleanUrl(tt), jt.headers ?? {});
          return await fetch(qt, {
            method: bt,
            headers: Kt,
            body: jt.body ?? void 0
          })
        }
        return await new Promise(((qt, Kt) => {
          const Wt = new dt;
          Wt.responseType = "arraybuffer", Wt.addEventListener("readystatechange", (() => {
            if (4 === Wt.readyState)
              if (Wt.status >= 200 && Wt.status < 300) {
                const tt = "undefined" !== typeof Headers ? new Headers : void 0,
                  jt = Wt.getResponseHeader("Content-Type");
                jt && tt && tt.set("Content-Type", jt), "undefined" !== typeof Response ? qt(new Response(Wt.response, {
                  status: Wt.status,
                  statusText: Wt.statusText,
                  headers: tt
                })) : qt({
                  ok: !0,
                  status: Wt.status,
                  statusText: Wt.statusText,
                  headers: {
                    get: tt => Wt.getResponseHeader(tt)
                  },
                  arrayBuffer: async () => await Promise.resolve(Wt.response)
                })
              } else Kt(new Error(`HTTP ${Wt.status} loading '${Wt.requestURL}': ${Wt.statusText}`))
          })), Wt.open(bt, tt, jt.headers), Wt.send(jt.body ?? null)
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
      addEventListener(tt, jt, bt) {
        this._xhr.addEventListener(tt, jt, bt)
      }
      removeEventListener(tt, jt, bt) {
        this._xhr.removeEventListener(tt, jt, bt)
      }
      abort() {
        this._xhr.abort()
      }
      send(tt) {
        this._xhr.send(tt)
      }
      open(tt, jt, bt) {
        const {
          url: qt,
          headers: Kt
        } = dt._CollectCustomizations(jt, bt);
        this._requestURL = dt._CleanUrl(qt), this._xhr.open(tt, this._requestURL, !0);
        for (const dt in Kt) this._xhr.setRequestHeader(dt, Kt[dt])
      }
      setRequestHeader(tt, jt) {
        this._xhr.setRequestHeader(tt, jt)
      }
      getResponseHeader(tt) {
        return this._xhr.getResponseHeader(tt)
      }
    }
    dt.CustomRequestHeaders = {}, dt.CustomRequestModifiers = new Array, dt.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);