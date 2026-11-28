export const id = 290;
export const ids = [290];
export const modules = {
  42014: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => SJ,
      d: () => hJ,
      g: () => xJ,
      j: () => RJ,
      k: () => FJ,
      l: () => PJ,
      n: () => iJ
    });
    var eJ = cJ(40256),
      sJ = cJ(42016);

    function nJ(JJ, ZJ, cJ, eJ) {
      switch (ZJ) {
        case 5120: {
          let ZJ = JJ.getInt8(cJ);
          return eJ && (ZJ = Math.max(ZJ / 127, -1)), ZJ
        }
        case 5121: {
          let ZJ = JJ.getUint8(cJ);
          return eJ && (ZJ /= 255), ZJ
        }
        case 5122: {
          let ZJ = JJ.getInt16(cJ, !0);
          return eJ && (ZJ = Math.max(ZJ / 32767, -1)), ZJ
        }
        case 5123: {
          let ZJ = JJ.getUint16(cJ, !0);
          return eJ && (ZJ /= 65535), ZJ
        }
        case 5131:
          return (0, sJ.e)(JJ.getUint16(cJ, !0));
        case 5124:
          return JJ.getInt32(cJ, !0);
        case 5125:
          return JJ.getUint32(cJ, !0);
        case 5126:
          return JJ.getFloat32(cJ, !0);
        default:
          throw new Error(`Invalid component type ${ZJ}`)
      }
    }

    function WJ(JJ, ZJ, cJ, eJ, nJ) {
      switch (ZJ) {
        case 5120:
          eJ && (nJ = Math.round(127 * nJ)), JJ.setInt8(cJ, nJ);
          break;
        case 5121:
          eJ && (nJ = Math.round(255 * nJ)), JJ.setUint8(cJ, nJ);
          break;
        case 5122:
          eJ && (nJ = Math.round(32767 * nJ)), JJ.setInt16(cJ, nJ, !0);
          break;
        case 5123:
          eJ && (nJ = Math.round(65535 * nJ)), JJ.setUint16(cJ, nJ, !0);
          break;
        case 5131:
          JJ.setUint16(cJ, (0, sJ.i)(nJ), !0);
          break;
        case 5124:
          JJ.setInt32(cJ, nJ, !0);
          break;
        case 5125:
          JJ.setUint32(cJ, nJ, !0);
          break;
        case 5126:
          JJ.setFloat32(cJ, nJ, !0);
          break;
        default:
          throw new Error(`Invalid component type ${ZJ}`)
      }
    }

    function PJ(JJ) {
      switch (JJ) {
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
          throw new Error(`Invalid type '${JJ}'`)
      }
    }

    function xJ(JJ, ZJ, cJ, eJ, sJ, xJ, FJ, iJ) {
      const hJ = new Array(eJ),
        SJ = new Array(eJ);
      if (JJ instanceof Array) {
        let sJ = ZJ / 4;
        const nJ = cJ / 4;
        for (let ZJ = 0; ZJ < xJ; ZJ += eJ) {
          for (let ZJ = 0; ZJ < eJ; ZJ++) hJ[ZJ] = SJ[ZJ] = JJ[sJ + ZJ];
          iJ(SJ, ZJ);
          for (let ZJ = 0; ZJ < eJ; ZJ++) hJ[ZJ] !== SJ[ZJ] && (JJ[sJ + ZJ] = SJ[ZJ]);
          sJ += nJ
        }
      } else {
        const RJ = ArrayBuffer.isView(JJ) ? new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength) : new DataView(JJ),
          CJ = PJ(sJ);
        for (let JJ = 0; JJ < xJ; JJ += eJ) {
          for (let JJ = 0, cJ = ZJ; JJ < eJ; JJ++, cJ += CJ) hJ[JJ] = SJ[JJ] = nJ(RJ, sJ, cJ, FJ);
          iJ(SJ, JJ);
          for (let JJ = 0, cJ = ZJ; JJ < eJ; JJ++, cJ += CJ) hJ[JJ] !== SJ[JJ] && WJ(RJ, sJ, cJ, FJ, SJ[JJ]);
          ZJ += cJ
        }
      }
    }

    function FJ(JJ, ZJ, cJ, sJ, nJ, WJ, FJ, iJ) {
      const hJ = ZJ * PJ(cJ),
        SJ = FJ * ZJ;
      if (5126 !== cJ || nJ !== hJ) {
        const eJ = new Float32Array(SJ);
        return xJ(JJ, sJ, nJ, ZJ, cJ, SJ, WJ, ((JJ, cJ) => {
          for (let sJ = 0; sJ < ZJ; sJ++) eJ[cJ + sJ] = JJ[sJ]
        })), eJ
      }
      if (!(JJ instanceof Array || JJ instanceof Float32Array) || 0 !== sJ || JJ.length !== SJ) {
        if (JJ instanceof Array) {
          const ZJ = sJ / 4;
          return JJ.slice(ZJ, ZJ + SJ)
        }
        if (ArrayBuffer.isView(JJ)) {
          const ZJ = JJ.byteOffset + sJ;
          return 0 !== (3 & ZJ) && (eJ.b.Warn("Float array must be aligned to 4-bytes border"), iJ = !0), iJ ? new Float32Array(JJ.buffer.slice(ZJ, ZJ + SJ * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(JJ.buffer, ZJ, SJ)
        }
        return new Float32Array(JJ, sJ, SJ)
      }
      return iJ ? JJ.slice() : JJ
    }

    function iJ(JJ, ZJ, cJ, sJ, nJ, WJ, FJ) {
      const iJ = PJ(cJ),
        hJ = function(JJ) {
          switch (JJ) {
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
              throw new Error(`Invalid component type '${JJ}'`)
          }
        }(cJ),
        SJ = WJ * ZJ;
      if (Array.isArray(JJ)) {
        if (0 !== (3 & sJ) || 0 !== (3 & nJ)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const eJ = sJ / 4,
          PJ = nJ / 4;
        if (eJ + (WJ - 1) * PJ + ZJ > JJ.length) throw new Error("Last accessed index is out of bounds.");
        if (PJ < ZJ) throw new Error("Data stride cannot be smaller than the component size.");
        if (PJ !== ZJ) {
          const eJ = new hJ(SJ);
          return xJ(JJ, sJ, nJ, ZJ, cJ, SJ, !1, ((JJ, cJ) => {
            for (let sJ = 0; sJ < ZJ; sJ++) eJ[cJ + sJ] = JJ[sJ]
          })), eJ
        }
        return new hJ(JJ.slice(eJ, eJ + SJ))
      }
      let RJ, CJ = sJ;
      ArrayBuffer.isView(JJ) ? (RJ = JJ.buffer, CJ += JJ.byteOffset) : RJ = JJ;
      if (CJ + (WJ - 1) * nJ + ZJ * iJ > RJ.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const tJ = ZJ * iJ;
      if (nJ < tJ) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (nJ !== tJ) {
        const JJ = new hJ(SJ),
          cJ = new Uint8Array(RJ, CJ),
          eJ = new Uint8Array(JJ.buffer),
          sJ = ZJ * iJ;
        for (let ZJ = 0, PJ = 0, xJ = 0; ZJ < WJ; ZJ++, PJ += nJ, xJ += sJ) eJ.set(cJ.subarray(PJ, PJ + sJ), xJ);
        return JJ
      }
      return 1 !== iJ && 0 !== (CJ & iJ - 1) && (eJ.b.Warn("Array must be aligned to border of element size. Data will be copied."), FJ = !0), FJ ? new hJ(RJ.slice(CJ, CJ + SJ * iJ)) : new hJ(RJ, CJ, SJ)
    }

    function hJ(JJ, ZJ, cJ, sJ, nJ, WJ, FJ, iJ) {
      const hJ = ZJ * PJ(cJ),
        SJ = FJ * ZJ;
      if (iJ.length !== SJ) throw new Error("Output length is not valid");
      if (5126 === cJ && nJ === hJ)
        if (JJ instanceof Array) {
          const ZJ = sJ / 4;
          iJ.set(JJ, ZJ)
        } else if (ArrayBuffer.isView(JJ)) {
        const ZJ = JJ.byteOffset + sJ;
        if (0 !== (3 & ZJ)) return eJ.b.Warn("Float array must be aligned to 4-bytes border"), void iJ.set(new Float32Array(JJ.buffer.slice(ZJ, ZJ + SJ * Float32Array.BYTES_PER_ELEMENT)));
        const cJ = new Float32Array(JJ.buffer, ZJ, SJ);
        iJ.set(cJ)
      } else {
        const ZJ = new Float32Array(JJ, sJ, SJ);
        iJ.set(ZJ)
      } else xJ(JJ, sJ, nJ, ZJ, cJ, SJ, WJ, ((JJ, cJ) => {
        for (let eJ = 0; eJ < ZJ; eJ++) iJ[cJ + eJ] = JJ[eJ]
      }))
    }

    function SJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(JJ)) {
        for (let sJ = 0; sJ < ZJ; sJ++)
          if (JJ[cJ + sJ] - eJ > 65535) return !0;
        return !1
      }
      return 4 === JJ.BYTES_PER_ELEMENT
    }

    function RJ(JJ) {
      const ZJ = JJ.buffer;
      if (ZJ instanceof ArrayBuffer) return JJ;
      const cJ = new ArrayBuffer(JJ.byteLength);
      return new Uint8Array(cJ).set(new Uint8Array(ZJ, JJ.byteOffset, JJ.byteLength)), cJ
    }
  },
  41843: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => bJ,
      h: () => LJ,
      n: () => AJ,
      k: () => VJ,
      r: () => GJ
    });
    class eJ {
      constructor() {
        this.children = []
      }
      isValid(JJ) {
        return !0
      }
      process(JJ, ZJ, cJ) {
        let eJ = "";
        if (this.line) {
          let cJ = this.line;
          const sJ = ZJ.processor;
          if (sJ) {
            sJ.lineProcessor && (cJ = sJ.lineProcessor(cJ, ZJ.isFragment, ZJ.processingContext));
            const eJ = ZJ.processor?.attributeKeywordName ?? "attribute",
              nJ = ZJ.isFragment && ZJ.processor?.varyingFragmentKeywordName ? ZJ.processor?.varyingFragmentKeywordName : !ZJ.isFragment && ZJ.processor?.varyingVertexKeywordName ? ZJ.processor?.varyingVertexKeywordName : "varying";
            if (!ZJ.isFragment && sJ.attributeProcessor && this.line.startsWith(eJ)) cJ = sJ.attributeProcessor(this.line, JJ, ZJ.processingContext);
            else if (sJ.varyingProcessor && (sJ.varyingCheck?.(this.line, ZJ.isFragment) || !sJ.varyingCheck && this.line.startsWith(nJ))) cJ = sJ.varyingProcessor(this.line, ZJ.isFragment, JJ, ZJ.processingContext);
            else if (sJ.uniformProcessor && sJ.uniformRegexp && sJ.uniformRegexp.test(this.line)) ZJ.lookForClosingBracketForUniformBuffer || (cJ = sJ.uniformProcessor(this.line, ZJ.isFragment, JJ, ZJ.processingContext));
            else if (sJ.uniformBufferProcessor && sJ.uniformBufferRegexp && sJ.uniformBufferRegexp.test(this.line)) ZJ.lookForClosingBracketForUniformBuffer || (cJ = sJ.uniformBufferProcessor(this.line, ZJ.isFragment, ZJ.processingContext), ZJ.lookForClosingBracketForUniformBuffer = !0);
            else if (sJ.textureProcessor && sJ.textureRegexp && sJ.textureRegexp.test(this.line)) cJ = sJ.textureProcessor(this.line, ZJ.isFragment, JJ, ZJ.processingContext);
            else if ((sJ.uniformProcessor || sJ.uniformBufferProcessor) && this.line.startsWith("uniform") && !ZJ.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? sJ.uniformProcessor && (cJ = sJ.uniformProcessor(this.line, ZJ.isFragment, JJ, ZJ.processingContext)) : sJ.uniformBufferProcessor && (cJ = sJ.uniformBufferProcessor(this.line, ZJ.isFragment, ZJ.processingContext), ZJ.lookForClosingBracketForUniformBuffer = !0)
            }
            ZJ.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (ZJ.lookForClosingBracketForUniformBuffer = !1, sJ.endOfUniformBufferProcessor && (cJ = sJ.endOfUniformBufferProcessor(this.line, ZJ.isFragment, ZJ.processingContext)))
          }
          eJ += cJ + "\n"
        }
        for (const sJ of this.children) eJ += sJ.process(JJ, ZJ, cJ);
        return this.additionalDefineKey && (JJ[this.additionalDefineKey] = this.additionalDefineValue || "true", cJ[this.additionalDefineKey] = JJ[this.additionalDefineKey]), eJ
      }
    }
    class sJ {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(JJ) {
        this._lines.length = 0;
        for (const ZJ of JJ) {
          if (!ZJ || "\r" === ZJ) continue;
          if ("#" === ZJ[0]) {
            this._lines.push(ZJ);
            continue
          }
          const JJ = ZJ.trim();
          if (!JJ) continue;
          if (JJ.startsWith("//")) {
            this._lines.push(ZJ);
            continue
          }
          const cJ = JJ.indexOf(";");
          if (-1 === cJ) this._lines.push(JJ);
          else if (cJ === JJ.length - 1) JJ.length > 1 && this._lines.push(JJ);
          else {
            const JJ = ZJ.split(";");
            for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
              let cJ = JJ[ZJ];
              cJ && (cJ = cJ.trim(), cJ && this._lines.push(cJ + (ZJ !== JJ.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class nJ extends eJ {
      process(JJ, ZJ, cJ) {
        for (let eJ = 0; eJ < this.children.length; eJ++) {
          const sJ = this.children[eJ];
          if (sJ.isValid(JJ)) return sJ.process(JJ, ZJ, cJ)
        }
        return ""
      }
    }
    class WJ extends eJ {
      isValid(JJ) {
        return this.testExpression.isTrue(JJ)
      }
    }
    class PJ {
      isTrue(JJ) {
        return !0
      }
      static postfixToInfix(JJ) {
        const ZJ = [];
        for (const cJ of JJ)
          if (void 0 === PJ._OperatorPriority[cJ]) ZJ.push(cJ);
          else {
            const JJ = ZJ[ZJ.length - 1],
              eJ = ZJ[ZJ.length - 2];
            ZJ.length -= 2, ZJ.push(`(${eJ}${cJ}${JJ})`)
          } return ZJ[ZJ.length - 1]
      }
      static infixToPostfix(JJ) {
        const ZJ = PJ._InfixToPostfixCache.get(JJ);
        if (ZJ) return ZJ.accessTime = Date.now(), ZJ.result;
        if (!JJ.includes("&&") && !JJ.includes("||") && !JJ.includes(")") && !JJ.includes("(")) return [JJ];
        const cJ = [];
        let eJ = -1;
        const sJ = () => {
            iJ = iJ.trim(), "" !== iJ && (cJ.push(iJ), iJ = "")
          },
          nJ = JJ => {
            eJ < PJ._Stack.length - 1 && (PJ._Stack[++eJ] = JJ)
          },
          WJ = () => PJ._Stack[eJ],
          xJ = () => -1 === eJ ? "!!INVALID EXPRESSION!!" : PJ._Stack[eJ--];
        let FJ = 0,
          iJ = "";
        for (; FJ < JJ.length;) {
          const ZJ = JJ.charAt(FJ),
            hJ = FJ < JJ.length - 1 ? JJ.substring(FJ, 2 + FJ) : "";
          if ("(" === ZJ) iJ = "", nJ(ZJ);
          else if (")" === ZJ) {
            for (sJ(); - 1 !== eJ && "(" !== WJ();) cJ.push(xJ());
            xJ()
          } else if (PJ._OperatorPriority[hJ] > 1) {
            for (sJ(); - 1 !== eJ && PJ._OperatorPriority[WJ()] >= PJ._OperatorPriority[hJ];) cJ.push(xJ());
            nJ(hJ), FJ++
          } else iJ += ZJ;
          FJ++
        }
        for (sJ(); - 1 !== eJ;) "(" === WJ() ? xJ() : cJ.push(xJ());
        return PJ._InfixToPostfixCache.size >= PJ.InfixToPostfixCacheLimitSize && PJ.ClearCache(), PJ._InfixToPostfixCache.set(JJ, {
          result: cJ,
          accessTime: Date.now()
        }), cJ
      }
      static ClearCache() {
        const JJ = Array.from(PJ._InfixToPostfixCache.entries()).sort(((JJ, ZJ) => JJ[1].accessTime - ZJ[1].accessTime));
        for (let ZJ = 0; ZJ < PJ.InfixToPostfixCacheCleanupSize; ZJ++) PJ._InfixToPostfixCache.delete(JJ[ZJ][0])
      }
    }
    PJ.InfixToPostfixCacheLimitSize = 5e4, PJ.InfixToPostfixCacheCleanupSize = 25e3, PJ._InfixToPostfixCache = new Map, PJ._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, PJ._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class xJ extends PJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = JJ, this.not = ZJ
      }
      isTrue(JJ) {
        let ZJ = void 0 !== JJ[this.define];
        return this.not && (ZJ = !ZJ), ZJ
      }
    }
    class FJ extends PJ {
      isTrue(JJ) {
        return this.leftOperand.isTrue(JJ) || this.rightOperand.isTrue(JJ)
      }
    }
    class iJ extends PJ {
      isTrue(JJ) {
        return this.leftOperand.isTrue(JJ) && this.rightOperand.isTrue(JJ)
      }
    }
    class hJ extends PJ {
      constructor(JJ, ZJ, cJ) {
        super(), this.define = JJ, this.operand = ZJ, this.testValue = cJ
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(JJ) {
        let ZJ = !1;
        const cJ = parseInt(void 0 != JJ[this.define] ? JJ[this.define] : this.define),
          eJ = parseInt(void 0 != JJ[this.testValue] ? JJ[this.testValue] : this.testValue);
        if (isNaN(cJ) || isNaN(eJ)) return !1;
        switch (this.operand) {
          case ">":
            ZJ = cJ > eJ;
            break;
          case "<":
            ZJ = cJ < eJ;
            break;
          case "<=":
            ZJ = cJ <= eJ;
            break;
          case ">=":
            ZJ = cJ >= eJ;
            break;
          case "==":
            ZJ = cJ === eJ;
            break;
          case "!=":
            ZJ = cJ !== eJ
        }
        return ZJ
      }
    }
    var SJ = cJ(41835),
      RJ = cJ(41830);
    const CJ = /defined\s*?\((.+?)\)/g,
      tJ = /defined\s*?\[(.+?)\]/g,
      gJ = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      pJ = /__decl__/,
      qJ = /light\{X\}.(\w*)/g,
      jJ = /\{X\}/g,
      IJ = [],
      wJ = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function LJ(JJ) {
      JJ.processor && JJ.processor.initializeShaders && JJ.processor.initializeShaders(JJ.processingContext)
    }

    function AJ(JJ, ZJ, cJ, eJ) {
      ZJ.processor?.preProcessShaderCode && (JJ = ZJ.processor.preProcessShaderCode(JJ, ZJ.isFragment)), VJ(JJ, ZJ, (JJ => {
        ZJ.processCodeAfterIncludes && (JJ = ZJ.processCodeAfterIncludes(ZJ.isFragment ? "fragment" : "vertex", JJ, ZJ.defines));
        const sJ = function(JJ, ZJ, cJ) {
          let eJ = function(JJ, ZJ) {
            if (ZJ.processor?.noPrecision) return JJ;
            const cJ = ZJ.shouldUseHighPrecisionShader; - 1 === JJ.indexOf("precision highp float") ? JJ = cJ ? "precision highp float;\n" + JJ : "precision mediump float;\n" + JJ : cJ || (JJ = JJ.replace("precision highp float", "precision mediump float"));
            return JJ
          }(JJ, ZJ);
          if (!ZJ.processor) return eJ;
          if (0 === ZJ.processor.shaderLanguage && -1 !== eJ.indexOf("#version 3") && (eJ = eJ.replace("#version 300 es", ""), !ZJ.processor.parseGLES3)) return eJ;
          const sJ = ZJ.defines,
            nJ = QJ(ZJ, cJ);
          ZJ.processor.preProcessor && (eJ = ZJ.processor.preProcessor(eJ, sJ, nJ, ZJ.isFragment, ZJ.processingContext));
          const WJ = {};
          eJ = zJ(eJ, nJ, ZJ, WJ), ZJ.processor.postProcessor && (eJ = ZJ.processor.postProcessor(eJ, sJ, ZJ.isFragment, ZJ.processingContext, cJ ? {
            drawBuffersExtensionDisabled: !cJ.getCaps().drawBuffersExtension
          } : {}, nJ, WJ));
          cJ?._features.needShaderCodeInlining && (eJ = cJ.inlineShaderCode(eJ));
          return eJ
        }(JJ, ZJ, eJ);
        cJ(sJ, JJ)
      }))
    }

    function bJ(JJ, ZJ, cJ) {
      return cJ.processor && cJ.processor.finalizeShaders ? cJ.processor.finalizeShaders(JJ, ZJ, cJ.processingContext) : {
        vertexCode: JJ,
        fragmentCode: ZJ
      }
    }

    function EJ(JJ) {
      const ZJ = /defined\((.+)\)/.exec(JJ);
      if (ZJ && ZJ.length) return new xJ(ZJ[1].trim(), "!" === JJ[0]);
      const cJ = ["==", "!=", ">=", "<=", "<", ">"];
      let eJ = "",
        sJ = 0;
      for (eJ of cJ)
        if (sJ = JJ.indexOf(eJ), sJ > -1) break;
      if (-1 === sJ) return new xJ(JJ);
      const nJ = JJ.substring(0, sJ).trim(),
        WJ = JJ.substring(sJ + eJ.length).trim();
      return new hJ(nJ, eJ, WJ)
    }

    function HJ(JJ, ZJ) {
      const cJ = new WJ,
        eJ = JJ.substring(0, ZJ);
      let sJ = JJ.substring(ZJ);
      return sJ = sJ.substring(0, (sJ.indexOf("//") + 1 || sJ.length + 1) - 1).trim(), cJ.testExpression = "#ifdef" === eJ ? new xJ(sJ) : "#ifndef" === eJ ? new xJ(sJ, !0) : function(JJ) {
        JJ = JJ.replace(CJ, "defined[$1]");
        const ZJ = PJ.infixToPostfix(JJ),
          cJ = [];
        for (const sJ of ZJ)
          if ("||" !== sJ && "&&" !== sJ) cJ.push(sJ);
          else if (cJ.length >= 2) {
          let JJ = cJ[cJ.length - 1],
            ZJ = cJ[cJ.length - 2];
          cJ.length -= 2;
          const eJ = "&&" == sJ ? new iJ : new FJ;
          "string" === typeof JJ && (JJ = JJ.replace(tJ, "defined($1)")), "string" === typeof ZJ && (ZJ = ZJ.replace(tJ, "defined($1)")), eJ.leftOperand = "string" === typeof ZJ ? EJ(ZJ) : ZJ, eJ.rightOperand = "string" === typeof JJ ? EJ(JJ) : JJ, cJ.push(eJ)
        }
        let eJ = cJ[cJ.length - 1];
        return "string" === typeof eJ && (eJ = eJ.replace(tJ, "defined($1)")), "string" === typeof eJ ? EJ(eJ) : eJ
      }(sJ), cJ
    }

    function aJ(JJ, ZJ, cJ, sJ) {
      let nJ;
      for (; vJ(JJ, cJ, sJ);) {
        nJ = JJ.currentLine;
        const WJ = nJ.substring(0, 5).toLowerCase();
        if ("#else" === WJ) {
          const cJ = new eJ;
          return ZJ.children.push(cJ), void vJ(JJ, cJ, sJ)
        }
        if ("#elif" === WJ) {
          const JJ = HJ(nJ, 5);
          ZJ.children.push(JJ), cJ = JJ
        }
      }
    }

    function vJ(JJ, ZJ, cJ) {
      for (; JJ.canRead;) {
        JJ.lineIndex++;
        const sJ = JJ.currentLine;
        if (sJ.indexOf("#") >= 0) {
          const eJ = wJ.exec(sJ);
          if (eJ && eJ.length) {
            switch (eJ[0]) {
              case "#ifdef": {
                const eJ = new nJ;
                ZJ.children.push(eJ);
                const WJ = HJ(sJ, 6);
                eJ.children.push(WJ), aJ(JJ, eJ, WJ, cJ);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const eJ = new nJ;
                ZJ.children.push(eJ);
                const WJ = HJ(sJ, 7);
                eJ.children.push(WJ), aJ(JJ, eJ, WJ, cJ);
                break
              }
              case "#if": {
                const eJ = new nJ,
                  WJ = HJ(sJ, 3);
                ZJ.children.push(eJ), eJ.children.push(WJ), aJ(JJ, eJ, WJ, cJ);
                break
              }
            }
            continue
          }
        }
        const WJ = new eJ;
        if (WJ.line = sJ, ZJ.children.push(WJ), "#" === sJ[0] && "d" === sJ[1]) {
          const JJ = sJ.replace(";", "").split(" ");
          WJ.additionalDefineKey = JJ[1], 3 === JJ.length && (WJ.additionalDefineValue = JJ[2])
        }
      }
      return !1
    }

    function zJ(JJ, ZJ, cJ, nJ) {
      const WJ = new eJ,
        PJ = new sJ;
      return PJ.lineIndex = -1, PJ.lines = JJ.split("\n"), vJ(PJ, WJ, nJ), WJ.process(ZJ, cJ, nJ)
    }

    function QJ(JJ, ZJ) {
      const cJ = JJ.defines,
        eJ = {};
      for (const sJ of cJ) {
        const JJ = sJ.replace("#define", "").replace(";", "").trim().split(" ");
        eJ[JJ[0]] = JJ.length > 1 ? JJ[1] : ""
      }
      return 0 === JJ.processor?.shaderLanguage && (eJ.GL_ES = "true"), eJ.__VERSION__ = JJ.version, eJ[JJ.platformName] = "true", (0, RJ.l)(eJ, ZJ?.isNDCHalfZRange, ZJ?.YeJ, ZJ?.useExactSrgbConversions), eJ
    }

    function VJ(JJ, ZJ, cJ) {
      let eJ;
      for (IJ.length = 0; null !== (eJ = gJ.exec(JJ));) IJ.push(eJ);
      let sJ = [JJ],
        nJ = !1;
      for (const PJ of IJ) {
        let JJ = PJ[1];
        if (-1 !== JJ.indexOf("__decl__") && (JJ = JJ.replace(pJ, ""), ZJ.supportsUniformBuffers && (JJ = JJ.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), JJ += "Declaration"), !ZJ.includesShadersStore[JJ]) {
          const eJ = ZJ.shadersRepository + "ShadersInclude/" + JJ + ".fx";
          return void GJ.loadFile(eJ, (eJ => {
            ZJ.includesShadersStore[JJ] = eJ, VJ(sJ.join(""), ZJ, cJ)
          }))
        } {
          let cJ = ZJ.includesShadersStore[JJ];
          if (PJ[2]) {
            const JJ = PJ[3].split(",");
            for (let ZJ = 0; ZJ < JJ.length; ZJ += 2) {
              const eJ = new RegExp(JJ[ZJ], "g"),
                sJ = JJ[ZJ + 1];
              cJ = cJ.replace(eJ, sJ)
            }
          }
          if (PJ[4]) {
            const JJ = PJ[5];
            if (-1 !== JJ.indexOf("..")) {
              const eJ = JJ.split(".."),
                sJ = parseInt(eJ[0]);
              let nJ = parseInt(eJ[1]),
                WJ = cJ.slice(0);
              cJ = "", isNaN(nJ) && (nJ = ZJ.indexParameters[eJ[1]]);
              for (let JJ = sJ; JJ < nJ; JJ++) ZJ.supportsUniformBuffers || (WJ = WJ.replace(qJ, ((JJ, ZJ) => ZJ + "{X}"))), cJ += WJ.replace(jJ, JJ.toString()) + "\n"
            } else ZJ.supportsUniformBuffers || (cJ = cJ.replace(qJ, ((JJ, ZJ) => ZJ + "{X}"))), cJ = cJ.replace(jJ, JJ)
          }
          const eJ = [];
          for (const JJ of sJ) {
            const ZJ = JJ.split(PJ[0]);
            for (let JJ = 0; JJ < ZJ.length - 1; JJ++) eJ.push(ZJ[JJ]), eJ.push(cJ);
            eJ.push(ZJ[ZJ.length - 1])
          }
          sJ = eJ, nJ = nJ || cJ.indexOf("#include<") >= 0 || cJ.indexOf("#include <") >= 0
        }
      }
      IJ.length = 0;
      const WJ = sJ.join("");
      nJ ? VJ(WJ.toString(), ZJ, cJ) : cJ(WJ)
    }
    const GJ = {
      loadFile: (JJ, ZJ, cJ, eJ, sJ, nJ) => {
        throw (0, SJ.h)("FileTools")
      }
    }
  },
  41830: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      h: () => nJ,
      l: () => PJ,
      n: () => WJ,
      r: () => xJ
    });
    var eJ = cJ(41835);
    const sJ = {};

    function nJ(JJ, ZJ) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (ZJ ? ZJ + "\n" : "") + JJ
    }

    function WJ(JJ, ZJ, cJ, nJ, WJ, PJ, xJ) {
      const FJ = xJ || sJ.loadFile;
      if (!FJ) throw (0, eJ.h)("FileTools");
      return FJ(JJ, ZJ, cJ, nJ, WJ, PJ)
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      if (JJ) return ZJ ? JJ.IS_NDC_HALF_ZRANGE = "" : delete JJ.IS_NDC_HALF_ZRANGE, cJ ? JJ.USE_REVERSE_DEPTHBUFFER = "" : delete JJ.USE_REVERSE_DEPTHBUFFER, void(eJ ? JJ.USE_EXACT_SRGB_CONVERSIONS = "" : delete JJ.USE_EXACT_SRGB_CONVERSIONS);
      {
        let JJ = "";
        return ZJ && (JJ += "#define IS_NDC_HALF_ZRANGE"), cJ && (JJ && (JJ += "\n"), JJ += "#define USE_REVERSE_DEPTHBUFFER"), eJ && (JJ && (JJ += "\n"), JJ += "#define USE_EXACT_SRGB_CONVERSIONS"), JJ
      }
    }

    function xJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        eJ = arguments.length > 3 ? arguments[3] : void 0;
      switch (JJ) {
        case 3: {
          const JJ = new Int8Array(ZJ);
          return eJ && JJ.set(new Int8Array(eJ)), JJ
        }
        case 0: {
          const JJ = new Uint8Array(ZJ);
          return eJ && JJ.set(new Uint8Array(eJ)), JJ
        }
        case 4: {
          const JJ = "number" !== typeof ZJ ? new Int16Array(ZJ) : new Int16Array(cJ ? ZJ / 2 : ZJ);
          return eJ && JJ.set(new Int16Array(eJ)), JJ
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const JJ = "number" !== typeof ZJ ? new Uint16Array(ZJ) : new Uint16Array(cJ ? ZJ / 2 : ZJ);
          return eJ && JJ.set(new Uint16Array(eJ)), JJ
        }
        case 6: {
          const JJ = "number" !== typeof ZJ ? new Int32Array(ZJ) : new Int32Array(cJ ? ZJ / 4 : ZJ);
          return eJ && JJ.set(new Int32Array(eJ)), JJ
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const JJ = "number" !== typeof ZJ ? new Uint32Array(ZJ) : new Uint32Array(cJ ? ZJ / 4 : ZJ);
          return eJ && JJ.set(new Uint32Array(eJ)), JJ
        }
        case 1: {
          const JJ = "number" !== typeof ZJ ? new Float32Array(ZJ) : new Float32Array(cJ ? ZJ / 4 : ZJ);
          return eJ && JJ.set(new Float32Array(eJ)), JJ
        }
      }
      const sJ = new Uint8Array(ZJ);
      return eJ && sJ.set(new Uint8Array(eJ)), sJ
    }
  },
  41835: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ,
      f: () => iJ,
      g: () => xJ,
      h: () => sJ
    });
    const eJ = {};

    function sJ(JJ) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !eJ[JJ]) return eJ[JJ] = !0, `${JJ} needs to be imported before as it contains a side-effect required by your code.`
    }
    const nJ = {};
    let WJ = !1,
      PJ = 0;

    function xJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const eJ = function() {
        if ((cJ || WJ) && 0 === PJ) {
          const cJ = `${JJ}.${ZJ}`;
          nJ[cJ] || (nJ[cJ] = !0, console.warn(`[Babylon.js] ${cJ}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return eJ.__isSideEffectStub = !0, eJ
    }

    function FJ(JJ) {
      return !!JJ && !JJ.__isSideEffectStub
    }

    function iJ(JJ, ZJ) {
      return {
        get() {},
        set(JJ) {
          Object.defineProperty(this, ZJ, {
            value: JJ,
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
  41819: (JJ, ZJ, cJ) => {
    function eJ() {
      return "undefined" !== typeof window
    }

    function sJ() {
      return "undefined" !== typeof navigator
    }

    function nJ() {
      return "undefined" !== typeof document
    }

    function WJ(JJ) {
      let ZJ = "",
        cJ = JJ.firstChild;
      for (; cJ;) 3 === cJ.nodeType && (ZJ += cJ.textContent), cJ = cJ.nextSibling;
      return ZJ
    }
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => nJ,
      i: () => sJ,
      m: () => eJ
    })
  },
  42e3: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      f: () => sJ,
      j: () => nJ
    });
    class eJ extends Error {}
    eJ._setPrototypeOf = Object.setPrototypeOf || ((JJ, ZJ) => (JJ.__proto__ = ZJ, JJ));
    const sJ = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class nJ extends eJ {
      constructor(JJ, ZJ, cJ) {
        super(JJ), this.errorCode = ZJ, this.innerError = cJ, this.name = "RuntimeError", eJ._setPrototypeOf(this, nJ.prototype)
      }
    }
  },
  41988: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => QJ,
      e: () => jJ,
      g: () => HJ,
      k: () => vJ,
      o: () => bJ,
      r: () => LJ,
      s: () => AJ,
      v: () => MJ,
      x: () => EJ,
      A: () => IJ
    });
    var eJ = cJ(41992),
      sJ = cJ(41819),
      nJ = cJ(38612);
    class WJ {}
    WJ.FilesToLoad = {};
    var PJ = cJ(42e3),
      xJ = cJ(42008),
      FJ = cJ(38604),
      iJ = cJ(41830),
      hJ = cJ(41843),
      SJ = cJ(40256),
      RJ = cJ(41849),
      CJ = cJ(42014);
    const tJ = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class gJ extends PJ.j {
      constructor(JJ, ZJ) {
        super(JJ, PJ.f.LoadFileError), this.name = "LoadFileError", PJ.c._setPrototypeOf(this, gJ.prototype), ZJ instanceof eJ.b ? this.request = ZJ : this.file = ZJ
      }
    }
    class pJ extends PJ.j {
      constructor(JJ, ZJ) {
        super(JJ, PJ.f.RequestFileError), this.request = ZJ, this.name = "RequestFileError", PJ.c._setPrototypeOf(this, pJ.prototype)
      }
    }
    class qJ extends PJ.j {
      constructor(JJ, ZJ) {
        super(JJ, PJ.f.ReadFileError), this.file = ZJ, this.name = "ReadFileError", PJ.c._setPrototypeOf(this, qJ.prototype)
      }
    }
    const jJ = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (cJ, eJ, sJ) => 0 !== eJ.status || sJ >= JJ || -1 !== cJ.indexOf("file:") ? -1 : Math.pow(2, sJ) * ZJ
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: JJ => JJ,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: JJ => JJ,
        CleanUrl: JJ => JJ = JJ.replace(/#/gm, "%23")
      },
      IJ = (JJ, ZJ) => {
        if ((!JJ || 0 !== JJ.indexOf("data:")) && jJ.CorsBehavior)
          if ("string" === typeof jJ.CorsBehavior || jJ.CorsBehavior instanceof String) ZJ.crossOrigin = jJ.CorsBehavior;
          else {
            const cJ = jJ.CorsBehavior(JJ);
            cJ && (ZJ.crossOrigin = cJ)
          }
      },
      wJ = {
        getRequiredSize: null
      },
      LJ = function(JJ, ZJ, cJ, sJ) {
        let nJ, PJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          iJ = arguments.length > 5 ? arguments[5] : void 0,
          hJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FJ.d.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !hJ?._features.forceBitmapOverHTMLImageElement) return cJ("LoadImage is only supported in web or BabylonNative environments."), null;
        if (hJ?._features.forceBitmapOverHTMLImageElement && "string" !== typeof JJ && "undefined" !== typeof Blob) {
          let eJ;
          if (JJ instanceof Blob) eJ = JJ;
          else {
            const ZJ = JJ instanceof ArrayBuffer ? JJ : (0, CJ.j)(JJ);
            eJ = new Blob([ZJ], {
              type: PJ
            })
          }
          return hJ.createImageBitmap(eJ, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...iJ
          }).then(ZJ).catch((ZJ => {
            cJ && cJ("Error while trying to load image: " + JJ, ZJ)
          })), null
        }
        let SJ = !1;
        if (JJ instanceof ArrayBuffer || ArrayBuffer.isView(JJ))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let ZJ;
            ZJ = JJ instanceof ArrayBuffer ? JJ : (0, CJ.j)(JJ), nJ = URL.createObjectURL(new Blob([ZJ], {
              type: PJ
            })), SJ = !0
          } else nJ = `data:${PJ};base64,` + (0, xJ.k)(JJ);
        else JJ instanceof Blob ? (nJ = URL.createObjectURL(JJ), SJ = !0) : (nJ = jJ.CleanUrl(JJ), nJ = jJ.PreprocessUrl(nJ));
        const RJ = ZJ => {
          if (cJ) {
            const eJ = nJ || JJ.toString();
            cJ(`Error while trying to load image: ${0===eJ.indexOf("http")||eJ.length<=128?eJ:eJ.slice(0,128)+"..."}`, ZJ)
          }
        };
        if (hJ?._features.forceBitmapOverHTMLImageElement) return bJ(nJ, (eJ => {
          hJ.createImageBitmap(new Blob([eJ], {
            type: PJ
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...iJ
          }).then((JJ => {
            ZJ(JJ), SJ && URL.revokeObjectURL(nJ)
          })).catch((ZJ => {
            cJ && cJ("Error while trying to load image: " + JJ, ZJ)
          }))
        }), void 0, sJ || void 0, !0, ((JJ, ZJ) => {
          RJ(ZJ)
        })), null;
        const tJ = new Image;
        if (wJ.getRequiredSize) {
          const ZJ = wJ.getRequiredSize(JJ);
          ZJ.width && (tJ.width = ZJ.width), ZJ.height && (tJ.height = ZJ.height)
        }
        IJ(nJ, tJ);
        const gJ = [],
          pJ = () => {
            for (const JJ of gJ) JJ.target.removeEventListener(JJ.name, JJ.handler);
            gJ.length = 0
          };
        gJ.push({
          target: tJ,
          name: "load",
          handler: () => {
            pJ(), ZJ(tJ), SJ && tJ.src && URL.revokeObjectURL(tJ.src)
          }
        }), gJ.push({
          target: tJ,
          name: "error",
          handler: JJ => {
            pJ(), RJ(JJ), SJ && tJ.src && URL.revokeObjectURL(tJ.src)
          }
        }), gJ.push({
          target: document,
          name: "securitypolicyviolation",
          handler: JJ => {
            if (JJ.blockedURI !== tJ.src || "Eh" === JJ.disposition) return;
            pJ();
            const ZJ = new Error(`CSP violation of policy ${JJ.effectiveDirective} ${JJ.blockedURI}. Current policy is ${JJ.originalPolicy}`);
            FJ.d.UseFallbackTexture = !1, RJ(ZJ), SJ && tJ.src && URL.revokeObjectURL(tJ.src), tJ.src = ""
          }
        }), (() => {
          for (const JJ of gJ) JJ.target.addEventListener(JJ.name, JJ.handler)
        })();
        const qJ = "blob:" === nJ.substring(0, 5),
          LJ = "data:" === nJ.substring(0, 5),
          AJ = () => {
            qJ || LJ || !eJ.b.IsCustomRequestAvailable ? tJ.src = nJ : bJ(nJ, ((JJ, ZJ, cJ) => {
              const eJ = new Blob([JJ], {
                  type: !PJ && cJ ? cJ : PJ
                }),
                sJ = URL.createObjectURL(eJ);
              SJ = !0, tJ.src = sJ
            }), void 0, sJ || void 0, !0, ((JJ, ZJ) => {
              RJ(ZJ)
            }))
          },
          EJ = () => {
            sJ && sJ.loadImage(nJ, tJ)
          };
        if (!qJ && !LJ && sJ && sJ.enableTexturesOffline) sJ.open(EJ, AJ);
        else {
          if (-1 !== nJ.indexOf("file:")) {
            const JJ = decodeURIComponent(nJ.substring(5).toLowerCase());
            if (WJ.FilesToLoad[JJ] && "undefined" !== typeof URL) {
              try {
                let ZJ;
                try {
                  ZJ = URL.createObjectURL(WJ.FilesToLoad[JJ])
                } catch (HJ) {
                  ZJ = URL.createObjectURL(WJ.FilesToLoad[JJ])
                }
                tJ.src = ZJ, SJ = !0
              } catch (aJ) {
                tJ.src = ""
              }
              return tJ
            }
          }
          AJ()
        }
        return tJ
      },
      AJ = (JJ, ZJ, cJ, eJ, sJ) => {
        const WJ = new FileReader,
          PJ = {
            onCompleteObservable: new nJ.e,
            abort: () => WJ.abort()
          };
        return WJ.onloadend = () => PJ.onCompleteObservable.notifyObservers(PJ), sJ && (WJ.onerror = () => {
          sJ(new qJ(`Unable to read ${JJ.name}`, JJ))
        }), WJ.onload = JJ => {
          ZJ(JJ.target.result)
        }, cJ && (WJ.onprogress = cJ), eJ ? WJ.readAsArrayBuffer(JJ) : WJ.readAsText(JJ), PJ
      },
      bJ = (JJ, ZJ, cJ, eJ, sJ, xJ, FJ) => {
        if (JJ.name) return AJ(JJ, ZJ, cJ, sJ, xJ ? JJ => {
          xJ(void 0, JJ)
        } : void 0);
        const iJ = JJ;
        if (-1 !== iJ.indexOf("file:")) {
          let JJ = decodeURIComponent(iJ.substring(5).toLowerCase());
          0 === JJ.indexOf("./") && (JJ = JJ.substring(2));
          const eJ = WJ.FilesToLoad[JJ];
          if (eJ) return AJ(eJ, ZJ, cJ, sJ, xJ ? JJ => xJ(void 0, new gJ(JJ.message, JJ.file)) : void 0)
        }
        const {
          match: hJ,
          type: CJ
        } = zJ(iJ);
        if (hJ) {
          const JJ = {
            onCompleteObservable: new nJ.e,
            abort: () => () => {}
          };
          try {
            const JJ = sJ ? QJ(iJ) : VJ(iJ);
            ZJ(JJ, void 0, CJ)
          } catch (PJ) {
            xJ ? xJ(void 0, PJ) : SJ.b.Error(PJ.message || "Failed to parse the Data URL")
          }
          return RJ.c.SetImmediate((() => {
            JJ.onCompleteObservable.notifyObservers(JJ)
          })), JJ
        }
        return EJ(iJ, ((JJ, cJ) => {
          ZJ(JJ, cJ?.responseURL, cJ?.getResponseHeader("content-type"))
        }), cJ, eJ, sJ, xJ ? JJ => {
          xJ(JJ.request, new gJ(JJ.message, JJ.request))
        } : void 0, FJ)
      },
      EJ = (JJ, ZJ, cJ, WJ, PJ, xJ, iJ) => {
        null !== WJ && (WJ ?? (WJ = FJ.d.LastCreatedScene?.offlineProvider)), JJ = jJ.CleanUrl(JJ), JJ = jJ.PreprocessUrl(JJ);
        const hJ = jJ.BaseUrl + JJ;
        let RJ = !1;
        const CJ = {
            onCompleteObservable: new nJ.e,
            abort: () => RJ = !0
          },
          tJ = () => {
            let JJ, nJ = new eJ.b,
              WJ = null;
            const FJ = () => {
              nJ && (cJ && nJ.removeEventListener("progress", cJ), JJ && nJ.removeEventListener("readystatechange", JJ), nJ.removeEventListener("loadend", tJ))
            };
            let tJ = () => {
              FJ(), CJ.onCompleteObservable.notifyObservers(CJ), CJ.onCompleteObservable.clear(), cJ = void 0, JJ = null, tJ = null, xJ = void 0, iJ = void 0, ZJ = void 0
            };
            CJ.abort = () => {
              RJ = !0, tJ && tJ(), nJ && nJ.readyState !== (XMLHttpRequest.DONE || 4) && nJ.abort(), null !== WJ && (clearTimeout(WJ), WJ = null), nJ = null
            };
            const gJ = JJ => {
                const ZJ = JJ.message || "Unknown error";
                xJ && nJ ? xJ(new pJ(ZJ, nJ)) : SJ.b.Error(ZJ)
              },
              qJ = SJ => {
                if (nJ) {
                  if (nJ.open("GET", hJ), iJ) try {
                    iJ(nJ)
                  } catch (CJ) {
                    return void gJ(CJ)
                  }
                  PJ && (nJ.responseType = "arraybuffer"), cJ && nJ.addEventListener("progress", cJ), tJ && nJ.addEventListener("loadend", tJ), JJ = () => {
                    if (!RJ && nJ && nJ.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (JJ && nJ.removeEventListener("readystatechange", JJ), nJ.status >= 200 && nJ.status < 300 || 0 === nJ.status && (!(0, sJ.m)() || aJ())) {
                        const JJ = PJ ? nJ.response : nJ.responseText;
                        if (null !== JJ) {
                          try {
                            ZJ && ZJ(JJ, nJ)
                          } catch (CJ) {
                            gJ(CJ)
                          }
                          return
                        }
                      }
                      const cJ = jJ.DefaultRetryStrategy;
                      if (cJ) {
                        const JJ = cJ(hJ, nJ, SJ);
                        if (-1 !== JJ) return FJ(), nJ = new eJ.b, void(WJ = setTimeout((() => qJ(SJ + 1)), JJ))
                      }
                      const iJ = new pJ("Error status: " + nJ.status + " " + nJ.statusText + " - Unable to load " + hJ, nJ);
                      xJ && xJ(iJ)
                    }
                  }, nJ.addEventListener("readystatechange", JJ), nJ.send()
                }
              };
            qJ(0)
          };
        if (WJ && WJ.enableSceneOffline && !JJ.startsWith("blob:")) {
          const eJ = JJ => {
              JJ && JJ.status > 400 ? xJ && xJ(JJ) : tJ()
            },
            sJ = () => {
              WJ && WJ.loadFile(jJ.BaseUrl + JJ, (JJ => {
                !RJ && ZJ && ZJ(JJ), CJ.onCompleteObservable.notifyObservers(CJ)
              }), cJ ? JJ => {
                !RJ && cJ && cJ(JJ)
              } : void 0, eJ, PJ)
            };
          WJ.open(sJ, eJ)
        } else tJ();
        return CJ
      },
      HJ = JJ => {
        const {
          match: ZJ,
          type: cJ
        } = zJ(JJ);
        if (ZJ) return cJ || void 0;
        const eJ = JJ.lastIndexOf(".");
        switch (JJ.substring(eJ + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "Zk":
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
      aJ = () => "undefined" !== typeof location && "file:" === location.protocol,
      vJ = JJ => tJ.test(JJ),
      zJ = JJ => {
        const ZJ = tJ.exec(JJ);
        if (null === ZJ || 0 === ZJ.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: ZJ[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function QJ(JJ) {
      return (0, xJ.d)(JJ.split(",")[1])
    }
    const VJ = JJ => (0, xJ.g)(JJ.split(",")[1]);
    let GJ;
    const kJ = (JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) => {
      GJ = {
        DecodeBase64UrlToBinary: JJ,
        DecodeBase64UrlToString: ZJ,
        DefaultRetryStrategy: cJ.DefaultRetryStrategy,
        BaseUrl: cJ.BaseUrl,
        CorsBehavior: cJ.CorsBehavior,
        PreprocessUrl: cJ.PreprocessUrl,
        IsBase64DataUrl: eJ,
        IsFileURL: sJ,
        LoadFile: nJ,
        LoadImage: WJ,
        ReadFile: PJ,
        RequestFile: xJ,
        SetCorsBehavior: FJ
      }, Object.defineProperty(GJ, "DefaultRetryStrategy", {
        get: function() {
          return cJ.DefaultRetryStrategy
        },
        set: function(JJ) {
          cJ.DefaultRetryStrategy = JJ
        }
      }), Object.defineProperty(GJ, "BaseUrl", {
        get: function() {
          return cJ.BaseUrl
        },
        set: function(JJ) {
          cJ.BaseUrl = JJ
        }
      }), Object.defineProperty(GJ, "PreprocessUrl", {
        get: function() {
          return cJ.PreprocessUrl
        },
        set: function(JJ) {
          cJ.PreprocessUrl = JJ
        }
      }), Object.defineProperty(GJ, "CorsBehavior", {
        get: function() {
          return cJ.CorsBehavior
        },
        set: function(JJ) {
          cJ.CorsBehavior = JJ
        }
      })
    };
    let dJ = !1;

    function MJ() {
      dJ || (dJ = !0, kJ(QJ, VJ, jJ, vJ, aJ, bJ, LJ, AJ, EJ, IJ), iJ.e.loadFile = bJ, iJ.e.loadImage = LJ, hJ.r.loadFile = bJ)
    }
  },
  42016: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      g: () => nJ,
      i: () => WJ
    });
    let eJ = null;

    function sJ() {
      if (eJ) return eJ;
      const JJ = new ArrayBuffer(4),
        ZJ = new Float32Array(JJ),
        cJ = new Uint32Array(JJ),
        sJ = new Uint32Array(512),
        nJ = new Uint32Array(512);
      for (let eJ = 0; eJ < 256; ++eJ) {
        const JJ = eJ - 127;
        JJ < -24 ? (sJ[eJ] = 0, sJ[256 | eJ] = 32768, nJ[eJ] = 24, nJ[256 | eJ] = 24) : JJ < -14 ? (sJ[eJ] = 1024 >> -JJ - 14, sJ[256 | eJ] = 1024 >> -JJ - 14 | 32768, nJ[eJ] = -JJ - 1, nJ[256 | eJ] = -JJ - 1) : JJ <= 15 ? (sJ[eJ] = JJ + 15 << 10, sJ[256 | eJ] = JJ + 15 << 10 | 32768, nJ[eJ] = 13, nJ[256 | eJ] = 13) : JJ < 128 ? (sJ[eJ] = 31744, sJ[256 | eJ] = 64512, nJ[eJ] = 24, nJ[256 | eJ] = 24) : (sJ[eJ] = 31744, sJ[256 | eJ] = 64512, nJ[eJ] = 13, nJ[256 | eJ] = 13)
      }
      const WJ = new Uint32Array(2048),
        PJ = new Uint32Array(64),
        xJ = new Uint32Array(64);
      for (let eJ = 1; eJ < 1024; ++eJ) {
        let JJ = eJ << 13,
          ZJ = 0;
        for (; 0 === (8388608 & JJ);) JJ <<= 1, ZJ -= 8388608;
        JJ &= -8388609, ZJ += 947912704, WJ[eJ] = JJ | ZJ
      }
      for (let eJ = 1024; eJ < 2048; ++eJ) WJ[eJ] = 939524096 + (eJ - 1024 << 13);
      for (let eJ = 1; eJ < 31; ++eJ) PJ[eJ] = eJ << 23;
      PJ[31] = 1199570944, PJ[32] = 2147483648;
      for (let eJ = 33; eJ < 63; ++eJ) PJ[eJ] = 2147483648 + (eJ - 32 << 23);
      PJ[63] = 3347054592;
      for (let eJ = 1; eJ < 64; ++eJ) 32 !== eJ && (xJ[eJ] = 1024);
      return eJ = {
        floatView: ZJ,
        uint32View: cJ,
        baseTable: sJ,
        shiftTable: nJ,
        mantissaTable: WJ,
        exponentTable: PJ,
        offsetTable: xJ
      }, eJ
    }
    const nJ = 65504;

    function WJ(JJ) {
      const ZJ = sJ();
      ZJ.floatView[0] = JJ;
      const cJ = ZJ.uint32View[0],
        eJ = cJ >> 23 & 511;
      return ZJ.baseTable[eJ] + ((8388607 & cJ) >> ZJ.shiftTable[eJ])
    }

    function PJ(JJ) {
      const ZJ = sJ();
      return ZJ.uint32View[0] = ZJ.mantissaTable[ZJ.offsetTable[JJ >> 10] + (1023 & JJ)] + ZJ.exponentTable[JJ >> 10], ZJ.floatView[0]
    }
  },
  42008: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      g: () => sJ,
      k: () => eJ
    });
    const eJ = JJ => {
        const ZJ = ArrayBuffer.isView(JJ) ? new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength) : new Uint8Array(JJ);
        return "function" === typeof ZJ.toBase64 ? ZJ.toBase64() : function(JJ) {
          const ZJ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ = "",
            iJ = 0;
          for (; iJ < JJ.length;) cJ = JJ[iJ++], eJ = iJ < JJ.length ? JJ[iJ++] : Number.NaN, sJ = iJ < JJ.length ? JJ[iJ++] : Number.NaN, nJ = cJ >> 2, WJ = (3 & cJ) << 4 | eJ >> 4, PJ = (15 & eJ) << 2 | sJ >> 6, xJ = 63 & sJ, isNaN(eJ) ? PJ = xJ = 64 : isNaN(sJ) && (xJ = 64), FJ += ZJ.charAt(nJ) + ZJ.charAt(WJ) + ZJ.charAt(PJ) + ZJ.charAt(xJ);
          return FJ
        }(ZJ)
      },
      sJ = JJ => atob(JJ),
      nJ = JJ => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(JJ).buffer : function(JJ) {
        const ZJ = sJ(JJ),
          cJ = ZJ.length,
          eJ = new Uint8Array(new ArrayBuffer(cJ));
        for (let sJ = 0; sJ < cJ; sJ++) eJ[sJ] = ZJ.charCodeAt(sJ);
        return eJ.buffer
      }(JJ)
  },
  41849: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      f: () => WJ
    });
    let eJ = [];
    class sJ {
      static SetImmediate(JJ) {
        0 === eJ.length && setTimeout((() => {
          const JJ = eJ;
          eJ = [];
          for (const ZJ of JJ) ZJ()
        }), 1), eJ.push(JJ)
      }
    }

    function nJ(JJ, ZJ, cJ) {
      try {
        if (JJ()) return ZJ(), !0
      } catch (eJ) {
        return cJ?.(eJ), !0
      }
      return !1
    }
    const WJ = function(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        WJ = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && nJ(JJ, ZJ, cJ)) return null;
      const PJ = setInterval((() => {
        nJ(JJ, ZJ, cJ) ? clearInterval(PJ) : (sJ -= eJ, sJ < 0 && (clearInterval(PJ), cJ?.(new Error("Operation timed out after maximum retries. " + (WJ || "")), !0)))
      }), eJ);
      return () => clearInterval(PJ)
    }
  },
  41992: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(eJ.CustomRequestHeaders).length > 0 || eJ.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(JJ) {
        return JJ = (JJ = JJ.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(JJ) {
        return eJ.SkipRequestModificationForBabylonCDN && (JJ.includes("preview.babylonjs.com") || JJ.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(JJ) {
        const ZJ = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (eJ._ShouldSkipRequestModifications(JJ)) return {
          url: JJ,
          headers: ZJ
        };
        for (const sJ in eJ.CustomRequestHeaders) {
          const JJ = eJ.CustomRequestHeaders[sJ];
          JJ && (ZJ[sJ] = JJ)
        }
        const cJ = {
          setRequestHeader: (JJ, cJ) => {
            ZJ[JJ] = cJ
          }
        };
        for (const sJ of eJ.CustomRequestModifiers) {
          if (eJ._ShouldSkipRequestModifications(JJ)) break;
          const ZJ = sJ(cJ, JJ);
          "string" === typeof ZJ && (JJ = ZJ)
        }
        return {
          url: JJ,
          headers: ZJ
        }
      }
      static async FetchAsync(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cJ = ZJ.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: sJ,
            headers: nJ
          } = eJ._CollectCustomizations(eJ._CleanUrl(JJ), ZJ.headers ?? {});
          return await fetch(sJ, {
            method: cJ,
            headers: nJ,
            body: ZJ.body ?? void 0
          })
        }
        return await new Promise(((sJ, nJ) => {
          const WJ = new eJ;
          WJ.responseType = "arraybuffer", WJ.addEventListener("readystatechange", (() => {
            if (4 === WJ.readyState)
              if (WJ.status >= 200 && WJ.status < 300) {
                const JJ = "undefined" !== typeof Headers ? new Headers : void 0,
                  ZJ = WJ.getResponseHeader("Content-Type");
                ZJ && JJ && JJ.set("Content-Type", ZJ), "undefined" !== typeof Response ? sJ(new Response(WJ.response, {
                  status: WJ.status,
                  statusText: WJ.statusText,
                  headers: JJ
                })) : sJ({
                  ok: !0,
                  status: WJ.status,
                  statusText: WJ.statusText,
                  headers: {
                    get: JJ => WJ.getResponseHeader(JJ)
                  },
                  arrayBuffer: async () => await Promise.resolve(WJ.response)
                })
              } else nJ(new Error(`HTTP ${WJ.status} loading '${WJ.requestURL}': ${WJ.statusText}`))
          })), WJ.open(cJ, JJ, ZJ.headers), WJ.send(ZJ.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(JJ) {
        this._xhr.onprogress = JJ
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
      set responseType(JJ) {
        this._xhr.responseType = JJ
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(JJ) {
        this._xhr.timeout = JJ
      }
      addEventListener(JJ, ZJ, cJ) {
        this._xhr.addEventListener(JJ, ZJ, cJ)
      }
      removeEventListener(JJ, ZJ, cJ) {
        this._xhr.removeEventListener(JJ, ZJ, cJ)
      }
      abort() {
        this._xhr.abort()
      }
      send(JJ) {
        this._xhr.send(JJ)
      }
      open(JJ, ZJ, cJ) {
        const {
          url: sJ,
          headers: nJ
        } = eJ._CollectCustomizations(ZJ, cJ);
        this._requestURL = eJ._CleanUrl(sJ), this._xhr.open(JJ, this._requestURL, !0);
        for (const eJ in nJ) this._xhr.setRequestHeader(eJ, nJ[eJ])
      }
      setRequestHeader(JJ, ZJ) {
        this._xhr.setRequestHeader(JJ, ZJ)
      }
      getResponseHeader(JJ) {
        return this._xhr.getResponseHeader(JJ)
      }
    }
    eJ.CustomRequestHeaders = {}, eJ.CustomRequestModifiers = new Array, eJ.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);