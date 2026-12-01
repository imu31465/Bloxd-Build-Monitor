export const id = 302;
export const ids = [302];
export const modules = {
  42878: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF,
      e: () => qF,
      f: () => KF,
      h: () => iF,
      l: () => zF,
      o: () => tF,
      s: () => CF
    });
    var HF = pF(41093),
      oF = pF(42882);

    function vF(FF, jF, pF, HF) {
      switch (jF) {
        case 5120: {
          let jF = FF.getInt8(pF);
          return HF && (jF = Math.max(jF / 127, -1)), jF
        }
        case 5121: {
          let jF = FF.getUint8(pF);
          return HF && (jF /= 255), jF
        }
        case 5122: {
          let jF = FF.getInt16(pF, !0);
          return HF && (jF = Math.max(jF / 32767, -1)), jF
        }
        case 5123: {
          let jF = FF.getUint16(pF, !0);
          return HF && (jF /= 65535), jF
        }
        case 5131:
          return (0, oF.c)(FF.getUint16(pF, !0));
        case 5124:
          return FF.getInt32(pF, !0);
        case 5125:
          return FF.getUint32(pF, !0);
        case 5126:
          return FF.getFloat32(pF, !0);
        default:
          throw new Error(`Invalid component type ${jF}`)
      }
    }

    function WF(FF, jF, pF, HF, vF) {
      switch (jF) {
        case 5120:
          HF && (vF = Math.round(127 * vF)), FF.setInt8(pF, vF);
          break;
        case 5121:
          HF && (vF = Math.round(255 * vF)), FF.setUint8(pF, vF);
          break;
        case 5122:
          HF && (vF = Math.round(32767 * vF)), FF.setInt16(pF, vF, !0);
          break;
        case 5123:
          HF && (vF = Math.round(65535 * vF)), FF.setUint16(pF, vF, !0);
          break;
        case 5131:
          FF.setUint16(pF, (0, oF.k)(vF), !0);
          break;
        case 5124:
          FF.setInt32(pF, vF, !0);
          break;
        case 5125:
          FF.setUint32(pF, vF, !0);
          break;
        case 5126:
          FF.setFloat32(pF, vF, !0);
          break;
        default:
          throw new Error(`Invalid component type ${jF}`)
      }
    }

    function tF(FF) {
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

    function KF(FF, jF, pF, HF, oF, KF, zF, CF) {
      const qF = new Array(HF),
        gF = new Array(HF);
      if (FF instanceof Array) {
        let oF = jF / 4;
        const vF = pF / 4;
        for (let jF = 0; jF < KF; jF += HF) {
          for (let jF = 0; jF < HF; jF++) qF[jF] = gF[jF] = FF[oF + jF];
          CF(gF, jF);
          for (let jF = 0; jF < HF; jF++) qF[jF] !== gF[jF] && (FF[oF + jF] = gF[jF]);
          oF += vF
        }
      } else {
        const iF = ArrayBuffer.isView(FF) ? new DataView(FF.buffer, FF.byteOffset, FF.byteLength) : new DataView(FF),
          lF = tF(oF);
        for (let FF = 0; FF < KF; FF += HF) {
          for (let FF = 0, pF = jF; FF < HF; FF++, pF += lF) qF[FF] = gF[FF] = vF(iF, oF, pF, zF);
          CF(gF, FF);
          for (let FF = 0, pF = jF; FF < HF; FF++, pF += lF) qF[FF] !== gF[FF] && WF(iF, oF, pF, zF, gF[FF]);
          jF += pF
        }
      }
    }

    function zF(FF, jF, pF, oF, vF, WF, zF, CF) {
      const qF = jF * tF(pF),
        gF = zF * jF;
      if (5126 !== pF || vF !== qF) {
        const HF = new Float32Array(gF);
        return KF(FF, oF, vF, jF, pF, gF, WF, ((FF, pF) => {
          for (let oF = 0; oF < jF; oF++) HF[pF + oF] = FF[oF]
        })), HF
      }
      if (!(FF instanceof Array || FF instanceof Float32Array) || 0 !== oF || FF.length !== gF) {
        if (FF instanceof Array) {
          const jF = oF / 4;
          return FF.slice(jF, jF + gF)
        }
        if (ArrayBuffer.isView(FF)) {
          const jF = FF.byteOffset + oF;
          return 0 !== (3 & jF) && (HF.e.Warn("Float array must be aligned to 4-bytes border"), CF = !0), CF ? new Float32Array(FF.buffer.slice(jF, jF + gF * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(FF.buffer, jF, gF)
        }
        return new Float32Array(FF, oF, gF)
      }
      return CF ? FF.slice() : FF
    }

    function CF(FF, jF, pF, oF, vF, WF, zF) {
      const CF = tF(pF),
        qF = function(FF) {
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
        }(pF),
        gF = WF * jF;
      if (Array.isArray(FF)) {
        if (0 !== (3 & oF) || 0 !== (3 & vF)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const HF = oF / 4,
          tF = vF / 4;
        if (HF + (WF - 1) * tF + jF > FF.length) throw new Error("Last accessed index is out of bounds.");
        if (tF < jF) throw new Error("Data stride cannot be smaller than the component size.");
        if (tF !== jF) {
          const HF = new qF(gF);
          return KF(FF, oF, vF, jF, pF, gF, !1, ((FF, pF) => {
            for (let oF = 0; oF < jF; oF++) HF[pF + oF] = FF[oF]
          })), HF
        }
        return new qF(FF.slice(HF, HF + gF))
      }
      let iF, lF = oF;
      ArrayBuffer.isView(FF) ? (iF = FF.buffer, lF += FF.byteOffset) : iF = FF;
      if (lF + (WF - 1) * vF + jF * CF > iF.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const sF = jF * CF;
      if (vF < sF) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (vF !== sF) {
        const FF = new qF(gF),
          pF = new Uint8Array(iF, lF),
          HF = new Uint8Array(FF.buffer),
          oF = jF * CF;
        for (let jF = 0, tF = 0, KF = 0; jF < WF; jF++, tF += vF, KF += oF) HF.set(pF.subarray(tF, tF + oF), KF);
        return FF
      }
      return 1 !== CF && 0 !== (lF & CF - 1) && (HF.e.Warn("Array must be aligned to border of element size. Data will be copied."), zF = !0), zF ? new qF(iF.slice(lF, lF + gF * CF)) : new qF(iF, lF, gF)
    }

    function qF(FF, jF, pF, oF, vF, WF, zF, CF) {
      const qF = jF * tF(pF),
        gF = zF * jF;
      if (CF.length !== gF) throw new Error("Output length is not valid");
      if (5126 === pF && vF === qF)
        if (FF instanceof Array) {
          const jF = oF / 4;
          CF.set(FF, jF)
        } else if (ArrayBuffer.isView(FF)) {
        const jF = FF.byteOffset + oF;
        if (0 !== (3 & jF)) return HF.e.Warn("Float array must be aligned to 4-bytes border"), void CF.set(new Float32Array(FF.buffer.slice(jF, jF + gF * Float32Array.BYTES_PER_ELEMENT)));
        const pF = new Float32Array(FF.buffer, jF, gF);
        CF.set(pF)
      } else {
        const jF = new Float32Array(FF, oF, gF);
        CF.set(jF)
      } else KF(FF, oF, vF, jF, pF, gF, WF, ((FF, pF) => {
        for (let HF = 0; HF < jF; HF++) CF[pF + HF] = FF[HF]
      }))
    }

    function gF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(FF)) {
        for (let oF = 0; oF < jF; oF++)
          if (FF[pF + oF] - HF > 65535) return !0;
        return !1
      }
      return 4 === FF.BYTES_PER_ELEMENT
    }

    function iF(FF) {
      const jF = FF.buffer;
      if (jF instanceof ArrayBuffer) return FF;
      const pF = new ArrayBuffer(FF.byteLength);
      return new Uint8Array(pF).set(new Uint8Array(jF, FF.byteOffset, FF.byteLength)), pF
    }
  },
  42699: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => YF,
      g: () => bF,
      k: () => OF,
      h: () => LF,
      n: () => xF
    });
    class HF {
      constructor() {
        this.children = []
      }
      isValid(FF) {
        return !0
      }
      process(FF, jF, pF) {
        let HF = "";
        if (this.line) {
          let pF = this.line;
          const oF = jF.processor;
          if (oF) {
            oF.lineProcessor && (pF = oF.lineProcessor(pF, jF.isFragment, jF.processingContext));
            const HF = jF.processor?.attributeKeywordName ?? "attribute",
              vF = jF.isFragment && jF.processor?.varyingFragmentKeywordName ? jF.processor?.varyingFragmentKeywordName : !jF.isFragment && jF.processor?.varyingVertexKeywordName ? jF.processor?.varyingVertexKeywordName : "varying";
            if (!jF.isFragment && oF.attributeProcessor && this.line.startsWith(HF)) pF = oF.attributeProcessor(this.line, FF, jF.processingContext);
            else if (oF.varyingProcessor && (oF.varyingCheck?.(this.line, jF.isFragment) || !oF.varyingCheck && this.line.startsWith(vF))) pF = oF.varyingProcessor(this.line, jF.isFragment, FF, jF.processingContext);
            else if (oF.uniformProcessor && oF.uniformRegexp && oF.uniformRegexp.test(this.line)) jF.lookForClosingBracketForUniformBuffer || (pF = oF.uniformProcessor(this.line, jF.isFragment, FF, jF.processingContext));
            else if (oF.uniformBufferProcessor && oF.uniformBufferRegexp && oF.uniformBufferRegexp.test(this.line)) jF.lookForClosingBracketForUniformBuffer || (pF = oF.uniformBufferProcessor(this.line, jF.isFragment, jF.processingContext), jF.lookForClosingBracketForUniformBuffer = !0);
            else if (oF.textureProcessor && oF.textureRegexp && oF.textureRegexp.test(this.line)) pF = oF.textureProcessor(this.line, jF.isFragment, FF, jF.processingContext);
            else if ((oF.uniformProcessor || oF.uniformBufferProcessor) && this.line.startsWith("uniform") && !jF.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? oF.uniformProcessor && (pF = oF.uniformProcessor(this.line, jF.isFragment, FF, jF.processingContext)) : oF.uniformBufferProcessor && (pF = oF.uniformBufferProcessor(this.line, jF.isFragment, jF.processingContext), jF.lookForClosingBracketForUniformBuffer = !0)
            }
            jF.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (jF.lookForClosingBracketForUniformBuffer = !1, oF.endOfUniformBufferProcessor && (pF = oF.endOfUniformBufferProcessor(this.line, jF.isFragment, jF.processingContext)))
          }
          HF += pF + "\n"
        }
        for (const oF of this.children) HF += oF.process(FF, jF, pF);
        return this.additionalDefineKey && (FF[this.additionalDefineKey] = this.additionalDefineValue || "true", pF[this.additionalDefineKey] = FF[this.additionalDefineKey]), HF
      }
    }
    class oF {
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
        for (const jF of FF) {
          if (!jF || "\r" === jF) continue;
          if ("#" === jF[0]) {
            this._lines.push(jF);
            continue
          }
          const FF = jF.trim();
          if (!FF) continue;
          if (FF.startsWith("//")) {
            this._lines.push(jF);
            continue
          }
          const pF = FF.indexOf(";");
          if (-1 === pF) this._lines.push(FF);
          else if (pF === FF.length - 1) FF.length > 1 && this._lines.push(FF);
          else {
            const FF = jF.split(";");
            for (let jF = 0; jF < FF.length; jF++) {
              let pF = FF[jF];
              pF && (pF = pF.trim(), pF && this._lines.push(pF + (jF !== FF.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class vF extends HF {
      process(FF, jF, pF) {
        for (let HF = 0; HF < this.children.length; HF++) {
          const oF = this.children[HF];
          if (oF.isValid(FF)) return oF.process(FF, jF, pF)
        }
        return ""
      }
    }
    class WF extends HF {
      isValid(FF) {
        return this.testExpression.isTrue(FF)
      }
    }
    class tF {
      isTrue(FF) {
        return !0
      }
      static postfixToInfix(FF) {
        const jF = [];
        for (const pF of FF)
          if (void 0 === tF._OperatorPriority[pF]) jF.push(pF);
          else {
            const FF = jF[jF.length - 1],
              HF = jF[jF.length - 2];
            jF.length -= 2, jF.push(`(${HF}${pF}${FF})`)
          } return jF[jF.length - 1]
      }
      static infixToPostfix(FF) {
        const jF = tF._InfixToPostfixCache.get(FF);
        if (jF) return jF.accessTime = Date.now(), jF.result;
        if (!FF.includes("&&") && !FF.includes("||") && !FF.includes(")") && !FF.includes("(")) return [FF];
        const pF = [];
        let HF = -1;
        const oF = () => {
            CF = CF.trim(), "" !== CF && (pF.push(CF), CF = "")
          },
          vF = FF => {
            HF < tF._Stack.length - 1 && (tF._Stack[++HF] = FF)
          },
          WF = () => tF._Stack[HF],
          KF = () => -1 === HF ? "!!INVALID EXPRESSION!!" : tF._Stack[HF--];
        let zF = 0,
          CF = "";
        for (; zF < FF.length;) {
          const jF = FF.charAt(zF),
            qF = zF < FF.length - 1 ? FF.substring(zF, 2 + zF) : "";
          if ("(" === jF) CF = "", vF(jF);
          else if (")" === jF) {
            for (oF(); - 1 !== HF && "(" !== WF();) pF.push(KF());
            KF()
          } else if (tF._OperatorPriority[qF] > 1) {
            for (oF(); - 1 !== HF && tF._OperatorPriority[WF()] >= tF._OperatorPriority[qF];) pF.push(KF());
            vF(qF), zF++
          } else CF += jF;
          zF++
        }
        for (oF(); - 1 !== HF;) "(" === WF() ? KF() : pF.push(KF());
        return tF._InfixToPostfixCache.size >= tF.InfixToPostfixCacheLimitSize && tF.ClearCache(), tF._InfixToPostfixCache.set(FF, {
          result: pF,
          accessTime: Date.now()
        }), pF
      }
      static ClearCache() {
        const FF = Array.from(tF._InfixToPostfixCache.entries()).sort(((FF, jF) => FF[1].accessTime - jF[1].accessTime));
        for (let jF = 0; jF < tF.InfixToPostfixCacheCleanupSize; jF++) tF._InfixToPostfixCache.delete(FF[jF][0])
      }
    }
    tF.InfixToPostfixCacheLimitSize = 5e4, tF.InfixToPostfixCacheCleanupSize = 25e3, tF._InfixToPostfixCache = new Map, tF._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, tF._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class KF extends tF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = FF, this.not = jF
      }
      isTrue(FF) {
        let jF = void 0 !== FF[this.define];
        return this.not && (jF = !jF), jF
      }
    }
    class zF extends tF {
      isTrue(FF) {
        return this.leftOperand.isTrue(FF) || this.rightOperand.isTrue(FF)
      }
    }
    class CF extends tF {
      isTrue(FF) {
        return this.leftOperand.isTrue(FF) && this.rightOperand.isTrue(FF)
      }
    }
    class qF extends tF {
      constructor(FF, jF, pF) {
        super(), this.define = FF, this.operand = jF, this.testValue = pF
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(FF) {
        let jF = !1;
        const pF = parseInt(void 0 != FF[this.define] ? FF[this.define] : this.define),
          HF = parseInt(void 0 != FF[this.testValue] ? FF[this.testValue] : this.testValue);
        if (isNaN(pF) || isNaN(HF)) return !1;
        switch (this.operand) {
          case ">":
            jF = pF > HF;
            break;
          case "<":
            jF = pF < HF;
            break;
          case "<=":
            jF = pF <= HF;
            break;
          case ">=":
            jF = pF >= HF;
            break;
          case "==":
            jF = pF === HF;
            break;
          case "!=":
            jF = pF !== HF
        }
        return jF
      }
    }
    var gF = pF(42697),
      iF = pF(42691);
    const lF = /defined\s*?\((.+?)\)/g,
      sF = /defined\s*?\[(.+?)\]/g,
      ZF = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      yF = /__decl__/,
      JF = /light\{X\}.(\w*)/g,
      RF = /\{X\}/g,
      DF = [],
      hF = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function bF(FF) {
      FF.processor && FF.processor.initializeShaders && FF.processor.initializeShaders(FF.processingContext)
    }

    function OF(FF, jF, pF, HF) {
      jF.processor?.preProcessShaderCode && (FF = jF.processor.preProcessShaderCode(FF, jF.isFragment)), LF(FF, jF, (FF => {
        jF.processCodeAfterIncludes && (FF = jF.processCodeAfterIncludes(jF.isFragment ? "fragment" : "vertex", FF, jF.defines));
        const oF = function(FF, jF, pF) {
          let HF = function(FF, jF) {
            if (jF.processor?.noPrecision) return FF;
            const pF = jF.shouldUseHighPrecisionShader; - 1 === FF.indexOf("precision highp float") ? FF = pF ? "precision highp float;\n" + FF : "precision mediump float;\n" + FF : pF || (FF = FF.replace("precision highp float", "precision mediump float"));
            return FF
          }(FF, jF);
          if (!jF.processor) return HF;
          if (0 === jF.processor.shaderLanguage && -1 !== HF.indexOf("#version 3") && (HF = HF.replace("#version 300 es", ""), !jF.processor.parseGLES3)) return HF;
          const oF = jF.defines,
            vF = TF(jF, pF);
          jF.processor.preProcessor && (HF = jF.processor.preProcessor(HF, oF, vF, jF.isFragment, jF.processingContext));
          const WF = {};
          HF = MF(HF, vF, jF, WF), jF.processor.postProcessor && (HF = jF.processor.postProcessor(HF, oF, jF.isFragment, jF.processingContext, pF ? {
            drawBuffersExtensionDisabled: !pF.getCaps().drawBuffersExtension
          } : {}, vF, WF));
          pF?._features.needShaderCodeInlining && (HF = pF.inlineShaderCode(HF));
          return HF
        }(FF, jF, HF);
        pF(oF, FF)
      }))
    }

    function YF(FF, jF, pF) {
      return pF.processor && pF.processor.finalizeShaders ? pF.processor.finalizeShaders(FF, jF, pF.processingContext) : {
        vertexCode: FF,
        fragmentCode: jF
      }
    }

    function XF(FF) {
      const jF = /defined\((.+)\)/.exec(FF);
      if (jF && jF.length) return new KF(jF[1].trim(), "!" === FF[0]);
      const pF = ["==", "!=", ">=", "<=", "<", ">"];
      let HF = "",
        oF = 0;
      for (HF of pF)
        if (oF = FF.indexOf(HF), oF > -1) break;
      if (-1 === oF) return new KF(FF);
      const vF = FF.substring(0, oF).trim(),
        WF = FF.substring(oF + HF.length).trim();
      return new qF(vF, HF, WF)
    }

    function QF(FF, jF) {
      const pF = new WF,
        HF = FF.substring(0, jF);
      let oF = FF.substring(jF);
      return oF = oF.substring(0, (oF.indexOf("//") + 1 || oF.length + 1) - 1).trim(), pF.testExpression = "#ifdef" === HF ? new KF(oF) : "#ifndef" === HF ? new KF(oF, !0) : function(FF) {
        FF = FF.replace(lF, "defined[$1]");
        const jF = tF.infixToPostfix(FF),
          pF = [];
        for (const oF of jF)
          if ("||" !== oF && "&&" !== oF) pF.push(oF);
          else if (pF.length >= 2) {
          let FF = pF[pF.length - 1],
            jF = pF[pF.length - 2];
          pF.length -= 2;
          const HF = "&&" == oF ? new CF : new zF;
          "string" === typeof FF && (FF = FF.replace(sF, "defined($1)")), "string" === typeof jF && (jF = jF.replace(sF, "defined($1)")), HF.leftOperand = "string" === typeof jF ? XF(jF) : jF, HF.rightOperand = "string" === typeof FF ? XF(FF) : FF, pF.push(HF)
        }
        let HF = pF[pF.length - 1];
        return "string" === typeof HF && (HF = HF.replace(sF, "defined($1)")), "string" === typeof HF ? XF(HF) : HF
      }(oF), pF
    }

    function mF(FF, jF, pF, oF) {
      let vF;
      for (; IF(FF, pF, oF);) {
        vF = FF.currentLine;
        const WF = vF.substring(0, 5).toLowerCase();
        if ("#else" === WF) {
          const pF = new HF;
          return jF.children.push(pF), void IF(FF, pF, oF)
        }
        if ("#elif" === WF) {
          const FF = QF(vF, 5);
          jF.children.push(FF), pF = FF
        }
      }
    }

    function IF(FF, jF, pF) {
      for (; FF.canRead;) {
        FF.lineIndex++;
        const oF = FF.currentLine;
        if (oF.indexOf("#") >= 0) {
          const HF = hF.exec(oF);
          if (HF && HF.length) {
            switch (HF[0]) {
              case "#ifdef": {
                const HF = new vF;
                jF.children.push(HF);
                const WF = QF(oF, 6);
                HF.children.push(WF), mF(FF, HF, WF, pF);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const HF = new vF;
                jF.children.push(HF);
                const WF = QF(oF, 7);
                HF.children.push(WF), mF(FF, HF, WF, pF);
                break
              }
              case "#if": {
                const HF = new vF,
                  WF = QF(oF, 3);
                jF.children.push(HF), HF.children.push(WF), mF(FF, HF, WF, pF);
                break
              }
            }
            continue
          }
        }
        const WF = new HF;
        if (WF.line = oF, jF.children.push(WF), "#" === oF[0] && "d" === oF[1]) {
          const FF = oF.replace(";", "").split(" ");
          WF.additionalDefineKey = FF[1], 3 === FF.length && (WF.additionalDefineValue = FF[2])
        }
      }
      return !1
    }

    function MF(FF, jF, pF, vF) {
      const WF = new HF,
        tF = new oF;
      return tF.lineIndex = -1, tF.lines = FF.split("\n"), IF(tF, WF, vF), WF.process(jF, pF, vF)
    }

    function TF(FF, jF) {
      const pF = FF.defines,
        HF = {};
      for (const oF of pF) {
        const FF = oF.replace("#define", "").replace(";", "").trim().split(" ");
        HF[FF[0]] = FF.length > 1 ? FF[1] : ""
      }
      return 0 === FF.processor?.shaderLanguage && (HF.GL_ES = "true"), HF.__VERSION__ = FF.version, HF[FF.platformName] = "true", (0, iF.k)(HF, jF?.isNDCHalfZRange, jF?.yvF, jF?.useExactSrgbConversions), HF
    }

    function LF(FF, jF, pF) {
      let HF;
      for (DF.length = 0; null !== (HF = ZF.exec(FF));) DF.push(HF);
      let oF = [FF],
        vF = !1;
      for (const tF of DF) {
        let FF = tF[1];
        if (-1 !== FF.indexOf("__decl__") && (FF = FF.replace(yF, ""), jF.supportsUniformBuffers && (FF = FF.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), FF += "Declaration"), !jF.includesShadersStore[FF]) {
          const HF = jF.shadersRepository + "ShadersInclude/" + FF + ".fx";
          return void xF.loadFile(HF, (HF => {
            jF.includesShadersStore[FF] = HF, LF(oF.join(""), jF, pF)
          }))
        } {
          let pF = jF.includesShadersStore[FF];
          if (tF[2]) {
            const FF = tF[3].split(",");
            for (let jF = 0; jF < FF.length; jF += 2) {
              const HF = new RegExp(FF[jF], "g"),
                oF = FF[jF + 1];
              pF = pF.replace(HF, oF)
            }
          }
          if (tF[4]) {
            const FF = tF[5];
            if (-1 !== FF.indexOf("..")) {
              const HF = FF.split(".."),
                oF = parseInt(HF[0]);
              let vF = parseInt(HF[1]),
                WF = pF.slice(0);
              pF = "", isNaN(vF) && (vF = jF.indexParameters[HF[1]]);
              for (let FF = oF; FF < vF; FF++) jF.supportsUniformBuffers || (WF = WF.replace(JF, ((FF, jF) => jF + "{X}"))), pF += WF.replace(RF, FF.toString()) + "\n"
            } else jF.supportsUniformBuffers || (pF = pF.replace(JF, ((FF, jF) => jF + "{X}"))), pF = pF.replace(RF, FF)
          }
          const HF = [];
          for (const FF of oF) {
            const jF = FF.split(tF[0]);
            for (let FF = 0; FF < jF.length - 1; FF++) HF.push(jF[FF]), HF.push(pF);
            HF.push(jF[jF.length - 1])
          }
          oF = HF, vF = vF || pF.indexOf("#include<") >= 0 || pF.indexOf("#include <") >= 0
        }
      }
      DF.length = 0;
      const WF = oF.join("");
      vF ? LF(WF.toString(), jF, pF) : pF(WF)
    }
    const xF = {
      loadFile: (FF, jF, pF, HF, oF, vF) => {
        throw (0, gF.l)("FileTools")
      }
    }
  },
  42691: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      h: () => vF,
      k: () => tF,
      l: () => WF,
      o: () => KF
    });
    var HF = pF(42697);
    const oF = {};

    function vF(FF, jF) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (jF ? jF + "\n" : "") + FF
    }

    function WF(FF, jF, pF, vF, WF, tF, KF) {
      const zF = KF || oF.loadFile;
      if (!zF) throw (0, HF.l)("FileTools");
      return zF(FF, jF, pF, vF, WF, tF)
    }

    function tF(FF, jF, pF, HF) {
      if (FF) return jF ? FF.IS_NDC_HALF_ZRANGE = "" : delete FF.IS_NDC_HALF_ZRANGE, pF ? FF.USE_REVERSE_DEPTHBUFFER = "" : delete FF.USE_REVERSE_DEPTHBUFFER, void(HF ? FF.USE_EXACT_SRGB_CONVERSIONS = "" : delete FF.USE_EXACT_SRGB_CONVERSIONS);
      {
        let FF = "";
        return jF && (FF += "#define IS_NDC_HALF_ZRANGE"), pF && (FF && (FF += "\n"), FF += "#define USE_REVERSE_DEPTHBUFFER"), HF && (FF && (FF += "\n"), FF += "#define USE_EXACT_SRGB_CONVERSIONS"), FF
      }
    }

    function KF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HF = arguments.length > 3 ? arguments[3] : void 0;
      switch (FF) {
        case 3: {
          const FF = new Int8Array(jF);
          return HF && FF.set(new Int8Array(HF)), FF
        }
        case 0: {
          const FF = new Uint8Array(jF);
          return HF && FF.set(new Uint8Array(HF)), FF
        }
        case 4: {
          const FF = "number" !== typeof jF ? new Int16Array(jF) : new Int16Array(pF ? jF / 2 : jF);
          return HF && FF.set(new Int16Array(HF)), FF
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const FF = "number" !== typeof jF ? new Uint16Array(jF) : new Uint16Array(pF ? jF / 2 : jF);
          return HF && FF.set(new Uint16Array(HF)), FF
        }
        case 6: {
          const FF = "number" !== typeof jF ? new Int32Array(jF) : new Int32Array(pF ? jF / 4 : jF);
          return HF && FF.set(new Int32Array(HF)), FF
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const FF = "number" !== typeof jF ? new Uint32Array(jF) : new Uint32Array(pF ? jF / 4 : jF);
          return HF && FF.set(new Uint32Array(HF)), FF
        }
        case 1: {
          const FF = "number" !== typeof jF ? new Float32Array(jF) : new Float32Array(pF ? jF / 4 : jF);
          return HF && FF.set(new Float32Array(HF)), FF
        }
      }
      const oF = new Uint8Array(jF);
      return HF && oF.set(new Uint8Array(HF)), oF
    }
  },
  42697: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      h: () => CF,
      k: () => KF,
      l: () => oF
    });
    const HF = {};

    function oF(FF) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !HF[FF]) return HF[FF] = !0, `${FF} needs to be imported before as it contains a side-effect required by your code.`
    }
    const vF = {};
    let WF = !1,
      tF = 0;

    function KF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const HF = function() {
        if ((pF || WF) && 0 === tF) {
          const pF = `${FF}.${jF}`;
          vF[pF] || (vF[pF] = !0, console.warn(`[Babylon.js] ${pF}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return HF.__isSideEffectStub = !0, HF
    }

    function zF(FF) {
      return !!FF && !FF.__isSideEffectStub
    }

    function CF(FF, jF) {
      return {
        get() {},
        set(FF) {
          Object.defineProperty(this, jF, {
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
  42680: (FF, jF, pF) => {
    function HF() {
      return "undefined" !== typeof window
    }

    function oF() {
      return "undefined" !== typeof navigator
    }

    function vF() {
      return "undefined" !== typeof document
    }

    function WF(FF) {
      let jF = "",
        pF = FF.firstChild;
      for (; pF;) 3 === pF.nodeType && (jF += pF.textContent), pF = pF.nextSibling;
      return jF
    }
    pF.d(jF, {
      d: () => WF,
      g: () => vF,
      j: () => oF,
      l: () => HF
    })
  },
  42867: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => oF,
      i: () => vF
    });
    class HF extends Error {}
    HF._setPrototypeOf = Object.setPrototypeOf || ((FF, jF) => (FF.__proto__ = jF, FF));
    const oF = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class vF extends HF {
      constructor(FF, jF, pF) {
        super(FF), this.errorCode = jF, this.innerError = pF, this.name = "RuntimeError", HF._setPrototypeOf(this, vF.prototype)
      }
    }
  },
  42853: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => TF,
      f: () => RF,
      j: () => QF,
      m: () => IF,
      q: () => YF,
      u: () => bF,
      y: () => OF,
      B: () => VF,
      E: () => XF,
      H: () => DF
    });
    var HF = pF(42860),
      oF = pF(42680),
      vF = pF(39429);
    class WF {}
    WF.FilesToLoad = {};
    var tF = pF(42867),
      KF = pF(42869),
      zF = pF(39427),
      CF = pF(42691),
      qF = pF(42699),
      gF = pF(41093),
      iF = pF(42701),
      lF = pF(42878);
    const sF = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class ZF extends tF.i {
      constructor(FF, jF) {
        super(FF, tF.g.LoadFileError), this.name = "LoadFileError", tF.d._setPrototypeOf(this, ZF.prototype), jF instanceof HF.e ? this.request = jF : this.file = jF
      }
    }
    class yF extends tF.i {
      constructor(FF, jF) {
        super(FF, tF.g.RequestFileError), this.request = jF, this.name = "RequestFileError", tF.d._setPrototypeOf(this, yF.prototype)
      }
    }
    class JF extends tF.i {
      constructor(FF, jF) {
        super(FF, tF.g.ReadFileError), this.file = jF, this.name = "ReadFileError", tF.d._setPrototypeOf(this, JF.prototype)
      }
    }
    const RF = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (pF, HF, oF) => 0 !== HF.status || oF >= FF || -1 !== pF.indexOf("file:") ? -1 : Math.pow(2, oF) * jF
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: FF => FF,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: FF => FF,
        CleanUrl: FF => FF = FF.replace(/#/gm, "%23")
      },
      DF = (FF, jF) => {
        if ((!FF || 0 !== FF.indexOf("data:")) && RF.CorsBehavior)
          if ("string" === typeof RF.CorsBehavior || RF.CorsBehavior instanceof String) jF.crossOrigin = RF.CorsBehavior;
          else {
            const pF = RF.CorsBehavior(FF);
            pF && (jF.crossOrigin = pF)
          }
      },
      hF = {
        getRequiredSize: null
      },
      bF = function(FF, jF, pF, oF) {
        let vF, tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          CF = arguments.length > 5 ? arguments[5] : void 0,
          qF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : zF.e.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !qF?._features.forceBitmapOverHTMLImageElement) return pF("LoadImage is only supported in web or BabylonNative environments."), null;
        if (qF?._features.forceBitmapOverHTMLImageElement && "string" !== typeof FF && "undefined" !== typeof Blob) {
          let HF;
          if (FF instanceof Blob) HF = FF;
          else {
            const jF = FF instanceof ArrayBuffer ? FF : (0, lF.h)(FF);
            HF = new Blob([jF], {
              type: tF
            })
          }
          return qF.createImageBitmap(HF, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...CF
          }).then(jF).catch((jF => {
            pF && pF("Error while trying to load image: " + FF, jF)
          })), null
        }
        let gF = !1;
        if (FF instanceof ArrayBuffer || ArrayBuffer.isView(FF))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let jF;
            jF = FF instanceof ArrayBuffer ? FF : (0, lF.h)(FF), vF = URL.createObjectURL(new Blob([jF], {
              type: tF
            })), gF = !0
          } else vF = `data:${tF};base64,` + (0, KF.k)(FF);
        else FF instanceof Blob ? (vF = URL.createObjectURL(FF), gF = !0) : (vF = RF.CleanUrl(FF), vF = RF.PreprocessUrl(vF));
        const iF = jF => {
          if (pF) {
            const HF = vF || FF.toString();
            pF(`Error while trying to load image: ${0===HF.indexOf("http")||HF.length<=128?HF:HF.slice(0,128)+"..."}`, jF)
          }
        };
        if (qF?._features.forceBitmapOverHTMLImageElement) return YF(vF, (HF => {
          qF.createImageBitmap(new Blob([HF], {
            type: tF
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...CF
          }).then((FF => {
            jF(FF), gF && URL.revokeObjectURL(vF)
          })).catch((jF => {
            pF && pF("Error while trying to load image: " + FF, jF)
          }))
        }), void 0, oF || void 0, !0, ((FF, jF) => {
          iF(jF)
        })), null;
        const sF = new Image;
        if (hF.getRequiredSize) {
          const jF = hF.getRequiredSize(FF);
          jF.width && (sF.width = jF.width), jF.height && (sF.height = jF.height)
        }
        DF(vF, sF);
        const ZF = [],
          yF = () => {
            for (const FF of ZF) FF.target.removeEventListener(FF.name, FF.handler);
            ZF.length = 0
          };
        ZF.push({
          target: sF,
          name: "load",
          handler: () => {
            yF(), jF(sF), gF && sF.src && URL.revokeObjectURL(sF.src)
          }
        }), ZF.push({
          target: sF,
          name: "error",
          handler: FF => {
            yF(), iF(FF), gF && sF.src && URL.revokeObjectURL(sF.src)
          }
        }), ZF.push({
          target: document,
          name: "securitypolicyviolation",
          handler: FF => {
            if (FF.blockedURI !== sF.src || "qq" === FF.disposition) return;
            yF();
            const jF = new Error(`CSP violation of policy ${FF.effectiveDirective} ${FF.blockedURI}. Current policy is ${FF.originalPolicy}`);
            zF.e.UseFallbackTexture = !1, iF(jF), gF && sF.src && URL.revokeObjectURL(sF.src), sF.src = ""
          }
        }), (() => {
          for (const FF of ZF) FF.target.addEventListener(FF.name, FF.handler)
        })();
        const JF = "blob:" === vF.substring(0, 5),
          bF = "data:" === vF.substring(0, 5),
          OF = () => {
            JF || bF || !HF.e.IsCustomRequestAvailable ? sF.src = vF : YF(vF, ((FF, jF, pF) => {
              const HF = new Blob([FF], {
                  type: !tF && pF ? pF : tF
                }),
                oF = URL.createObjectURL(HF);
              gF = !0, sF.src = oF
            }), void 0, oF || void 0, !0, ((FF, jF) => {
              iF(jF)
            }))
          },
          XF = () => {
            oF && oF.loadImage(vF, sF)
          };
        if (!JF && !bF && oF && oF.enableTexturesOffline) oF.open(XF, OF);
        else {
          if (-1 !== vF.indexOf("file:")) {
            const FF = decodeURIComponent(vF.substring(5).toLowerCase());
            if (WF.FilesToLoad[FF] && "undefined" !== typeof URL) {
              try {
                let jF;
                try {
                  jF = URL.createObjectURL(WF.FilesToLoad[FF])
                } catch (QF) {
                  jF = URL.createObjectURL(WF.FilesToLoad[FF])
                }
                sF.src = jF, gF = !0
              } catch (mF) {
                sF.src = ""
              }
              return sF
            }
          }
          OF()
        }
        return sF
      },
      OF = (FF, jF, pF, HF, oF) => {
        const WF = new FileReader,
          tF = {
            onCompleteObservable: new vF.d,
            abort: () => WF.abort()
          };
        return WF.onloadend = () => tF.onCompleteObservable.notifyObservers(tF), oF && (WF.onerror = () => {
          oF(new JF(`Unable to read ${FF.name}`, FF))
        }), WF.onload = FF => {
          jF(FF.target.result)
        }, pF && (WF.onprogress = pF), HF ? WF.readAsArrayBuffer(FF) : WF.readAsText(FF), tF
      },
      YF = (FF, jF, pF, HF, oF, KF, zF) => {
        if (FF.name) return OF(FF, jF, pF, oF, KF ? FF => {
          KF(void 0, FF)
        } : void 0);
        const CF = FF;
        if (-1 !== CF.indexOf("file:")) {
          let FF = decodeURIComponent(CF.substring(5).toLowerCase());
          0 === FF.indexOf("./") && (FF = FF.substring(2));
          const HF = WF.FilesToLoad[FF];
          if (HF) return OF(HF, jF, pF, oF, KF ? FF => KF(void 0, new ZF(FF.message, FF.file)) : void 0)
        }
        const {
          match: qF,
          type: lF
        } = MF(CF);
        if (qF) {
          const FF = {
            onCompleteObservable: new vF.d,
            abort: () => () => {}
          };
          try {
            const FF = oF ? TF(CF) : LF(CF);
            jF(FF, void 0, lF)
          } catch (tF) {
            KF ? KF(void 0, tF) : gF.e.Error(tF.message || "Failed to parse the Data URL")
          }
          return iF.e.SetImmediate((() => {
            FF.onCompleteObservable.notifyObservers(FF)
          })), FF
        }
        return XF(CF, ((FF, pF) => {
          jF(FF, pF?.responseURL, pF?.getResponseHeader("content-type"))
        }), pF, HF, oF, KF ? FF => {
          KF(FF.request, new ZF(FF.message, FF.request))
        } : void 0, zF)
      },
      XF = (FF, jF, pF, WF, tF, KF, CF) => {
        null !== WF && (WF ?? (WF = zF.e.LastCreatedScene?.offlineProvider)), FF = RF.CleanUrl(FF), FF = RF.PreprocessUrl(FF);
        const qF = RF.BaseUrl + FF;
        let iF = !1;
        const lF = {
            onCompleteObservable: new vF.d,
            abort: () => iF = !0
          },
          sF = () => {
            let FF, vF = new HF.e,
              WF = null;
            const zF = () => {
              vF && (pF && vF.removeEventListener("progress", pF), FF && vF.removeEventListener("readystatechange", FF), vF.removeEventListener("loadend", sF))
            };
            let sF = () => {
              zF(), lF.onCompleteObservable.notifyObservers(lF), lF.onCompleteObservable.clear(), pF = void 0, FF = null, sF = null, KF = void 0, CF = void 0, jF = void 0
            };
            lF.abort = () => {
              iF = !0, sF && sF(), vF && vF.readyState !== (XMLHttpRequest.DONE || 4) && vF.abort(), null !== WF && (clearTimeout(WF), WF = null), vF = null
            };
            const ZF = FF => {
                const jF = FF.message || "Unknown error";
                KF && vF ? KF(new yF(jF, vF)) : gF.e.Error(jF)
              },
              JF = gF => {
                if (vF) {
                  if (vF.open("GET", qF), CF) try {
                    CF(vF)
                  } catch (lF) {
                    return void ZF(lF)
                  }
                  tF && (vF.responseType = "arraybuffer"), pF && vF.addEventListener("progress", pF), sF && vF.addEventListener("loadend", sF), FF = () => {
                    if (!iF && vF && vF.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (FF && vF.removeEventListener("readystatechange", FF), vF.status >= 200 && vF.status < 300 || 0 === vF.status && (!(0, oF.l)() || mF())) {
                        const FF = tF ? vF.response : vF.responseText;
                        if (null !== FF) {
                          try {
                            jF && jF(FF, vF)
                          } catch (lF) {
                            ZF(lF)
                          }
                          return
                        }
                      }
                      const pF = RF.DefaultRetryStrategy;
                      if (pF) {
                        const FF = pF(qF, vF, gF);
                        if (-1 !== FF) return zF(), vF = new HF.e, void(WF = setTimeout((() => JF(gF + 1)), FF))
                      }
                      const CF = new yF("Error status: " + vF.status + " " + vF.statusText + " - Unable to load " + qF, vF);
                      KF && KF(CF)
                    }
                  }, vF.addEventListener("readystatechange", FF), vF.send()
                }
              };
            JF(0)
          };
        if (WF && WF.enableSceneOffline && !FF.startsWith("blob:")) {
          const HF = FF => {
              FF && FF.status > 400 ? KF && KF(FF) : sF()
            },
            oF = () => {
              WF && WF.loadFile(RF.BaseUrl + FF, (FF => {
                !iF && jF && jF(FF), lF.onCompleteObservable.notifyObservers(lF)
              }), pF ? FF => {
                !iF && pF && pF(FF)
              } : void 0, HF, tF)
            };
          WF.open(oF, HF)
        } else sF();
        return lF
      },
      QF = FF => {
        const {
          match: jF,
          type: pF
        } = MF(FF);
        if (jF) return pF || void 0;
        const HF = FF.lastIndexOf(".");
        switch (FF.substring(HF + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "hV":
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
      mF = () => "undefined" !== typeof location && "file:" === location.protocol,
      IF = FF => sF.test(FF),
      MF = FF => {
        const jF = sF.exec(FF);
        if (null === jF || 0 === jF.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: jF[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function TF(FF) {
      return (0, KF.e)(FF.split(",")[1])
    }
    const LF = FF => (0, KF.h)(FF.split(",")[1]);
    let xF;
    const fF = (FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) => {
      xF = {
        DecodeBase64UrlToBinary: FF,
        DecodeBase64UrlToString: jF,
        DefaultRetryStrategy: pF.DefaultRetryStrategy,
        BaseUrl: pF.BaseUrl,
        CorsBehavior: pF.CorsBehavior,
        PreprocessUrl: pF.PreprocessUrl,
        IsBase64DataUrl: HF,
        IsFileURL: oF,
        LoadFile: vF,
        LoadImage: WF,
        ReadFile: tF,
        RequestFile: KF,
        SetCorsBehavior: zF
      }, Object.defineProperty(xF, "DefaultRetryStrategy", {
        get: function() {
          return pF.DefaultRetryStrategy
        },
        set: function(FF) {
          pF.DefaultRetryStrategy = FF
        }
      }), Object.defineProperty(xF, "BaseUrl", {
        get: function() {
          return pF.BaseUrl
        },
        set: function(FF) {
          pF.BaseUrl = FF
        }
      }), Object.defineProperty(xF, "PreprocessUrl", {
        get: function() {
          return pF.PreprocessUrl
        },
        set: function(FF) {
          pF.PreprocessUrl = FF
        }
      }), Object.defineProperty(xF, "CorsBehavior", {
        get: function() {
          return pF.CorsBehavior
        },
        set: function(FF) {
          pF.CorsBehavior = FF
        }
      })
    };
    let aF = !1;

    function VF() {
      aF || (aF = !0, fF(TF, LF, RF, IF, mF, YF, bF, OF, XF, DF), CF.d.loadFile = YF, CF.d.loadImage = bF, qF.n.loadFile = YF)
    }
  },
  42882: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      g: () => vF,
      k: () => WF
    });
    let HF = null;

    function oF() {
      if (HF) return HF;
      const FF = new ArrayBuffer(4),
        jF = new Float32Array(FF),
        pF = new Uint32Array(FF),
        oF = new Uint32Array(512),
        vF = new Uint32Array(512);
      for (let HF = 0; HF < 256; ++HF) {
        const FF = HF - 127;
        FF < -24 ? (oF[HF] = 0, oF[256 | HF] = 32768, vF[HF] = 24, vF[256 | HF] = 24) : FF < -14 ? (oF[HF] = 1024 >> -FF - 14, oF[256 | HF] = 1024 >> -FF - 14 | 32768, vF[HF] = -FF - 1, vF[256 | HF] = -FF - 1) : FF <= 15 ? (oF[HF] = FF + 15 << 10, oF[256 | HF] = FF + 15 << 10 | 32768, vF[HF] = 13, vF[256 | HF] = 13) : FF < 128 ? (oF[HF] = 31744, oF[256 | HF] = 64512, vF[HF] = 24, vF[256 | HF] = 24) : (oF[HF] = 31744, oF[256 | HF] = 64512, vF[HF] = 13, vF[256 | HF] = 13)
      }
      const WF = new Uint32Array(2048),
        tF = new Uint32Array(64),
        KF = new Uint32Array(64);
      for (let HF = 1; HF < 1024; ++HF) {
        let FF = HF << 13,
          jF = 0;
        for (; 0 === (8388608 & FF);) FF <<= 1, jF -= 8388608;
        FF &= -8388609, jF += 947912704, WF[HF] = FF | jF
      }
      for (let HF = 1024; HF < 2048; ++HF) WF[HF] = 939524096 + (HF - 1024 << 13);
      for (let HF = 1; HF < 31; ++HF) tF[HF] = HF << 23;
      tF[31] = 1199570944, tF[32] = 2147483648;
      for (let HF = 33; HF < 63; ++HF) tF[HF] = 2147483648 + (HF - 32 << 23);
      tF[63] = 3347054592;
      for (let HF = 1; HF < 64; ++HF) 32 !== HF && (KF[HF] = 1024);
      return HF = {
        floatView: jF,
        uint32View: pF,
        baseTable: oF,
        shiftTable: vF,
        mantissaTable: WF,
        exponentTable: tF,
        offsetTable: KF
      }, HF
    }
    const vF = 65504;

    function WF(FF) {
      const jF = oF();
      jF.floatView[0] = FF;
      const pF = jF.uint32View[0],
        HF = pF >> 23 & 511;
      return jF.baseTable[HF] + ((8388607 & pF) >> jF.shiftTable[HF])
    }

    function tF(FF) {
      const jF = oF();
      return jF.uint32View[0] = jF.mantissaTable[jF.offsetTable[FF >> 10] + (1023 & FF)] + jF.exponentTable[FF >> 10], jF.floatView[0]
    }
  },
  42869: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      h: () => oF,
      k: () => HF
    });
    const HF = FF => {
        const jF = ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF);
        return "function" === typeof jF.toBase64 ? jF.toBase64() : function(FF) {
          const jF = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let pF, HF, oF, vF, WF, tF, KF, zF = "",
            CF = 0;
          for (; CF < FF.length;) pF = FF[CF++], HF = CF < FF.length ? FF[CF++] : Number.NaN, oF = CF < FF.length ? FF[CF++] : Number.NaN, vF = pF >> 2, WF = (3 & pF) << 4 | HF >> 4, tF = (15 & HF) << 2 | oF >> 6, KF = 63 & oF, isNaN(HF) ? tF = KF = 64 : isNaN(oF) && (KF = 64), zF += jF.charAt(vF) + jF.charAt(WF) + jF.charAt(tF) + jF.charAt(KF);
          return zF
        }(jF)
      },
      oF = FF => atob(FF),
      vF = FF => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(FF).buffer : function(FF) {
        const jF = oF(FF),
          pF = jF.length,
          HF = new Uint8Array(new ArrayBuffer(pF));
        for (let oF = 0; oF < pF; oF++) HF[oF] = jF.charCodeAt(oF);
        return HF.buffer
      }(FF)
  },
  42701: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      f: () => WF
    });
    let HF = [];
    class oF {
      static SetImmediate(FF) {
        0 === HF.length && setTimeout((() => {
          const FF = HF;
          HF = [];
          for (const jF of FF) jF()
        }), 1), HF.push(FF)
      }
    }

    function vF(FF, jF, pF) {
      try {
        if (FF()) return jF(), !0
      } catch (HF) {
        return pF?.(HF), !0
      }
      return !1
    }
    const WF = function(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        WF = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && vF(FF, jF, pF)) return null;
      const tF = setInterval((() => {
        vF(FF, jF, pF) ? clearInterval(tF) : (oF -= HF, oF < 0 && (clearInterval(tF), pF?.(new Error("Operation timed out after maximum retries. " + (WF || "")), !0)))
      }), HF);
      return () => clearInterval(tF)
    }
  },
  42860: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(HF.CustomRequestHeaders).length > 0 || HF.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(FF) {
        return FF = (FF = FF.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(FF) {
        return HF.SkipRequestModificationForBabylonCDN && (FF.includes("preview.babylonjs.com") || FF.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(FF) {
        const jF = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (HF._ShouldSkipRequestModifications(FF)) return {
          url: FF,
          headers: jF
        };
        for (const oF in HF.CustomRequestHeaders) {
          const FF = HF.CustomRequestHeaders[oF];
          FF && (jF[oF] = FF)
        }
        const pF = {
          setRequestHeader: (FF, pF) => {
            jF[FF] = pF
          }
        };
        for (const oF of HF.CustomRequestModifiers) {
          if (HF._ShouldSkipRequestModifications(FF)) break;
          const jF = oF(pF, FF);
          "string" === typeof jF && (FF = jF)
        }
        return {
          url: FF,
          headers: jF
        }
      }
      static async FetchAsync(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pF = jF.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: oF,
            headers: vF
          } = HF._CollectCustomizations(HF._CleanUrl(FF), jF.headers ?? {});
          return await fetch(oF, {
            method: pF,
            headers: vF,
            body: jF.body ?? void 0
          })
        }
        return await new Promise(((oF, vF) => {
          const WF = new HF;
          WF.responseType = "arraybuffer", WF.addEventListener("readystatechange", (() => {
            if (4 === WF.readyState)
              if (WF.status >= 200 && WF.status < 300) {
                const FF = "undefined" !== typeof Headers ? new Headers : void 0,
                  jF = WF.getResponseHeader("Content-Type");
                jF && FF && FF.set("Content-Type", jF), "undefined" !== typeof Response ? oF(new Response(WF.response, {
                  status: WF.status,
                  statusText: WF.statusText,
                  headers: FF
                })) : oF({
                  ok: !0,
                  status: WF.status,
                  statusText: WF.statusText,
                  headers: {
                    get: FF => WF.getResponseHeader(FF)
                  },
                  arrayBuffer: async () => await Promise.resolve(WF.response)
                })
              } else vF(new Error(`HTTP ${WF.status} loading '${WF.requestURL}': ${WF.statusText}`))
          })), WF.open(pF, FF, jF.headers), WF.send(jF.body ?? null)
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
      addEventListener(FF, jF, pF) {
        this._xhr.addEventListener(FF, jF, pF)
      }
      removeEventListener(FF, jF, pF) {
        this._xhr.removeEventListener(FF, jF, pF)
      }
      abort() {
        this._xhr.abort()
      }
      send(FF) {
        this._xhr.send(FF)
      }
      open(FF, jF, pF) {
        const {
          url: oF,
          headers: vF
        } = HF._CollectCustomizations(jF, pF);
        this._requestURL = HF._CleanUrl(oF), this._xhr.open(FF, this._requestURL, !0);
        for (const HF in vF) this._xhr.setRequestHeader(HF, vF[HF])
      }
      setRequestHeader(FF, jF) {
        this._xhr.setRequestHeader(FF, jF)
      }
      getResponseHeader(FF) {
        return this._xhr.getResponseHeader(FF)
      }
    }
    HF.CustomRequestHeaders = {}, HF.CustomRequestModifiers = new Array, HF.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);