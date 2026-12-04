export const id = 315;
export const ids = [315];
export const modules = {
  43527: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => kF,
      e: () => GF,
      g: () => bF,
      k: () => QF,
      l: () => oF,
      n: () => iF,
      o: () => rF
    });
    var KF = IF(41720),
      sF = IF(43529);

    function AF(FF, cF, IF, KF) {
      switch (cF) {
        case 5120: {
          let cF = FF.getInt8(IF);
          return KF && (cF = Math.max(cF / 127, -1)), cF
        }
        case 5121: {
          let cF = FF.getUint8(IF);
          return KF && (cF /= 255), cF
        }
        case 5122: {
          let cF = FF.getInt16(IF, !0);
          return KF && (cF = Math.max(cF / 32767, -1)), cF
        }
        case 5123: {
          let cF = FF.getUint16(IF, !0);
          return KF && (cF /= 65535), cF
        }
        case 5131:
          return (0, sF.d)(FF.getUint16(IF, !0));
        case 5124:
          return FF.getInt32(IF, !0);
        case 5125:
          return FF.getUint32(IF, !0);
        case 5126:
          return FF.getFloat32(IF, !0);
        default:
          throw new Error(`Invalid component type ${cF}`)
      }
    }

    function uF(FF, cF, IF, KF, AF) {
      switch (cF) {
        case 5120:
          KF && (AF = Math.round(127 * AF)), FF.setInt8(IF, AF);
          break;
        case 5121:
          KF && (AF = Math.round(255 * AF)), FF.setUint8(IF, AF);
          break;
        case 5122:
          KF && (AF = Math.round(32767 * AF)), FF.setInt16(IF, AF, !0);
          break;
        case 5123:
          KF && (AF = Math.round(65535 * AF)), FF.setUint16(IF, AF, !0);
          break;
        case 5131:
          FF.setUint16(IF, (0, sF.j)(AF), !0);
          break;
        case 5124:
          FF.setInt32(IF, AF, !0);
          break;
        case 5125:
          FF.setUint32(IF, AF, !0);
          break;
        case 5126:
          FF.setFloat32(IF, AF, !0);
          break;
        default:
          throw new Error(`Invalid component type ${cF}`)
      }
    }

    function iF(FF) {
      switch (FF) {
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
          throw new Error(`Invalid type '${FF}'`)
      }
    }

    function bF(FF, cF, IF, KF, sF, bF, oF, rF) {
      const GF = new Array(KF),
        kF = new Array(KF);
      if (FF instanceof Array) {
        let sF = cF / 4;
        const AF = IF / 4;
        for (let cF = 0; cF < bF; cF += KF) {
          for (let cF = 0; cF < KF; cF++) GF[cF] = kF[cF] = FF[sF + cF];
          rF(kF, cF);
          for (let cF = 0; cF < KF; cF++) GF[cF] !== kF[cF] && (FF[sF + cF] = kF[cF]);
          sF += AF
        }
      } else {
        const QF = ArrayBuffer.isView(FF) ? new DataView(FF.buffer, FF.byteOffset, FF.byteLength) : new DataView(FF),
          YF = iF(sF);
        for (let FF = 0; FF < bF; FF += KF) {
          for (let FF = 0, IF = cF; FF < KF; FF++, IF += YF) GF[FF] = kF[FF] = AF(QF, sF, IF, oF);
          rF(kF, FF);
          for (let FF = 0, IF = cF; FF < KF; FF++, IF += YF) GF[FF] !== kF[FF] && uF(QF, sF, IF, oF, kF[FF]);
          cF += IF
        }
      }
    }

    function oF(FF, cF, IF, sF, AF, uF, oF, rF) {
      const GF = cF * iF(IF),
        kF = oF * cF;
      if (5126 !== IF || AF !== GF) {
        const KF = new Float32Array(kF);
        return bF(FF, sF, AF, cF, IF, kF, uF, ((FF, IF) => {
          for (let sF = 0; sF < cF; sF++) KF[IF + sF] = FF[sF]
        })), KF
      }
      if (!(FF instanceof Array || FF instanceof Float32Array) || 0 !== sF || FF.length !== kF) {
        if (FF instanceof Array) {
          const cF = sF / 4;
          return FF.slice(cF, cF + kF)
        }
        if (ArrayBuffer.isView(FF)) {
          const cF = FF.byteOffset + sF;
          return 0 !== (3 & cF) && (KF.e.Warn("Float array must be aligned to 4-bytes border"), rF = !0), rF ? new Float32Array(FF.buffer.slice(cF, cF + kF * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(FF.buffer, cF, kF)
        }
        return new Float32Array(FF, sF, kF)
      }
      return rF ? FF.slice() : FF
    }

    function rF(FF, cF, IF, sF, AF, uF, oF) {
      const rF = iF(IF),
        GF = function(FF) {
          switch (FF) {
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
              throw new Error(`Invalid component type '${FF}'`)
          }
        }(IF),
        kF = uF * cF;
      if (Array.isArray(FF)) {
        if (0 !== (3 & sF) || 0 !== (3 & AF)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const KF = sF / 4,
          iF = AF / 4;
        if (KF + (uF - 1) * iF + cF > FF.length) throw new Error("Last accessed index is out of bounds.");
        if (iF < cF) throw new Error("Data stride cannot be smaller than the component size.");
        if (iF !== cF) {
          const KF = new GF(kF);
          return bF(FF, sF, AF, cF, IF, kF, !1, ((FF, IF) => {
            for (let sF = 0; sF < cF; sF++) KF[IF + sF] = FF[sF]
          })), KF
        }
        return new GF(FF.slice(KF, KF + kF))
      }
      let QF, YF = sF;
      ArrayBuffer.isView(FF) ? (QF = FF.buffer, YF += FF.byteOffset) : QF = FF;
      if (YF + (uF - 1) * AF + cF * rF > QF.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const zF = cF * rF;
      if (AF < zF) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (AF !== zF) {
        const FF = new GF(kF),
          IF = new Uint8Array(QF, YF),
          KF = new Uint8Array(FF.buffer),
          sF = cF * rF;
        for (let cF = 0, iF = 0, bF = 0; cF < uF; cF++, iF += AF, bF += sF) KF.set(IF.subarray(iF, iF + sF), bF);
        return FF
      }
      return 1 !== rF && 0 !== (YF & rF - 1) && (KF.e.Warn("Array must be aligned to border of element size. Data will be copied."), oF = !0), oF ? new GF(QF.slice(YF, YF + kF * rF)) : new GF(QF, YF, kF)
    }

    function GF(FF, cF, IF, sF, AF, uF, oF, rF) {
      const GF = cF * iF(IF),
        kF = oF * cF;
      if (rF.length !== kF) throw new Error("Output length is not valid");
      if (5126 === IF && AF === GF)
        if (FF instanceof Array) {
          const cF = sF / 4;
          rF.set(FF, cF)
        } else if (ArrayBuffer.isView(FF)) {
        const cF = FF.byteOffset + sF;
        if (0 !== (3 & cF)) return KF.e.Warn("Float array must be aligned to 4-bytes border"), void rF.set(new Float32Array(FF.buffer.slice(cF, cF + kF * Float32Array.BYTES_PER_ELEMENT)));
        const IF = new Float32Array(FF.buffer, cF, kF);
        rF.set(IF)
      } else {
        const cF = new Float32Array(FF, sF, kF);
        rF.set(cF)
      } else bF(FF, sF, AF, cF, IF, kF, uF, ((FF, IF) => {
        for (let KF = 0; KF < cF; KF++) rF[IF + KF] = FF[KF]
      }))
    }

    function kF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(FF)) {
        for (let sF = 0; sF < cF; sF++)
          if (FF[IF + sF] - KF > 65535) return !0;
        return !1
      }
      return 4 === FF.BYTES_PER_ELEMENT
    }

    function QF(FF) {
      const cF = FF.buffer;
      if (cF instanceof ArrayBuffer) return FF;
      const IF = new ArrayBuffer(FF.byteLength);
      return new Uint8Array(IF).set(new Uint8Array(cF, FF.byteOffset, FF.byteLength)), IF
    }
  },
  43353: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => MF,
      d: () => pF,
      h: () => fF,
      e: () => qF,
      k: () => PF
    });
    class KF {
      constructor() {
        this.children = []
      }
      isValid(FF) {
        return !0
      }
      process(FF, cF, IF) {
        let KF = "";
        if (this.line) {
          let IF = this.line;
          const sF = cF.processor;
          if (sF) {
            sF.lineProcessor && (IF = sF.lineProcessor(IF, cF.isFragment, cF.processingContext));
            const KF = cF.processor?.attributeKeywordName ?? "attribute",
              AF = cF.isFragment && cF.processor?.varyingFragmentKeywordName ? cF.processor?.varyingFragmentKeywordName : !cF.isFragment && cF.processor?.varyingVertexKeywordName ? cF.processor?.varyingVertexKeywordName : "varying";
            if (!cF.isFragment && sF.attributeProcessor && this.line.startsWith(KF)) IF = sF.attributeProcessor(this.line, FF, cF.processingContext);
            else if (sF.varyingProcessor && (sF.varyingCheck?.(this.line, cF.isFragment) || !sF.varyingCheck && this.line.startsWith(AF))) IF = sF.varyingProcessor(this.line, cF.isFragment, FF, cF.processingContext);
            else if (sF.uniformProcessor && sF.uniformRegexp && sF.uniformRegexp.test(this.line)) cF.lookForClosingBracketForUniformBuffer || (IF = sF.uniformProcessor(this.line, cF.isFragment, FF, cF.processingContext));
            else if (sF.uniformBufferProcessor && sF.uniformBufferRegexp && sF.uniformBufferRegexp.test(this.line)) cF.lookForClosingBracketForUniformBuffer || (IF = sF.uniformBufferProcessor(this.line, cF.isFragment, cF.processingContext), cF.lookForClosingBracketForUniformBuffer = !0);
            else if (sF.textureProcessor && sF.textureRegexp && sF.textureRegexp.test(this.line)) IF = sF.textureProcessor(this.line, cF.isFragment, FF, cF.processingContext);
            else if ((sF.uniformProcessor || sF.uniformBufferProcessor) && this.line.startsWith("uniform") && !cF.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? sF.uniformProcessor && (IF = sF.uniformProcessor(this.line, cF.isFragment, FF, cF.processingContext)) : sF.uniformBufferProcessor && (IF = sF.uniformBufferProcessor(this.line, cF.isFragment, cF.processingContext), cF.lookForClosingBracketForUniformBuffer = !0)
            }
            cF.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (cF.lookForClosingBracketForUniformBuffer = !1, sF.endOfUniformBufferProcessor && (IF = sF.endOfUniformBufferProcessor(this.line, cF.isFragment, cF.processingContext)))
          }
          KF += IF + "\n"
        }
        for (const sF of this.children) KF += sF.process(FF, cF, IF);
        return this.additionalDefineKey && (FF[this.additionalDefineKey] = this.additionalDefineValue || "true", IF[this.additionalDefineKey] = FF[this.additionalDefineKey]), KF
      }
    }
    class sF {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(FF) {
        this._lines.length = 0;
        for (const cF of FF) {
          if (!cF || "\r" === cF) continue;
          if ("#" === cF[0]) {
            this._lines.push(cF);
            continue
          }
          const FF = cF.trim();
          if (!FF) continue;
          if (FF.startsWith("//")) {
            this._lines.push(cF);
            continue
          }
          const IF = FF.indexOf(";");
          if (-1 === IF) this._lines.push(FF);
          else if (IF === FF.length - 1) FF.length > 1 && this._lines.push(FF);
          else {
            const FF = cF.split(";");
            for (let cF = 0; cF < FF.length; cF++) {
              let IF = FF[cF];
              IF && (IF = IF.trim(), IF && this._lines.push(IF + (cF !== FF.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class AF extends KF {
      process(FF, cF, IF) {
        for (let KF = 0; KF < this.children.length; KF++) {
          const sF = this.children[KF];
          if (sF.isValid(FF)) return sF.process(FF, cF, IF)
        }
        return ""
      }
    }
    class uF extends KF {
      isValid(FF) {
        return this.testExpression.isTrue(FF)
      }
    }
    class iF {
      isTrue(FF) {
        return !0
      }
      static postfixToInfix(FF) {
        const cF = [];
        for (const IF of FF)
          if (void 0 === iF._OperatorPriority[IF]) cF.push(IF);
          else {
            const FF = cF[cF.length - 1],
              KF = cF[cF.length - 2];
            cF.length -= 2, cF.push(`(${KF}${IF}${FF})`)
          } return cF[cF.length - 1]
      }
      static infixToPostfix(FF) {
        const cF = iF._InfixToPostfixCache.get(FF);
        if (cF) return cF.accessTime = Date.now(), cF.result;
        if (!FF.includes("&&") && !FF.includes("||") && !FF.includes(")") && !FF.includes("(")) return [FF];
        const IF = [];
        let KF = -1;
        const sF = () => {
            rF = rF.trim(), "" !== rF && (IF.push(rF), rF = "")
          },
          AF = FF => {
            KF < iF._Stack.length - 1 && (iF._Stack[++KF] = FF)
          },
          uF = () => iF._Stack[KF],
          bF = () => -1 === KF ? "!!INVALID EXPRESSION!!" : iF._Stack[KF--];
        let oF = 0,
          rF = "";
        for (; oF < FF.length;) {
          const cF = FF.charAt(oF),
            GF = oF < FF.length - 1 ? FF.substring(oF, 2 + oF) : "";
          if ("(" === cF) rF = "", AF(cF);
          else if (")" === cF) {
            for (sF(); - 1 !== KF && "(" !== uF();) IF.push(bF());
            bF()
          } else if (iF._OperatorPriority[GF] > 1) {
            for (sF(); - 1 !== KF && iF._OperatorPriority[uF()] >= iF._OperatorPriority[GF];) IF.push(bF());
            AF(GF), oF++
          } else rF += cF;
          oF++
        }
        for (sF(); - 1 !== KF;) "(" === uF() ? bF() : IF.push(bF());
        return iF._InfixToPostfixCache.size >= iF.InfixToPostfixCacheLimitSize && iF.ClearCache(), iF._InfixToPostfixCache.set(FF, {
          result: IF,
          accessTime: Date.now()
        }), IF
      }
      static ClearCache() {
        const FF = Array.from(iF._InfixToPostfixCache.entries()).sort(((FF, cF) => FF[1].accessTime - cF[1].accessTime));
        for (let cF = 0; cF < iF.InfixToPostfixCacheCleanupSize; cF++) iF._InfixToPostfixCache.delete(FF[cF][0])
      }
    }
    iF.InfixToPostfixCacheLimitSize = 5e4, iF.InfixToPostfixCacheCleanupSize = 25e3, iF._InfixToPostfixCache = new Map, iF._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, iF._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class bF extends iF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = FF, this.not = cF
      }
      isTrue(FF) {
        let cF = void 0 !== FF[this.define];
        return this.not && (cF = !cF), cF
      }
    }
    class oF extends iF {
      isTrue(FF) {
        return this.leftOperand.isTrue(FF) || this.rightOperand.isTrue(FF)
      }
    }
    class rF extends iF {
      isTrue(FF) {
        return this.leftOperand.isTrue(FF) && this.rightOperand.isTrue(FF)
      }
    }
    class GF extends iF {
      constructor(FF, cF, IF) {
        super(), this.define = FF, this.operand = cF, this.testValue = IF
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(FF) {
        let cF = !1;
        const IF = parseInt(void 0 != FF[this.define] ? FF[this.define] : this.define),
          KF = parseInt(void 0 != FF[this.testValue] ? FF[this.testValue] : this.testValue);
        if (isNaN(IF) || isNaN(KF)) return !1;
        switch (this.operand) {
          case ">":
            cF = IF > KF;
            break;
          case "<":
            cF = IF < KF;
            break;
          case "<=":
            cF = IF <= KF;
            break;
          case ">=":
            cF = IF >= KF;
            break;
          case "==":
            cF = IF === KF;
            break;
          case "!=":
            cF = IF !== KF
        }
        return cF
      }
    }
    var kF = IF(43351),
      QF = IF(43343);
    const YF = /defined\s*?\((.+?)\)/g,
      zF = /defined\s*?\[(.+?)\]/g,
      BF = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      JF = /__decl__/,
      SF = /light\{X\}.(\w*)/g,
      VF = /\{X\}/g,
      tF = [],
      RF = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function pF(FF) {
      FF.processor && FF.processor.initializeShaders && FF.processor.initializeShaders(FF.processingContext)
    }

    function fF(FF, cF, IF, KF) {
      cF.processor?.preProcessShaderCode && (FF = cF.processor.preProcessShaderCode(FF, cF.isFragment)), qF(FF, cF, (FF => {
        cF.processCodeAfterIncludes && (FF = cF.processCodeAfterIncludes(cF.isFragment ? "fragment" : "vertex", FF, cF.defines));
        const sF = function(FF, cF, IF) {
          let KF = function(FF, cF) {
            if (cF.processor?.noPrecision) return FF;
            const IF = cF.shouldUseHighPrecisionShader; - 1 === FF.indexOf("precision highp float") ? FF = IF ? "precision highp float;\n" + FF : "precision mediump float;\n" + FF : IF || (FF = FF.replace("precision highp float", "precision mediump float"));
            return FF
          }(FF, cF);
          if (!cF.processor) return KF;
          if (0 === cF.processor.shaderLanguage && -1 !== KF.indexOf("#version 3") && (KF = KF.replace("#version 300 es", ""), !cF.processor.parseGLES3)) return KF;
          const sF = cF.defines,
            AF = aF(cF, IF);
          cF.processor.preProcessor && (KF = cF.processor.preProcessor(KF, sF, AF, cF.isFragment, cF.processingContext));
          const uF = {};
          KF = xF(KF, AF, cF, uF), cF.processor.postProcessor && (KF = cF.processor.postProcessor(KF, sF, cF.isFragment, cF.processingContext, IF ? {
            drawBuffersExtensionDisabled: !IF.getCaps().drawBuffersExtension
          } : {}, AF, uF));
          IF?._features.needShaderCodeInlining && (KF = IF.inlineShaderCode(KF));
          return KF
        }(FF, cF, KF);
        IF(sF, FF)
      }))
    }

    function MF(FF, cF, IF) {
      return IF.processor && IF.processor.finalizeShaders ? IF.processor.finalizeShaders(FF, cF, IF.processingContext) : {
        vertexCode: FF,
        fragmentCode: cF
      }
    }

    function eF(FF) {
      const cF = /defined\((.+)\)/.exec(FF);
      if (cF && cF.length) return new bF(cF[1].trim(), "!" === FF[0]);
      const IF = ["==", "!=", ">=", "<=", "<", ">"];
      let KF = "",
        sF = 0;
      for (KF of IF)
        if (sF = FF.indexOf(KF), sF > -1) break;
      if (-1 === sF) return new bF(FF);
      const AF = FF.substring(0, sF).trim(),
        uF = FF.substring(sF + KF.length).trim();
      return new GF(AF, KF, uF)
    }

    function DF(FF, cF) {
      const IF = new uF,
        KF = FF.substring(0, cF);
      let sF = FF.substring(cF);
      return sF = sF.substring(0, (sF.indexOf("//") + 1 || sF.length + 1) - 1).trim(), IF.testExpression = "#ifdef" === KF ? new bF(sF) : "#ifndef" === KF ? new bF(sF, !0) : function(FF) {
        FF = FF.replace(YF, "defined[$1]");
        const cF = iF.infixToPostfix(FF),
          IF = [];
        for (const sF of cF)
          if ("||" !== sF && "&&" !== sF) IF.push(sF);
          else if (IF.length >= 2) {
          let FF = IF[IF.length - 1],
            cF = IF[IF.length - 2];
          IF.length -= 2;
          const KF = "&&" == sF ? new rF : new oF;
          "string" === typeof FF && (FF = FF.replace(zF, "defined($1)")), "string" === typeof cF && (cF = cF.replace(zF, "defined($1)")), KF.leftOperand = "string" === typeof cF ? eF(cF) : cF, KF.rightOperand = "string" === typeof FF ? eF(FF) : FF, IF.push(KF)
        }
        let KF = IF[IF.length - 1];
        return "string" === typeof KF && (KF = KF.replace(zF, "defined($1)")), "string" === typeof KF ? eF(KF) : KF
      }(sF), IF
    }

    function LF(FF, cF, IF, sF) {
      let AF;
      for (; CF(FF, IF, sF);) {
        AF = FF.currentLine;
        const uF = AF.substring(0, 5).toLowerCase();
        if ("#else" === uF) {
          const IF = new KF;
          return cF.children.push(IF), void CF(FF, IF, sF)
        }
        if ("#elif" === uF) {
          const FF = DF(AF, 5);
          cF.children.push(FF), IF = FF
        }
      }
    }

    function CF(FF, cF, IF) {
      for (; FF.canRead;) {
        FF.lineIndex++;
        const sF = FF.currentLine;
        if (sF.indexOf("#") >= 0) {
          const KF = RF.exec(sF);
          if (KF && KF.length) {
            switch (KF[0]) {
              case "#ifdef": {
                const KF = new AF;
                cF.children.push(KF);
                const uF = DF(sF, 6);
                KF.children.push(uF), LF(FF, KF, uF, IF);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const KF = new AF;
                cF.children.push(KF);
                const uF = DF(sF, 7);
                KF.children.push(uF), LF(FF, KF, uF, IF);
                break
              }
              case "#if": {
                const KF = new AF,
                  uF = DF(sF, 3);
                cF.children.push(KF), KF.children.push(uF), LF(FF, KF, uF, IF);
                break
              }
            }
            continue
          }
        }
        const uF = new KF;
        if (uF.line = sF, cF.children.push(uF), "#" === sF[0] && "d" === sF[1]) {
          const FF = sF.replace(";", "").split(" ");
          uF.additionalDefineKey = FF[1], 3 === FF.length && (uF.additionalDefineValue = FF[2])
        }
      }
      return !1
    }

    function xF(FF, cF, IF, AF) {
      const uF = new KF,
        iF = new sF;
      return iF.lineIndex = -1, iF.lines = FF.split("\n"), CF(iF, uF, AF), uF.process(cF, IF, AF)
    }

    function aF(FF, cF) {
      const IF = FF.defines,
        KF = {};
      for (const sF of IF) {
        const FF = sF.replace("#define", "").replace(";", "").trim().split(" ");
        KF[FF[0]] = FF.length > 1 ? FF[1] : ""
      }
      return 0 === FF.processor?.shaderLanguage && (KF.GL_ES = "true"), KF.__VERSION__ = FF.version, KF[FF.platformName] = "true", (0, QF.i)(KF, cF?.isNDCHalfZRange, cF?.RuF, cF?.useExactSrgbConversions), KF
    }

    function qF(FF, cF, IF) {
      let KF;
      for (tF.length = 0; null !== (KF = BF.exec(FF));) tF.push(KF);
      let sF = [FF],
        AF = !1;
      for (const iF of tF) {
        let FF = iF[1];
        if (-1 !== FF.indexOf("__decl__") && (FF = FF.replace(JF, ""), cF.supportsUniformBuffers && (FF = FF.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), FF += "Declaration"), !cF.includesShadersStore[FF]) {
          const KF = cF.shadersRepository + "ShadersInclude/" + FF + ".fx";
          return void PF.loadFile(KF, (KF => {
            cF.includesShadersStore[FF] = KF, qF(sF.join(""), cF, IF)
          }))
        } {
          let IF = cF.includesShadersStore[FF];
          if (iF[2]) {
            const FF = iF[3].split(",");
            for (let cF = 0; cF < FF.length; cF += 2) {
              const KF = new RegExp(FF[cF], "g"),
                sF = FF[cF + 1];
              IF = IF.replace(KF, sF)
            }
          }
          if (iF[4]) {
            const FF = iF[5];
            if (-1 !== FF.indexOf("..")) {
              const KF = FF.split(".."),
                sF = parseInt(KF[0]);
              let AF = parseInt(KF[1]),
                uF = IF.slice(0);
              IF = "", isNaN(AF) && (AF = cF.indexParameters[KF[1]]);
              for (let FF = sF; FF < AF; FF++) cF.supportsUniformBuffers || (uF = uF.replace(SF, ((FF, cF) => cF + "{X}"))), IF += uF.replace(VF, FF.toString()) + "\n"
            } else cF.supportsUniformBuffers || (IF = IF.replace(SF, ((FF, cF) => cF + "{X}"))), IF = IF.replace(VF, FF)
          }
          const KF = [];
          for (const FF of sF) {
            const cF = FF.split(iF[0]);
            for (let FF = 0; FF < cF.length - 1; FF++) KF.push(cF[FF]), KF.push(IF);
            KF.push(cF[cF.length - 1])
          }
          sF = KF, AF = AF || IF.indexOf("#include<") >= 0 || IF.indexOf("#include <") >= 0
        }
      }
      tF.length = 0;
      const uF = sF.join("");
      AF ? qF(uF.toString(), cF, IF) : IF(uF)
    }
    const PF = {
      loadFile: (FF, cF, IF, KF, sF, AF) => {
        throw (0, kF.j)("FileTools")
      }
    }
  },
  43343: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      g: () => AF,
      i: () => iF,
      j: () => uF,
      k: () => bF
    });
    var KF = IF(43351);
    const sF = {};

    function AF(FF, cF) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (cF ? cF + "\n" : "") + FF
    }

    function uF(FF, cF, IF, AF, uF, iF, bF) {
      const oF = bF || sF.loadFile;
      if (!oF) throw (0, KF.j)("FileTools");
      return oF(FF, cF, IF, AF, uF, iF)
    }

    function iF(FF, cF, IF, KF) {
      if (FF) return cF ? FF.IS_NDC_HALF_ZRANGE = "" : delete FF.IS_NDC_HALF_ZRANGE, IF ? FF.USE_REVERSE_DEPTHBUFFER = "" : delete FF.USE_REVERSE_DEPTHBUFFER, void(KF ? FF.USE_EXACT_SRGB_CONVERSIONS = "" : delete FF.USE_EXACT_SRGB_CONVERSIONS);
      {
        let FF = "";
        return cF && (FF += "#define IS_NDC_HALF_ZRANGE"), IF && (FF && (FF += "\n"), FF += "#define USE_REVERSE_DEPTHBUFFER"), KF && (FF && (FF += "\n"), FF += "#define USE_EXACT_SRGB_CONVERSIONS"), FF
      }
    }

    function bF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        KF = arguments.length > 3 ? arguments[3] : void 0;
      switch (FF) {
        case 3: {
          const FF = new Int8Array(cF);
          return KF && FF.set(new Int8Array(KF)), FF
        }
        case 0: {
          const FF = new Uint8Array(cF);
          return KF && FF.set(new Uint8Array(KF)), FF
        }
        case 4: {
          const FF = "number" !== typeof cF ? new Int16Array(cF) : new Int16Array(IF ? cF / 2 : cF);
          return KF && FF.set(new Int16Array(KF)), FF
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const FF = "number" !== typeof cF ? new Uint16Array(cF) : new Uint16Array(IF ? cF / 2 : cF);
          return KF && FF.set(new Uint16Array(KF)), FF
        }
        case 6: {
          const FF = "number" !== typeof cF ? new Int32Array(cF) : new Int32Array(IF ? cF / 4 : cF);
          return KF && FF.set(new Int32Array(KF)), FF
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const FF = "number" !== typeof cF ? new Uint32Array(cF) : new Uint32Array(IF ? cF / 4 : cF);
          return KF && FF.set(new Uint32Array(KF)), FF
        }
        case 1: {
          const FF = "number" !== typeof cF ? new Float32Array(cF) : new Float32Array(IF ? cF / 4 : cF);
          return KF && FF.set(new Float32Array(KF)), FF
        }
      }
      const sF = new Uint8Array(cF);
      return KF && sF.set(new Uint8Array(KF)), sF
    }
  },
  43351: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      e: () => rF,
      h: () => bF,
      j: () => sF
    });
    const KF = {};

    function sF(FF) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !KF[FF]) return KF[FF] = !0, `${FF} needs to be imported before as it contains a side-effect required by your code.`
    }
    const AF = {};
    let uF = !1,
      iF = 0;

    function bF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const KF = function() {
        if ((IF || uF) && 0 === iF) {
          const IF = `${FF}.${cF}`;
          AF[IF] || (AF[IF] = !0, console.warn(`[Babylon.js] ${IF}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return KF.__isSideEffectStub = !0, KF
    }

    function oF(FF) {
      return !!FF && !FF.__isSideEffectStub
    }

    function rF(FF, cF) {
      return {
        get() {},
        set(FF) {
          Object.defineProperty(this, cF, {
            value: FF,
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
  43328: (FF, cF, IF) => {
    function KF() {
      return "undefined" !== typeof window
    }

    function sF() {
      return "undefined" !== typeof navigator
    }

    function AF() {
      return "undefined" !== typeof document
    }

    function uF(FF) {
      let cF = "",
        IF = FF.firstChild;
      for (; IF;) 3 === IF.nodeType && (cF += IF.textContent), IF = IF.nextSibling;
      return cF
    }
    IF.d(cF, {
      b: () => uF,
      d: () => AF,
      g: () => sF,
      k: () => KF
    })
  },
  43513: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      i: () => sF,
      m: () => AF
    });
    class KF extends Error {}
    KF._setPrototypeOf = Object.setPrototypeOf || ((FF, cF) => (FF.__proto__ = cF, FF));
    const sF = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class AF extends KF {
      constructor(FF, cF, IF) {
        super(FF), this.errorCode = cF, this.innerError = IF, this.name = "RuntimeError", KF._setPrototypeOf(this, AF.prototype)
      }
    }
  },
  43507: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => aF,
      e: () => VF,
      h: () => DF,
      k: () => CF,
      m: () => MF,
      o: () => pF,
      s: () => fF,
      w: () => XF,
      z: () => eF,
      C: () => tF
    });
    var KF = IF(43511),
      sF = IF(43328),
      AF = IF(40097);
    class uF {}
    uF.FilesToLoad = {};
    var iF = IF(43513),
      bF = IF(43518),
      oF = IF(40093),
      rF = IF(43343),
      GF = IF(43353),
      kF = IF(41720),
      QF = IF(43358),
      YF = IF(43527);
    const zF = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class BF extends iF.m {
      constructor(FF, cF) {
        super(FF, iF.i.LoadFileError), this.name = "LoadFileError", iF.e._setPrototypeOf(this, BF.prototype), cF instanceof KF.d ? this.request = cF : this.file = cF
      }
    }
    class JF extends iF.m {
      constructor(FF, cF) {
        super(FF, iF.i.RequestFileError), this.request = cF, this.name = "RequestFileError", iF.e._setPrototypeOf(this, JF.prototype)
      }
    }
    class SF extends iF.m {
      constructor(FF, cF) {
        super(FF, iF.i.ReadFileError), this.file = cF, this.name = "ReadFileError", iF.e._setPrototypeOf(this, SF.prototype)
      }
    }
    const VF = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (IF, KF, sF) => 0 !== KF.status || sF >= FF || -1 !== IF.indexOf("file:") ? -1 : Math.pow(2, sF) * cF
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: FF => FF,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: FF => FF,
        CleanUrl: FF => FF = FF.replace(/#/gm, "%23")
      },
      tF = (FF, cF) => {
        if ((!FF || 0 !== FF.indexOf("data:")) && VF.CorsBehavior)
          if ("string" === typeof VF.CorsBehavior || VF.CorsBehavior instanceof String) cF.crossOrigin = VF.CorsBehavior;
          else {
            const IF = VF.CorsBehavior(FF);
            IF && (cF.crossOrigin = IF)
          }
      },
      RF = {
        getRequiredSize: null
      },
      pF = function(FF, cF, IF, sF) {
        let AF, iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          rF = arguments.length > 5 ? arguments[5] : void 0,
          GF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oF.e.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !GF?._features.forceBitmapOverHTMLImageElement) return IF("LoadImage is only supported in web or BabylonNative environments."), null;
        if (GF?._features.forceBitmapOverHTMLImageElement && "string" !== typeof FF && "undefined" !== typeof Blob) {
          let KF;
          if (FF instanceof Blob) KF = FF;
          else {
            const cF = FF instanceof ArrayBuffer ? FF : (0, YF.k)(FF);
            KF = new Blob([cF], {
              type: iF
            })
          }
          return GF.createImageBitmap(KF, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...rF
          }).then(cF).catch((cF => {
            IF && IF("Error while trying to load image: " + FF, cF)
          })), null
        }
        let kF = !1;
        if (FF instanceof ArrayBuffer || ArrayBuffer.isView(FF))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let cF;
            cF = FF instanceof ArrayBuffer ? FF : (0, YF.k)(FF), AF = URL.createObjectURL(new Blob([cF], {
              type: iF
            })), kF = !0
          } else AF = `data:${iF};base64,` + (0, bF.k)(FF);
        else FF instanceof Blob ? (AF = URL.createObjectURL(FF), kF = !0) : (AF = VF.CleanUrl(FF), AF = VF.PreprocessUrl(AF));
        const QF = cF => {
          if (IF) {
            const KF = AF || FF.toString();
            IF(`Error while trying to load image: ${0===KF.indexOf("http")||KF.length<=128?KF:KF.slice(0,128)+"..."}`, cF)
          }
        };
        if (GF?._features.forceBitmapOverHTMLImageElement) return MF(AF, (KF => {
          GF.createImageBitmap(new Blob([KF], {
            type: iF
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...rF
          }).then((FF => {
            cF(FF), kF && URL.revokeObjectURL(AF)
          })).catch((cF => {
            IF && IF("Error while trying to load image: " + FF, cF)
          }))
        }), void 0, sF || void 0, !0, ((FF, cF) => {
          QF(cF)
        })), null;
        const zF = new Image;
        if (RF.getRequiredSize) {
          const cF = RF.getRequiredSize(FF);
          cF.width && (zF.width = cF.width), cF.height && (zF.height = cF.height)
        }
        tF(AF, zF);
        const BF = [],
          JF = () => {
            for (const FF of BF) FF.target.removeEventListener(FF.name, FF.handler);
            BF.length = 0
          };
        BF.push({
          target: zF,
          name: "load",
          handler: () => {
            JF(), cF(zF), kF && zF.src && URL.revokeObjectURL(zF.src)
          }
        }), BF.push({
          target: zF,
          name: "error",
          handler: FF => {
            JF(), QF(FF), kF && zF.src && URL.revokeObjectURL(zF.src)
          }
        }), BF.push({
          target: document,
          name: "securitypolicyviolation",
          handler: FF => {
            if (FF.blockedURI !== zF.src || "MG" === FF.disposition) return;
            JF();
            const cF = new Error(`CSP violation of policy ${FF.effectiveDirective} ${FF.blockedURI}. Current policy is ${FF.originalPolicy}`);
            oF.e.UseFallbackTexture = !1, QF(cF), kF && zF.src && URL.revokeObjectURL(zF.src), zF.src = ""
          }
        }), (() => {
          for (const FF of BF) FF.target.addEventListener(FF.name, FF.handler)
        })();
        const SF = "blob:" === AF.substring(0, 5),
          pF = "data:" === AF.substring(0, 5),
          fF = () => {
            SF || pF || !KF.d.IsCustomRequestAvailable ? zF.src = AF : MF(AF, ((FF, cF, IF) => {
              const KF = new Blob([FF], {
                  type: !iF && IF ? IF : iF
                }),
                sF = URL.createObjectURL(KF);
              kF = !0, zF.src = sF
            }), void 0, sF || void 0, !0, ((FF, cF) => {
              QF(cF)
            }))
          },
          eF = () => {
            sF && sF.loadImage(AF, zF)
          };
        if (!SF && !pF && sF && sF.enableTexturesOffline) sF.open(eF, fF);
        else {
          if (-1 !== AF.indexOf("file:")) {
            const FF = decodeURIComponent(AF.substring(5).toLowerCase());
            if (uF.FilesToLoad[FF] && "undefined" !== typeof URL) {
              try {
                let cF;
                try {
                  cF = URL.createObjectURL(uF.FilesToLoad[FF])
                } catch (DF) {
                  cF = URL.createObjectURL(uF.FilesToLoad[FF])
                }
                zF.src = cF, kF = !0
              } catch (LF) {
                zF.src = ""
              }
              return zF
            }
          }
          fF()
        }
        return zF
      },
      fF = (FF, cF, IF, KF, sF) => {
        const uF = new FileReader,
          iF = {
            onCompleteObservable: new AF.c,
            abort: () => uF.abort()
          };
        return uF.onloadend = () => iF.onCompleteObservable.notifyObservers(iF), sF && (uF.onerror = () => {
          sF(new SF(`Unable to read ${FF.name}`, FF))
        }), uF.onload = FF => {
          cF(FF.target.result)
        }, IF && (uF.onprogress = IF), KF ? uF.readAsArrayBuffer(FF) : uF.readAsText(FF), iF
      },
      MF = (FF, cF, IF, KF, sF, bF, oF) => {
        if (FF.name) return fF(FF, cF, IF, sF, bF ? FF => {
          bF(void 0, FF)
        } : void 0);
        const rF = FF;
        if (-1 !== rF.indexOf("file:")) {
          let FF = decodeURIComponent(rF.substring(5).toLowerCase());
          0 === FF.indexOf("./") && (FF = FF.substring(2));
          const KF = uF.FilesToLoad[FF];
          if (KF) return fF(KF, cF, IF, sF, bF ? FF => bF(void 0, new BF(FF.message, FF.file)) : void 0)
        }
        const {
          match: GF,
          type: YF
        } = xF(rF);
        if (GF) {
          const FF = {
            onCompleteObservable: new AF.c,
            abort: () => () => {}
          };
          try {
            const FF = sF ? aF(rF) : qF(rF);
            cF(FF, void 0, YF)
          } catch (iF) {
            bF ? bF(void 0, iF) : kF.e.Error(iF.message || "Failed to parse the Data URL")
          }
          return QF.b.SetImmediate((() => {
            FF.onCompleteObservable.notifyObservers(FF)
          })), FF
        }
        return eF(rF, ((FF, IF) => {
          cF(FF, IF?.responseURL, IF?.getResponseHeader("content-type"))
        }), IF, KF, sF, bF ? FF => {
          bF(FF.request, new BF(FF.message, FF.request))
        } : void 0, oF)
      },
      eF = (FF, cF, IF, uF, iF, bF, rF) => {
        null !== uF && (uF ?? (uF = oF.e.LastCreatedScene?.offlineProvider)), FF = VF.CleanUrl(FF), FF = VF.PreprocessUrl(FF);
        const GF = VF.BaseUrl + FF;
        let QF = !1;
        const YF = {
            onCompleteObservable: new AF.c,
            abort: () => QF = !0
          },
          zF = () => {
            let FF, AF = new KF.d,
              uF = null;
            const oF = () => {
              AF && (IF && AF.removeEventListener("progress", IF), FF && AF.removeEventListener("readystatechange", FF), AF.removeEventListener("loadend", zF))
            };
            let zF = () => {
              oF(), YF.onCompleteObservable.notifyObservers(YF), YF.onCompleteObservable.clear(), IF = void 0, FF = null, zF = null, bF = void 0, rF = void 0, cF = void 0
            };
            YF.abort = () => {
              QF = !0, zF && zF(), AF && AF.readyState !== (XMLHttpRequest.DONE || 4) && AF.abort(), null !== uF && (clearTimeout(uF), uF = null), AF = null
            };
            const BF = FF => {
                const cF = FF.message || "Unknown error";
                bF && AF ? bF(new JF(cF, AF)) : kF.e.Error(cF)
              },
              SF = kF => {
                if (AF) {
                  if (AF.open("GET", GF), rF) try {
                    rF(AF)
                  } catch (YF) {
                    return void BF(YF)
                  }
                  iF && (AF.responseType = "arraybuffer"), IF && AF.addEventListener("progress", IF), zF && AF.addEventListener("loadend", zF), FF = () => {
                    if (!QF && AF && AF.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (FF && AF.removeEventListener("readystatechange", FF), AF.status >= 200 && AF.status < 300 || 0 === AF.status && (!(0, sF.k)() || LF())) {
                        const FF = iF ? AF.response : AF.responseText;
                        if (null !== FF) {
                          try {
                            cF && cF(FF, AF)
                          } catch (YF) {
                            BF(YF)
                          }
                          return
                        }
                      }
                      const IF = VF.DefaultRetryStrategy;
                      if (IF) {
                        const FF = IF(GF, AF, kF);
                        if (-1 !== FF) return oF(), AF = new KF.d, void(uF = setTimeout((() => SF(kF + 1)), FF))
                      }
                      const rF = new JF("Error status: " + AF.status + " " + AF.statusText + " - Unable to load " + GF, AF);
                      bF && bF(rF)
                    }
                  }, AF.addEventListener("readystatechange", FF), AF.send()
                }
              };
            SF(0)
          };
        if (uF && uF.enableSceneOffline && !FF.startsWith("blob:")) {
          const KF = FF => {
              FF && FF.status > 400 ? bF && bF(FF) : zF()
            },
            sF = () => {
              uF && uF.loadFile(VF.BaseUrl + FF, (FF => {
                !QF && cF && cF(FF), YF.onCompleteObservable.notifyObservers(YF)
              }), IF ? FF => {
                !QF && IF && IF(FF)
              } : void 0, KF, iF)
            };
          uF.open(sF, KF)
        } else zF();
        return YF
      },
      DF = FF => {
        const {
          match: cF,
          type: IF
        } = xF(FF);
        if (cF) return IF || void 0;
        const KF = FF.lastIndexOf(".");
        switch (FF.substring(KF + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "sZ":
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
      LF = () => "undefined" !== typeof location && "file:" === location.protocol,
      CF = FF => zF.test(FF),
      xF = FF => {
        const cF = zF.exec(FF);
        if (null === cF || 0 === cF.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: cF[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function aF(FF) {
      return (0, bF.e)(FF.split(",")[1])
    }
    const qF = FF => (0, bF.h)(FF.split(",")[1]);
    let PF;
    const TF = (FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) => {
      PF = {
        DecodeBase64UrlToBinary: FF,
        DecodeBase64UrlToString: cF,
        DefaultRetryStrategy: IF.DefaultRetryStrategy,
        BaseUrl: IF.BaseUrl,
        CorsBehavior: IF.CorsBehavior,
        PreprocessUrl: IF.PreprocessUrl,
        IsBase64DataUrl: KF,
        IsFileURL: sF,
        LoadFile: AF,
        LoadImage: uF,
        ReadFile: iF,
        RequestFile: bF,
        SetCorsBehavior: oF
      }, Object.defineProperty(PF, "DefaultRetryStrategy", {
        get: function() {
          return IF.DefaultRetryStrategy
        },
        set: function(FF) {
          IF.DefaultRetryStrategy = FF
        }
      }), Object.defineProperty(PF, "BaseUrl", {
        get: function() {
          return IF.BaseUrl
        },
        set: function(FF) {
          IF.BaseUrl = FF
        }
      }), Object.defineProperty(PF, "PreprocessUrl", {
        get: function() {
          return IF.PreprocessUrl
        },
        set: function(FF) {
          IF.PreprocessUrl = FF
        }
      }), Object.defineProperty(PF, "CorsBehavior", {
        get: function() {
          return IF.CorsBehavior
        },
        set: function(FF) {
          IF.CorsBehavior = FF
        }
      })
    };
    let dF = !1;

    function XF() {
      dF || (dF = !0, TF(aF, qF, VF, CF, LF, MF, pF, fF, eF, tF), rF.e.loadFile = MF, rF.e.loadImage = pF, GF.k.loadFile = MF)
    }
  },
  43529: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      g: () => AF,
      j: () => uF
    });
    let KF = null;

    function sF() {
      if (KF) return KF;
      const FF = new ArrayBuffer(4),
        cF = new Float32Array(FF),
        IF = new Uint32Array(FF),
        sF = new Uint32Array(512),
        AF = new Uint32Array(512);
      for (let KF = 0; KF < 256; ++KF) {
        const FF = KF - 127;
        FF < -24 ? (sF[KF] = 0, sF[256 | KF] = 32768, AF[KF] = 24, AF[256 | KF] = 24) : FF < -14 ? (sF[KF] = 1024 >> -FF - 14, sF[256 | KF] = 1024 >> -FF - 14 | 32768, AF[KF] = -FF - 1, AF[256 | KF] = -FF - 1) : FF <= 15 ? (sF[KF] = FF + 15 << 10, sF[256 | KF] = FF + 15 << 10 | 32768, AF[KF] = 13, AF[256 | KF] = 13) : FF < 128 ? (sF[KF] = 31744, sF[256 | KF] = 64512, AF[KF] = 24, AF[256 | KF] = 24) : (sF[KF] = 31744, sF[256 | KF] = 64512, AF[KF] = 13, AF[256 | KF] = 13)
      }
      const uF = new Uint32Array(2048),
        iF = new Uint32Array(64),
        bF = new Uint32Array(64);
      for (let KF = 1; KF < 1024; ++KF) {
        let FF = KF << 13,
          cF = 0;
        for (; 0 === (8388608 & FF);) FF <<= 1, cF -= 8388608;
        FF &= -8388609, cF += 947912704, uF[KF] = FF | cF
      }
      for (let KF = 1024; KF < 2048; ++KF) uF[KF] = 939524096 + (KF - 1024 << 13);
      for (let KF = 1; KF < 31; ++KF) iF[KF] = KF << 23;
      iF[31] = 1199570944, iF[32] = 2147483648;
      for (let KF = 33; KF < 63; ++KF) iF[KF] = 2147483648 + (KF - 32 << 23);
      iF[63] = 3347054592;
      for (let KF = 1; KF < 64; ++KF) 32 !== KF && (bF[KF] = 1024);
      return KF = {
        floatView: cF,
        uint32View: IF,
        baseTable: sF,
        shiftTable: AF,
        mantissaTable: uF,
        exponentTable: iF,
        offsetTable: bF
      }, KF
    }
    const AF = 65504;

    function uF(FF) {
      const cF = sF();
      cF.floatView[0] = FF;
      const IF = cF.uint32View[0],
        KF = IF >> 23 & 511;
      return cF.baseTable[KF] + ((8388607 & IF) >> cF.shiftTable[KF])
    }

    function iF(FF) {
      const cF = sF();
      return cF.uint32View[0] = cF.mantissaTable[cF.offsetTable[FF >> 10] + (1023 & FF)] + cF.exponentTable[FF >> 10], cF.floatView[0]
    }
  },
  43518: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      h: () => sF,
      k: () => KF
    });
    const KF = FF => {
        const cF = ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF);
        return "function" === typeof cF.toBase64 ? cF.toBase64() : function(FF) {
          const cF = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let IF, KF, sF, AF, uF, iF, bF, oF = "",
            rF = 0;
          for (; rF < FF.length;) IF = FF[rF++], KF = rF < FF.length ? FF[rF++] : Number.NaN, sF = rF < FF.length ? FF[rF++] : Number.NaN, AF = IF >> 2, uF = (3 & IF) << 4 | KF >> 4, iF = (15 & KF) << 2 | sF >> 6, bF = 63 & sF, isNaN(KF) ? iF = bF = 64 : isNaN(sF) && (bF = 64), oF += cF.charAt(AF) + cF.charAt(uF) + cF.charAt(iF) + cF.charAt(bF);
          return oF
        }(cF)
      },
      sF = FF => atob(FF),
      AF = FF => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(FF).buffer : function(FF) {
        const cF = sF(FF),
          IF = cF.length,
          KF = new Uint8Array(new ArrayBuffer(IF));
        for (let sF = 0; sF < IF; sF++) KF[sF] = cF.charCodeAt(sF);
        return KF.buffer
      }(FF)
  },
  43358: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      c: () => uF
    });
    let KF = [];
    class sF {
      static SetImmediate(FF) {
        0 === KF.length && setTimeout((() => {
          const FF = KF;
          KF = [];
          for (const cF of FF) cF()
        }), 1), KF.push(FF)
      }
    }

    function AF(FF, cF, IF) {
      try {
        if (FF()) return cF(), !0
      } catch (KF) {
        return IF?.(KF), !0
      }
      return !1
    }
    const uF = function(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        uF = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && AF(FF, cF, IF)) return null;
      const iF = setInterval((() => {
        AF(FF, cF, IF) ? clearInterval(iF) : (sF -= KF, sF < 0 && (clearInterval(iF), IF?.(new Error("Operation timed out after maximum retries. " + (uF || "")), !0)))
      }), KF);
      return () => clearInterval(iF)
    }
  },
  43511: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    class KF {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(KF.CustomRequestHeaders).length > 0 || KF.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(FF) {
        return FF = (FF = FF.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(FF) {
        return KF.SkipRequestModificationForBabylonCDN && (FF.includes("preview.babylonjs.com") || FF.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(FF) {
        const cF = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (KF._ShouldSkipRequestModifications(FF)) return {
          url: FF,
          headers: cF
        };
        for (const sF in KF.CustomRequestHeaders) {
          const FF = KF.CustomRequestHeaders[sF];
          FF && (cF[sF] = FF)
        }
        const IF = {
          setRequestHeader: (FF, IF) => {
            cF[FF] = IF
          }
        };
        for (const sF of KF.CustomRequestModifiers) {
          if (KF._ShouldSkipRequestModifications(FF)) break;
          const cF = sF(IF, FF);
          "string" === typeof cF && (FF = cF)
        }
        return {
          url: FF,
          headers: cF
        }
      }
      static async FetchAsync(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const IF = cF.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: sF,
            headers: AF
          } = KF._CollectCustomizations(KF._CleanUrl(FF), cF.headers ?? {});
          return await fetch(sF, {
            method: IF,
            headers: AF,
            body: cF.body ?? void 0
          })
        }
        return await new Promise(((sF, AF) => {
          const uF = new KF;
          uF.responseType = "arraybuffer", uF.addEventListener("readystatechange", (() => {
            if (4 === uF.readyState)
              if (uF.status >= 200 && uF.status < 300) {
                const FF = "undefined" !== typeof Headers ? new Headers : void 0,
                  cF = uF.getResponseHeader("Content-Type");
                cF && FF && FF.set("Content-Type", cF), "undefined" !== typeof Response ? sF(new Response(uF.response, {
                  status: uF.status,
                  statusText: uF.statusText,
                  headers: FF
                })) : sF({
                  ok: !0,
                  status: uF.status,
                  statusText: uF.statusText,
                  headers: {
                    get: FF => uF.getResponseHeader(FF)
                  },
                  arrayBuffer: async () => await Promise.resolve(uF.response)
                })
              } else AF(new Error(`HTTP ${uF.status} loading '${uF.requestURL}': ${uF.statusText}`))
          })), uF.open(IF, FF, cF.headers), uF.send(cF.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(FF) {
        this._xhr.onprogress = FF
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
      set responseType(FF) {
        this._xhr.responseType = FF
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(FF) {
        this._xhr.timeout = FF
      }
      addEventListener(FF, cF, IF) {
        this._xhr.addEventListener(FF, cF, IF)
      }
      removeEventListener(FF, cF, IF) {
        this._xhr.removeEventListener(FF, cF, IF)
      }
      abort() {
        this._xhr.abort()
      }
      send(FF) {
        this._xhr.send(FF)
      }
      open(FF, cF, IF) {
        const {
          url: sF,
          headers: AF
        } = KF._CollectCustomizations(cF, IF);
        this._requestURL = KF._CleanUrl(sF), this._xhr.open(FF, this._requestURL, !0);
        for (const KF in AF) this._xhr.setRequestHeader(KF, AF[KF])
      }
      setRequestHeader(FF, cF) {
        this._xhr.setRequestHeader(FF, cF)
      }
      getResponseHeader(FF) {
        return this._xhr.getResponseHeader(FF)
      }
    }
    KF.CustomRequestHeaders = {}, KF.CustomRequestModifiers = new Array, KF.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);