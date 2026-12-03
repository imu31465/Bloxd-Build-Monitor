export const id = 316;
export const ids = [316];
export const modules = {
  43825: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      g: () => oU,
      k: () => NU,
      n: () => KU,
      p: () => dU,
      t: () => nU,
      x: () => AU
    });
    var tU = FU(42047),
      aU = FU(43832);

    function gU(UU, uU, FU, tU) {
      switch (uU) {
        case 5120: {
          let uU = UU.getInt8(FU);
          return tU && (uU = Math.max(uU / 127, -1)), uU
        }
        case 5121: {
          let uU = UU.getUint8(FU);
          return tU && (uU /= 255), uU
        }
        case 5122: {
          let uU = UU.getInt16(FU, !0);
          return tU && (uU = Math.max(uU / 32767, -1)), uU
        }
        case 5123: {
          let uU = UU.getUint16(FU, !0);
          return tU && (uU /= 65535), uU
        }
        case 5131:
          return (0, aU.b)(UU.getUint16(FU, !0));
        case 5124:
          return UU.getInt32(FU, !0);
        case 5125:
          return UU.getUint32(FU, !0);
        case 5126:
          return UU.getFloat32(FU, !0);
        default:
          throw new Error(`Invalid component type ${uU}`)
      }
    }

    function pU(UU, uU, FU, tU, gU) {
      switch (uU) {
        case 5120:
          tU && (gU = Math.round(127 * gU)), UU.setInt8(FU, gU);
          break;
        case 5121:
          tU && (gU = Math.round(255 * gU)), UU.setUint8(FU, gU);
          break;
        case 5122:
          tU && (gU = Math.round(32767 * gU)), UU.setInt16(FU, gU, !0);
          break;
        case 5123:
          tU && (gU = Math.round(65535 * gU)), UU.setUint16(FU, gU, !0);
          break;
        case 5131:
          UU.setUint16(FU, (0, aU.j)(gU), !0);
          break;
        case 5124:
          UU.setInt32(FU, gU, !0);
          break;
        case 5125:
          UU.setUint32(FU, gU, !0);
          break;
        case 5126:
          UU.setFloat32(FU, gU, !0);
          break;
        default:
          throw new Error(`Invalid component type ${uU}`)
      }
    }

    function nU(UU) {
      switch (UU) {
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
          throw new Error(`Invalid type '${UU}'`)
      }
    }

    function NU(UU, uU, FU, tU, aU, NU, dU, AU) {
      const oU = new Array(tU),
        WU = new Array(tU);
      if (UU instanceof Array) {
        let aU = uU / 4;
        const gU = FU / 4;
        for (let uU = 0; uU < NU; uU += tU) {
          for (let uU = 0; uU < tU; uU++) oU[uU] = WU[uU] = UU[aU + uU];
          AU(WU, uU);
          for (let uU = 0; uU < tU; uU++) oU[uU] !== WU[uU] && (UU[aU + uU] = WU[uU]);
          aU += gU
        }
      } else {
        const KU = ArrayBuffer.isView(UU) ? new DataView(UU.buffer, UU.byteOffset, UU.byteLength) : new DataView(UU),
          xU = nU(aU);
        for (let UU = 0; UU < NU; UU += tU) {
          for (let UU = 0, FU = uU; UU < tU; UU++, FU += xU) oU[UU] = WU[UU] = gU(KU, aU, FU, dU);
          AU(WU, UU);
          for (let UU = 0, FU = uU; UU < tU; UU++, FU += xU) oU[UU] !== WU[UU] && pU(KU, aU, FU, dU, WU[UU]);
          uU += FU
        }
      }
    }

    function dU(UU, uU, FU, aU, gU, pU, dU, AU) {
      const oU = uU * nU(FU),
        WU = dU * uU;
      if (5126 !== FU || gU !== oU) {
        const tU = new Float32Array(WU);
        return NU(UU, aU, gU, uU, FU, WU, pU, ((UU, FU) => {
          for (let aU = 0; aU < uU; aU++) tU[FU + aU] = UU[aU]
        })), tU
      }
      if (!(UU instanceof Array || UU instanceof Float32Array) || 0 !== aU || UU.length !== WU) {
        if (UU instanceof Array) {
          const uU = aU / 4;
          return UU.slice(uU, uU + WU)
        }
        if (ArrayBuffer.isView(UU)) {
          const uU = UU.byteOffset + aU;
          return 0 !== (3 & uU) && (tU.c.Warn("Float array must be aligned to 4-bytes border"), AU = !0), AU ? new Float32Array(UU.buffer.slice(uU, uU + WU * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(UU.buffer, uU, WU)
        }
        return new Float32Array(UU, aU, WU)
      }
      return AU ? UU.slice() : UU
    }

    function AU(UU, uU, FU, aU, gU, pU, dU) {
      const AU = nU(FU),
        oU = function(UU) {
          switch (UU) {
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
              throw new Error(`Invalid component type '${UU}'`)
          }
        }(FU),
        WU = pU * uU;
      if (Array.isArray(UU)) {
        if (0 !== (3 & aU) || 0 !== (3 & gU)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const tU = aU / 4,
          nU = gU / 4;
        if (tU + (pU - 1) * nU + uU > UU.length) throw new Error("Last accessed index is out of bounds.");
        if (nU < uU) throw new Error("Data stride cannot be smaller than the component size.");
        if (nU !== uU) {
          const tU = new oU(WU);
          return NU(UU, aU, gU, uU, FU, WU, !1, ((UU, FU) => {
            for (let aU = 0; aU < uU; aU++) tU[FU + aU] = UU[aU]
          })), tU
        }
        return new oU(UU.slice(tU, tU + WU))
      }
      let KU, xU = aU;
      ArrayBuffer.isView(UU) ? (KU = UU.buffer, xU += UU.byteOffset) : KU = UU;
      if (xU + (pU - 1) * gU + uU * AU > KU.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const LU = uU * AU;
      if (gU < LU) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (gU !== LU) {
        const UU = new oU(WU),
          FU = new Uint8Array(KU, xU),
          tU = new Uint8Array(UU.buffer),
          aU = uU * AU;
        for (let uU = 0, nU = 0, NU = 0; uU < pU; uU++, nU += gU, NU += aU) tU.set(FU.subarray(nU, nU + aU), NU);
        return UU
      }
      return 1 !== AU && 0 !== (xU & AU - 1) && (tU.c.Warn("Array must be aligned to border of element size. Data will be copied."), dU = !0), dU ? new oU(KU.slice(xU, xU + WU * AU)) : new oU(KU, xU, WU)
    }

    function oU(UU, uU, FU, aU, gU, pU, dU, AU) {
      const oU = uU * nU(FU),
        WU = dU * uU;
      if (AU.length !== WU) throw new Error("Output length is not valid");
      if (5126 === FU && gU === oU)
        if (UU instanceof Array) {
          const uU = aU / 4;
          AU.set(UU, uU)
        } else if (ArrayBuffer.isView(UU)) {
        const uU = UU.byteOffset + aU;
        if (0 !== (3 & uU)) return tU.c.Warn("Float array must be aligned to 4-bytes border"), void AU.set(new Float32Array(UU.buffer.slice(uU, uU + WU * Float32Array.BYTES_PER_ELEMENT)));
        const FU = new Float32Array(UU.buffer, uU, WU);
        AU.set(FU)
      } else {
        const uU = new Float32Array(UU, aU, WU);
        AU.set(uU)
      } else NU(UU, aU, gU, uU, FU, WU, pU, ((UU, FU) => {
        for (let tU = 0; tU < uU; tU++) AU[FU + tU] = UU[tU]
      }))
    }

    function WU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(UU)) {
        for (let aU = 0; aU < uU; aU++)
          if (UU[FU + aU] - tU > 65535) return !0;
        return !1
      }
      return 4 === UU.BYTES_PER_ELEMENT
    }

    function KU(UU) {
      const uU = UU.buffer;
      if (uU instanceof ArrayBuffer) return UU;
      const FU = new ArrayBuffer(UU.byteLength);
      return new Uint8Array(FU).set(new Uint8Array(uU, UU.byteOffset, UU.byteLength)), FU
    }
  },
  43662: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => PU,
      h: () => sU,
      m: () => GU,
      i: () => SU,
      p: () => ZU
    });
    class tU {
      constructor() {
        this.children = []
      }
      isValid(UU) {
        return !0
      }
      process(UU, uU, FU) {
        let tU = "";
        if (this.line) {
          let FU = this.line;
          const aU = uU.processor;
          if (aU) {
            aU.lineProcessor && (FU = aU.lineProcessor(FU, uU.isFragment, uU.processingContext));
            const tU = uU.processor?.attributeKeywordName ?? "attribute",
              gU = uU.isFragment && uU.processor?.varyingFragmentKeywordName ? uU.processor?.varyingFragmentKeywordName : !uU.isFragment && uU.processor?.varyingVertexKeywordName ? uU.processor?.varyingVertexKeywordName : "varying";
            if (!uU.isFragment && aU.attributeProcessor && this.line.startsWith(tU)) FU = aU.attributeProcessor(this.line, UU, uU.processingContext);
            else if (aU.varyingProcessor && (aU.varyingCheck?.(this.line, uU.isFragment) || !aU.varyingCheck && this.line.startsWith(gU))) FU = aU.varyingProcessor(this.line, uU.isFragment, UU, uU.processingContext);
            else if (aU.uniformProcessor && aU.uniformRegexp && aU.uniformRegexp.test(this.line)) uU.lookForClosingBracketForUniformBuffer || (FU = aU.uniformProcessor(this.line, uU.isFragment, UU, uU.processingContext));
            else if (aU.uniformBufferProcessor && aU.uniformBufferRegexp && aU.uniformBufferRegexp.test(this.line)) uU.lookForClosingBracketForUniformBuffer || (FU = aU.uniformBufferProcessor(this.line, uU.isFragment, uU.processingContext), uU.lookForClosingBracketForUniformBuffer = !0);
            else if (aU.textureProcessor && aU.textureRegexp && aU.textureRegexp.test(this.line)) FU = aU.textureProcessor(this.line, uU.isFragment, UU, uU.processingContext);
            else if ((aU.uniformProcessor || aU.uniformBufferProcessor) && this.line.startsWith("uniform") && !uU.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? aU.uniformProcessor && (FU = aU.uniformProcessor(this.line, uU.isFragment, UU, uU.processingContext)) : aU.uniformBufferProcessor && (FU = aU.uniformBufferProcessor(this.line, uU.isFragment, uU.processingContext), uU.lookForClosingBracketForUniformBuffer = !0)
            }
            uU.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (uU.lookForClosingBracketForUniformBuffer = !1, aU.endOfUniformBufferProcessor && (FU = aU.endOfUniformBufferProcessor(this.line, uU.isFragment, uU.processingContext)))
          }
          tU += FU + "\n"
        }
        for (const aU of this.children) tU += aU.process(UU, uU, FU);
        return this.additionalDefineKey && (UU[this.additionalDefineKey] = this.additionalDefineValue || "true", FU[this.additionalDefineKey] = UU[this.additionalDefineKey]), tU
      }
    }
    class aU {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(UU) {
        this._lines.length = 0;
        for (const uU of UU) {
          if (!uU || "\r" === uU) continue;
          if ("#" === uU[0]) {
            this._lines.push(uU);
            continue
          }
          const UU = uU.trim();
          if (!UU) continue;
          if (UU.startsWith("//")) {
            this._lines.push(uU);
            continue
          }
          const FU = UU.indexOf(";");
          if (-1 === FU) this._lines.push(UU);
          else if (FU === UU.length - 1) UU.length > 1 && this._lines.push(UU);
          else {
            const UU = uU.split(";");
            for (let uU = 0; uU < UU.length; uU++) {
              let FU = UU[uU];
              FU && (FU = FU.trim(), FU && this._lines.push(FU + (uU !== UU.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class gU extends tU {
      process(UU, uU, FU) {
        for (let tU = 0; tU < this.children.length; tU++) {
          const aU = this.children[tU];
          if (aU.isValid(UU)) return aU.process(UU, uU, FU)
        }
        return ""
      }
    }
    class pU extends tU {
      isValid(UU) {
        return this.testExpression.isTrue(UU)
      }
    }
    class nU {
      isTrue(UU) {
        return !0
      }
      static postfixToInfix(UU) {
        const uU = [];
        for (const FU of UU)
          if (void 0 === nU._OperatorPriority[FU]) uU.push(FU);
          else {
            const UU = uU[uU.length - 1],
              tU = uU[uU.length - 2];
            uU.length -= 2, uU.push(`(${tU}${FU}${UU})`)
          } return uU[uU.length - 1]
      }
      static infixToPostfix(UU) {
        const uU = nU._InfixToPostfixCache.get(UU);
        if (uU) return uU.accessTime = Date.now(), uU.result;
        if (!UU.includes("&&") && !UU.includes("||") && !UU.includes(")") && !UU.includes("(")) return [UU];
        const FU = [];
        let tU = -1;
        const aU = () => {
            AU = AU.trim(), "" !== AU && (FU.push(AU), AU = "")
          },
          gU = UU => {
            tU < nU._Stack.length - 1 && (nU._Stack[++tU] = UU)
          },
          pU = () => nU._Stack[tU],
          NU = () => -1 === tU ? "!!INVALID EXPRESSION!!" : nU._Stack[tU--];
        let dU = 0,
          AU = "";
        for (; dU < UU.length;) {
          const uU = UU.charAt(dU),
            oU = dU < UU.length - 1 ? UU.substring(dU, 2 + dU) : "";
          if ("(" === uU) AU = "", gU(uU);
          else if (")" === uU) {
            for (aU(); - 1 !== tU && "(" !== pU();) FU.push(NU());
            NU()
          } else if (nU._OperatorPriority[oU] > 1) {
            for (aU(); - 1 !== tU && nU._OperatorPriority[pU()] >= nU._OperatorPriority[oU];) FU.push(NU());
            gU(oU), dU++
          } else AU += uU;
          dU++
        }
        for (aU(); - 1 !== tU;) "(" === pU() ? NU() : FU.push(NU());
        return nU._InfixToPostfixCache.size >= nU.InfixToPostfixCacheLimitSize && nU.ClearCache(), nU._InfixToPostfixCache.set(UU, {
          result: FU,
          accessTime: Date.now()
        }), FU
      }
      static ClearCache() {
        const UU = Array.from(nU._InfixToPostfixCache.entries()).sort(((UU, uU) => UU[1].accessTime - uU[1].accessTime));
        for (let uU = 0; uU < nU.InfixToPostfixCacheCleanupSize; uU++) nU._InfixToPostfixCache.delete(UU[uU][0])
      }
    }
    nU.InfixToPostfixCacheLimitSize = 5e4, nU.InfixToPostfixCacheCleanupSize = 25e3, nU._InfixToPostfixCache = new Map, nU._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, nU._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class NU extends nU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = UU, this.not = uU
      }
      isTrue(UU) {
        let uU = void 0 !== UU[this.define];
        return this.not && (uU = !uU), uU
      }
    }
    class dU extends nU {
      isTrue(UU) {
        return this.leftOperand.isTrue(UU) || this.rightOperand.isTrue(UU)
      }
    }
    class AU extends nU {
      isTrue(UU) {
        return this.leftOperand.isTrue(UU) && this.rightOperand.isTrue(UU)
      }
    }
    class oU extends nU {
      constructor(UU, uU, FU) {
        super(), this.define = UU, this.operand = uU, this.testValue = FU
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(UU) {
        let uU = !1;
        const FU = parseInt(void 0 != UU[this.define] ? UU[this.define] : this.define),
          tU = parseInt(void 0 != UU[this.testValue] ? UU[this.testValue] : this.testValue);
        if (isNaN(FU) || isNaN(tU)) return !1;
        switch (this.operand) {
          case ">":
            uU = FU > tU;
            break;
          case "<":
            uU = FU < tU;
            break;
          case "<=":
            uU = FU <= tU;
            break;
          case ">=":
            uU = FU >= tU;
            break;
          case "==":
            uU = FU === tU;
            break;
          case "!=":
            uU = FU !== tU
        }
        return uU
      }
    }
    var WU = FU(43658),
      KU = FU(43654);
    const xU = /defined\s*?\((.+?)\)/g,
      LU = /defined\s*?\[(.+?)\]/g,
      eU = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      bU = /__decl__/,
      qU = /light\{X\}.(\w*)/g,
      CU = /\{X\}/g,
      vU = [],
      iU = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function sU(UU) {
      UU.processor && UU.processor.initializeShaders && UU.processor.initializeShaders(UU.processingContext)
    }

    function GU(UU, uU, FU, tU) {
      uU.processor?.preProcessShaderCode && (UU = uU.processor.preProcessShaderCode(UU, uU.isFragment)), SU(UU, uU, (UU => {
        uU.processCodeAfterIncludes && (UU = uU.processCodeAfterIncludes(uU.isFragment ? "fragment" : "vertex", UU, uU.defines));
        const aU = function(UU, uU, FU) {
          let tU = function(UU, uU) {
            if (uU.processor?.noPrecision) return UU;
            const FU = uU.shouldUseHighPrecisionShader; - 1 === UU.indexOf("precision highp float") ? UU = FU ? "precision highp float;\n" + UU : "precision mediump float;\n" + UU : FU || (UU = UU.replace("precision highp float", "precision mediump float"));
            return UU
          }(UU, uU);
          if (!uU.processor) return tU;
          if (0 === uU.processor.shaderLanguage && -1 !== tU.indexOf("#version 3") && (tU = tU.replace("#version 300 es", ""), !uU.processor.parseGLES3)) return tU;
          const aU = uU.defines,
            gU = JU(uU, FU);
          uU.processor.preProcessor && (tU = uU.processor.preProcessor(tU, aU, gU, uU.isFragment, uU.processingContext));
          const pU = {};
          tU = zU(tU, gU, uU, pU), uU.processor.postProcessor && (tU = uU.processor.postProcessor(tU, aU, uU.isFragment, uU.processingContext, FU ? {
            drawBuffersExtensionDisabled: !FU.getCaps().drawBuffersExtension
          } : {}, gU, pU));
          FU?._features.needShaderCodeInlining && (tU = FU.inlineShaderCode(tU));
          return tU
        }(UU, uU, tU);
        FU(aU, UU)
      }))
    }

    function PU(UU, uU, FU) {
      return FU.processor && FU.processor.finalizeShaders ? FU.processor.finalizeShaders(UU, uU, FU.processingContext) : {
        vertexCode: UU,
        fragmentCode: uU
      }
    }

    function hU(UU) {
      const uU = /defined\((.+)\)/.exec(UU);
      if (uU && uU.length) return new NU(uU[1].trim(), "!" === UU[0]);
      const FU = ["==", "!=", ">=", "<=", "<", ">"];
      let tU = "",
        aU = 0;
      for (tU of FU)
        if (aU = UU.indexOf(tU), aU > -1) break;
      if (-1 === aU) return new NU(UU);
      const gU = UU.substring(0, aU).trim(),
        pU = UU.substring(aU + tU.length).trim();
      return new oU(gU, tU, pU)
    }

    function EU(UU, uU) {
      const FU = new pU,
        tU = UU.substring(0, uU);
      let aU = UU.substring(uU);
      return aU = aU.substring(0, (aU.indexOf("//") + 1 || aU.length + 1) - 1).trim(), FU.testExpression = "#ifdef" === tU ? new NU(aU) : "#ifndef" === tU ? new NU(aU, !0) : function(UU) {
        UU = UU.replace(xU, "defined[$1]");
        const uU = nU.infixToPostfix(UU),
          FU = [];
        for (const aU of uU)
          if ("||" !== aU && "&&" !== aU) FU.push(aU);
          else if (FU.length >= 2) {
          let UU = FU[FU.length - 1],
            uU = FU[FU.length - 2];
          FU.length -= 2;
          const tU = "&&" == aU ? new AU : new dU;
          "string" === typeof UU && (UU = UU.replace(LU, "defined($1)")), "string" === typeof uU && (uU = uU.replace(LU, "defined($1)")), tU.leftOperand = "string" === typeof uU ? hU(uU) : uU, tU.rightOperand = "string" === typeof UU ? hU(UU) : UU, FU.push(tU)
        }
        let tU = FU[FU.length - 1];
        return "string" === typeof tU && (tU = tU.replace(LU, "defined($1)")), "string" === typeof tU ? hU(tU) : tU
      }(aU), FU
    }

    function yU(UU, uU, FU, aU) {
      let gU;
      for (; cU(UU, FU, aU);) {
        gU = UU.currentLine;
        const pU = gU.substring(0, 5).toLowerCase();
        if ("#else" === pU) {
          const FU = new tU;
          return uU.children.push(FU), void cU(UU, FU, aU)
        }
        if ("#elif" === pU) {
          const UU = EU(gU, 5);
          uU.children.push(UU), FU = UU
        }
      }
    }

    function cU(UU, uU, FU) {
      for (; UU.canRead;) {
        UU.lineIndex++;
        const aU = UU.currentLine;
        if (aU.indexOf("#") >= 0) {
          const tU = iU.exec(aU);
          if (tU && tU.length) {
            switch (tU[0]) {
              case "#ifdef": {
                const tU = new gU;
                uU.children.push(tU);
                const pU = EU(aU, 6);
                tU.children.push(pU), yU(UU, tU, pU, FU);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const tU = new gU;
                uU.children.push(tU);
                const pU = EU(aU, 7);
                tU.children.push(pU), yU(UU, tU, pU, FU);
                break
              }
              case "#if": {
                const tU = new gU,
                  pU = EU(aU, 3);
                uU.children.push(tU), tU.children.push(pU), yU(UU, tU, pU, FU);
                break
              }
            }
            continue
          }
        }
        const pU = new tU;
        if (pU.line = aU, uU.children.push(pU), "#" === aU[0] && "d" === aU[1]) {
          const UU = aU.replace(";", "").split(" ");
          pU.additionalDefineKey = UU[1], 3 === UU.length && (pU.additionalDefineValue = UU[2])
        }
      }
      return !1
    }

    function zU(UU, uU, FU, gU) {
      const pU = new tU,
        nU = new aU;
      return nU.lineIndex = -1, nU.lines = UU.split("\n"), cU(nU, pU, gU), pU.process(uU, FU, gU)
    }

    function JU(UU, uU) {
      const FU = UU.defines,
        tU = {};
      for (const aU of FU) {
        const UU = aU.replace("#define", "").replace(";", "").trim().split(" ");
        tU[UU[0]] = UU.length > 1 ? UU[1] : ""
      }
      return 0 === UU.processor?.shaderLanguage && (tU.GL_ES = "true"), tU.__VERSION__ = UU.version, tU[UU.platformName] = "true", (0, KU.k)(tU, uU?.isNDCHalfZRange, uU?.NpU, uU?.useExactSrgbConversions), tU
    }

    function SU(UU, uU, FU) {
      let tU;
      for (vU.length = 0; null !== (tU = eU.exec(UU));) vU.push(tU);
      let aU = [UU],
        gU = !1;
      for (const nU of vU) {
        let UU = nU[1];
        if (-1 !== UU.indexOf("__decl__") && (UU = UU.replace(bU, ""), uU.supportsUniformBuffers && (UU = UU.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), UU += "Declaration"), !uU.includesShadersStore[UU]) {
          const tU = uU.shadersRepository + "ShadersInclude/" + UU + ".fx";
          return void ZU.loadFile(tU, (tU => {
            uU.includesShadersStore[UU] = tU, SU(aU.join(""), uU, FU)
          }))
        } {
          let FU = uU.includesShadersStore[UU];
          if (nU[2]) {
            const UU = nU[3].split(",");
            for (let uU = 0; uU < UU.length; uU += 2) {
              const tU = new RegExp(UU[uU], "g"),
                aU = UU[uU + 1];
              FU = FU.replace(tU, aU)
            }
          }
          if (nU[4]) {
            const UU = nU[5];
            if (-1 !== UU.indexOf("..")) {
              const tU = UU.split(".."),
                aU = parseInt(tU[0]);
              let gU = parseInt(tU[1]),
                pU = FU.slice(0);
              FU = "", isNaN(gU) && (gU = uU.indexParameters[tU[1]]);
              for (let UU = aU; UU < gU; UU++) uU.supportsUniformBuffers || (pU = pU.replace(qU, ((UU, uU) => uU + "{X}"))), FU += pU.replace(CU, UU.toString()) + "\n"
            } else uU.supportsUniformBuffers || (FU = FU.replace(qU, ((UU, uU) => uU + "{X}"))), FU = FU.replace(CU, UU)
          }
          const tU = [];
          for (const UU of aU) {
            const uU = UU.split(nU[0]);
            for (let UU = 0; UU < uU.length - 1; UU++) tU.push(uU[UU]), tU.push(FU);
            tU.push(uU[uU.length - 1])
          }
          aU = tU, gU = gU || FU.indexOf("#include<") >= 0 || FU.indexOf("#include <") >= 0
        }
      }
      vU.length = 0;
      const pU = aU.join("");
      gU ? SU(pU.toString(), uU, FU) : FU(pU)
    }
    const ZU = {
      loadFile: (UU, uU, FU, tU, aU, gU) => {
        throw (0, WU.i)("FileTools")
      }
    }
  },
  43654: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU,
      k: () => nU,
      m: () => pU,
      n: () => NU
    });
    var tU = FU(43658);
    const aU = {};

    function gU(UU, uU) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (uU ? uU + "\n" : "") + UU
    }

    function pU(UU, uU, FU, gU, pU, nU, NU) {
      const dU = NU || aU.loadFile;
      if (!dU) throw (0, tU.i)("FileTools");
      return dU(UU, uU, FU, gU, pU, nU)
    }

    function nU(UU, uU, FU, tU) {
      if (UU) return uU ? UU.IS_NDC_HALF_ZRANGE = "" : delete UU.IS_NDC_HALF_ZRANGE, FU ? UU.USE_REVERSE_DEPTHBUFFER = "" : delete UU.USE_REVERSE_DEPTHBUFFER, void(tU ? UU.USE_EXACT_SRGB_CONVERSIONS = "" : delete UU.USE_EXACT_SRGB_CONVERSIONS);
      {
        let UU = "";
        return uU && (UU += "#define IS_NDC_HALF_ZRANGE"), FU && (UU && (UU += "\n"), UU += "#define USE_REVERSE_DEPTHBUFFER"), tU && (UU && (UU += "\n"), UU += "#define USE_EXACT_SRGB_CONVERSIONS"), UU
      }
    }

    function NU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tU = arguments.length > 3 ? arguments[3] : void 0;
      switch (UU) {
        case 3: {
          const UU = new Int8Array(uU);
          return tU && UU.set(new Int8Array(tU)), UU
        }
        case 0: {
          const UU = new Uint8Array(uU);
          return tU && UU.set(new Uint8Array(tU)), UU
        }
        case 4: {
          const UU = "number" !== typeof uU ? new Int16Array(uU) : new Int16Array(FU ? uU / 2 : uU);
          return tU && UU.set(new Int16Array(tU)), UU
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const UU = "number" !== typeof uU ? new Uint16Array(uU) : new Uint16Array(FU ? uU / 2 : uU);
          return tU && UU.set(new Uint16Array(tU)), UU
        }
        case 6: {
          const UU = "number" !== typeof uU ? new Int32Array(uU) : new Int32Array(FU ? uU / 4 : uU);
          return tU && UU.set(new Int32Array(tU)), UU
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const UU = "number" !== typeof uU ? new Uint32Array(uU) : new Uint32Array(FU ? uU / 4 : uU);
          return tU && UU.set(new Uint32Array(tU)), UU
        }
        case 1: {
          const UU = "number" !== typeof uU ? new Float32Array(uU) : new Float32Array(FU ? uU / 4 : uU);
          return tU && UU.set(new Float32Array(tU)), UU
        }
      }
      const aU = new Uint8Array(uU);
      return tU && aU.set(new Uint8Array(tU)), aU
    }
  },
  43658: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU,
      c: () => AU,
      g: () => NU,
      i: () => aU
    });
    const tU = {};

    function aU(UU) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !tU[UU]) return tU[UU] = !0, `${UU} needs to be imported before as it contains a side-effect required by your code.`
    }
    const gU = {};
    let pU = !1,
      nU = 0;

    function NU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tU = function() {
        if ((FU || pU) && 0 === nU) {
          const FU = `${UU}.${uU}`;
          gU[FU] || (gU[FU] = !0, console.warn(`[Babylon.js] ${FU}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return tU.__isSideEffectStub = !0, tU
    }

    function dU(UU) {
      return !!UU && !UU.__isSideEffectStub
    }

    function AU(UU, uU) {
      return {
        get() {},
        set(UU) {
          Object.defineProperty(this, uU, {
            value: UU,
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
  43644: (UU, uU, FU) => {
    function tU() {
      return "undefined" !== typeof window
    }

    function aU() {
      return "undefined" !== typeof navigator
    }

    function gU() {
      return "undefined" !== typeof document
    }

    function pU(UU) {
      let uU = "",
        FU = UU.firstChild;
      for (; FU;) 3 === FU.nodeType && (uU += FU.textContent), FU = FU.nextSibling;
      return uU
    }
    FU.d(uU, {
      e: () => pU,
      f: () => gU,
      j: () => aU,
      l: () => tU
    })
  },
  43815: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      e: () => aU,
      f: () => gU
    });
    class tU extends Error {}
    tU._setPrototypeOf = Object.setPrototypeOf || ((UU, uU) => (UU.__proto__ = uU, UU));
    const aU = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class gU extends tU {
      constructor(UU, uU, FU) {
        super(UU), this.errorCode = uU, this.innerError = FU, this.name = "RuntimeError", tU._setPrototypeOf(this, gU.prototype)
      }
    }
  },
  43811: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => JU,
      c: () => CU,
      g: () => EU,
      h: () => cU,
      k: () => PU,
      o: () => sU,
      q: () => GU,
      t: () => rU,
      x: () => hU,
      A: () => vU
    });
    var tU = FU(43813),
      aU = FU(43644),
      gU = FU(40427);
    class pU {}
    pU.FilesToLoad = {};
    var nU = FU(43815),
      NU = FU(43823),
      dU = FU(40425),
      AU = FU(43654),
      oU = FU(43662),
      WU = FU(42047),
      KU = FU(43664),
      xU = FU(43825);
    const LU = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class eU extends nU.f {
      constructor(UU, uU) {
        super(UU, nU.e.LoadFileError), this.name = "LoadFileError", nU.b._setPrototypeOf(this, eU.prototype), uU instanceof tU.b ? this.request = uU : this.file = uU
      }
    }
    class bU extends nU.f {
      constructor(UU, uU) {
        super(UU, nU.e.RequestFileError), this.request = uU, this.name = "RequestFileError", nU.b._setPrototypeOf(this, bU.prototype)
      }
    }
    class qU extends nU.f {
      constructor(UU, uU) {
        super(UU, nU.e.ReadFileError), this.file = uU, this.name = "ReadFileError", nU.b._setPrototypeOf(this, qU.prototype)
      }
    }
    const CU = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (FU, tU, aU) => 0 !== tU.status || aU >= UU || -1 !== FU.indexOf("file:") ? -1 : Math.pow(2, aU) * uU
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: UU => UU,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: UU => UU,
        CleanUrl: UU => UU = UU.replace(/#/gm, "%23")
      },
      vU = (UU, uU) => {
        if ((!UU || 0 !== UU.indexOf("data:")) && CU.CorsBehavior)
          if ("string" === typeof CU.CorsBehavior || CU.CorsBehavior instanceof String) uU.crossOrigin = CU.CorsBehavior;
          else {
            const FU = CU.CorsBehavior(UU);
            FU && (uU.crossOrigin = FU)
          }
      },
      iU = {
        getRequiredSize: null
      },
      sU = function(UU, uU, FU, aU) {
        let gU, nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          AU = arguments.length > 5 ? arguments[5] : void 0,
          oU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : dU.e.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !oU?._features.forceBitmapOverHTMLImageElement) return FU("LoadImage is only supported in web or BabylonNative environments."), null;
        if (oU?._features.forceBitmapOverHTMLImageElement && "string" !== typeof UU && "undefined" !== typeof Blob) {
          let tU;
          if (UU instanceof Blob) tU = UU;
          else {
            const uU = UU instanceof ArrayBuffer ? UU : (0, xU.n)(UU);
            tU = new Blob([uU], {
              type: nU
            })
          }
          return oU.createImageBitmap(tU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...AU
          }).then(uU).catch((uU => {
            FU && FU("Error while trying to load image: " + UU, uU)
          })), null
        }
        let WU = !1;
        if (UU instanceof ArrayBuffer || ArrayBuffer.isView(UU))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let uU;
            uU = UU instanceof ArrayBuffer ? UU : (0, xU.n)(UU), gU = URL.createObjectURL(new Blob([uU], {
              type: nU
            })), WU = !0
          } else gU = `data:${nU};base64,` + (0, NU.m)(UU);
        else UU instanceof Blob ? (gU = URL.createObjectURL(UU), WU = !0) : (gU = CU.CleanUrl(UU), gU = CU.PreprocessUrl(gU));
        const KU = uU => {
          if (FU) {
            const tU = gU || UU.toString();
            FU(`Error while trying to load image: ${0===tU.indexOf("http")||tU.length<=128?tU:tU.slice(0,128)+"..."}`, uU)
          }
        };
        if (oU?._features.forceBitmapOverHTMLImageElement) return PU(gU, (tU => {
          oU.createImageBitmap(new Blob([tU], {
            type: nU
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...AU
          }).then((UU => {
            uU(UU), WU && URL.revokeObjectURL(gU)
          })).catch((uU => {
            FU && FU("Error while trying to load image: " + UU, uU)
          }))
        }), void 0, aU || void 0, !0, ((UU, uU) => {
          KU(uU)
        })), null;
        const LU = new Image;
        if (iU.getRequiredSize) {
          const uU = iU.getRequiredSize(UU);
          uU.width && (LU.width = uU.width), uU.height && (LU.height = uU.height)
        }
        vU(gU, LU);
        const eU = [],
          bU = () => {
            for (const UU of eU) UU.target.removeEventListener(UU.name, UU.handler);
            eU.length = 0
          };
        eU.push({
          target: LU,
          name: "load",
          handler: () => {
            bU(), uU(LU), WU && LU.src && URL.revokeObjectURL(LU.src)
          }
        }), eU.push({
          target: LU,
          name: "error",
          handler: UU => {
            bU(), KU(UU), WU && LU.src && URL.revokeObjectURL(LU.src)
          }
        }), eU.push({
          target: document,
          name: "securitypolicyviolation",
          handler: UU => {
            if (UU.blockedURI !== LU.src || "bo" === UU.disposition) return;
            bU();
            const uU = new Error(`CSP violation of policy ${UU.effectiveDirective} ${UU.blockedURI}. Current policy is ${UU.originalPolicy}`);
            dU.e.UseFallbackTexture = !1, KU(uU), WU && LU.src && URL.revokeObjectURL(LU.src), LU.src = ""
          }
        }), (() => {
          for (const UU of eU) UU.target.addEventListener(UU.name, UU.handler)
        })();
        const qU = "blob:" === gU.substring(0, 5),
          sU = "data:" === gU.substring(0, 5),
          GU = () => {
            qU || sU || !tU.b.IsCustomRequestAvailable ? LU.src = gU : PU(gU, ((UU, uU, FU) => {
              const tU = new Blob([UU], {
                  type: !nU && FU ? FU : nU
                }),
                aU = URL.createObjectURL(tU);
              WU = !0, LU.src = aU
            }), void 0, aU || void 0, !0, ((UU, uU) => {
              KU(uU)
            }))
          },
          hU = () => {
            aU && aU.loadImage(gU, LU)
          };
        if (!qU && !sU && aU && aU.enableTexturesOffline) aU.open(hU, GU);
        else {
          if (-1 !== gU.indexOf("file:")) {
            const UU = decodeURIComponent(gU.substring(5).toLowerCase());
            if (pU.FilesToLoad[UU] && "undefined" !== typeof URL) {
              try {
                let uU;
                try {
                  uU = URL.createObjectURL(pU.FilesToLoad[UU])
                } catch (EU) {
                  uU = URL.createObjectURL(pU.FilesToLoad[UU])
                }
                LU.src = uU, WU = !0
              } catch (yU) {
                LU.src = ""
              }
              return LU
            }
          }
          GU()
        }
        return LU
      },
      GU = (UU, uU, FU, tU, aU) => {
        const pU = new FileReader,
          nU = {
            onCompleteObservable: new gU.c,
            abort: () => pU.abort()
          };
        return pU.onloadend = () => nU.onCompleteObservable.notifyObservers(nU), aU && (pU.onerror = () => {
          aU(new qU(`Unable to read ${UU.name}`, UU))
        }), pU.onload = UU => {
          uU(UU.target.result)
        }, FU && (pU.onprogress = FU), tU ? pU.readAsArrayBuffer(UU) : pU.readAsText(UU), nU
      },
      PU = (UU, uU, FU, tU, aU, NU, dU) => {
        if (UU.name) return GU(UU, uU, FU, aU, NU ? UU => {
          NU(void 0, UU)
        } : void 0);
        const AU = UU;
        if (-1 !== AU.indexOf("file:")) {
          let UU = decodeURIComponent(AU.substring(5).toLowerCase());
          0 === UU.indexOf("./") && (UU = UU.substring(2));
          const tU = pU.FilesToLoad[UU];
          if (tU) return GU(tU, uU, FU, aU, NU ? UU => NU(void 0, new eU(UU.message, UU.file)) : void 0)
        }
        const {
          match: oU,
          type: xU
        } = zU(AU);
        if (oU) {
          const UU = {
            onCompleteObservable: new gU.c,
            abort: () => () => {}
          };
          try {
            const UU = aU ? JU(AU) : SU(AU);
            uU(UU, void 0, xU)
          } catch (nU) {
            NU ? NU(void 0, nU) : WU.c.Error(nU.message || "Failed to parse the Data URL")
          }
          return KU.b.SetImmediate((() => {
            UU.onCompleteObservable.notifyObservers(UU)
          })), UU
        }
        return hU(AU, ((UU, FU) => {
          uU(UU, FU?.responseURL, FU?.getResponseHeader("content-type"))
        }), FU, tU, aU, NU ? UU => {
          NU(UU.request, new eU(UU.message, UU.request))
        } : void 0, dU)
      },
      hU = (UU, uU, FU, pU, nU, NU, AU) => {
        null !== pU && (pU ?? (pU = dU.e.LastCreatedScene?.offlineProvider)), UU = CU.CleanUrl(UU), UU = CU.PreprocessUrl(UU);
        const oU = CU.BaseUrl + UU;
        let KU = !1;
        const xU = {
            onCompleteObservable: new gU.c,
            abort: () => KU = !0
          },
          LU = () => {
            let UU, gU = new tU.b,
              pU = null;
            const dU = () => {
              gU && (FU && gU.removeEventListener("progress", FU), UU && gU.removeEventListener("readystatechange", UU), gU.removeEventListener("loadend", LU))
            };
            let LU = () => {
              dU(), xU.onCompleteObservable.notifyObservers(xU), xU.onCompleteObservable.clear(), FU = void 0, UU = null, LU = null, NU = void 0, AU = void 0, uU = void 0
            };
            xU.abort = () => {
              KU = !0, LU && LU(), gU && gU.readyState !== (XMLHttpRequest.DONE || 4) && gU.abort(), null !== pU && (clearTimeout(pU), pU = null), gU = null
            };
            const eU = UU => {
                const uU = UU.message || "Unknown error";
                NU && gU ? NU(new bU(uU, gU)) : WU.c.Error(uU)
              },
              qU = WU => {
                if (gU) {
                  if (gU.open("GET", oU), AU) try {
                    AU(gU)
                  } catch (xU) {
                    return void eU(xU)
                  }
                  nU && (gU.responseType = "arraybuffer"), FU && gU.addEventListener("progress", FU), LU && gU.addEventListener("loadend", LU), UU = () => {
                    if (!KU && gU && gU.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (UU && gU.removeEventListener("readystatechange", UU), gU.status >= 200 && gU.status < 300 || 0 === gU.status && (!(0, aU.l)() || yU())) {
                        const UU = nU ? gU.response : gU.responseText;
                        if (null !== UU) {
                          try {
                            uU && uU(UU, gU)
                          } catch (xU) {
                            eU(xU)
                          }
                          return
                        }
                      }
                      const FU = CU.DefaultRetryStrategy;
                      if (FU) {
                        const UU = FU(oU, gU, WU);
                        if (-1 !== UU) return dU(), gU = new tU.b, void(pU = setTimeout((() => qU(WU + 1)), UU))
                      }
                      const AU = new bU("Error status: " + gU.status + " " + gU.statusText + " - Unable to load " + oU, gU);
                      NU && NU(AU)
                    }
                  }, gU.addEventListener("readystatechange", UU), gU.send()
                }
              };
            qU(0)
          };
        if (pU && pU.enableSceneOffline && !UU.startsWith("blob:")) {
          const tU = UU => {
              UU && UU.status > 400 ? NU && NU(UU) : LU()
            },
            aU = () => {
              pU && pU.loadFile(CU.BaseUrl + UU, (UU => {
                !KU && uU && uU(UU), xU.onCompleteObservable.notifyObservers(xU)
              }), FU ? UU => {
                !KU && FU && FU(UU)
              } : void 0, tU, nU)
            };
          pU.open(aU, tU)
        } else LU();
        return xU
      },
      EU = UU => {
        const {
          match: uU,
          type: FU
        } = zU(UU);
        if (uU) return FU || void 0;
        const tU = UU.lastIndexOf(".");
        switch (UU.substring(tU + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "Km":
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
      yU = () => "undefined" !== typeof location && "file:" === location.protocol,
      cU = UU => LU.test(UU),
      zU = UU => {
        const uU = LU.exec(UU);
        if (null === uU || 0 === uU.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: uU[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function JU(UU) {
      return (0, NU.e)(UU.split(",")[1])
    }
    const SU = UU => (0, NU.i)(UU.split(",")[1]);
    let ZU;
    const jU = (UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) => {
      ZU = {
        DecodeBase64UrlToBinary: UU,
        DecodeBase64UrlToString: uU,
        DefaultRetryStrategy: FU.DefaultRetryStrategy,
        BaseUrl: FU.BaseUrl,
        CorsBehavior: FU.CorsBehavior,
        PreprocessUrl: FU.PreprocessUrl,
        IsBase64DataUrl: tU,
        IsFileURL: aU,
        LoadFile: gU,
        LoadImage: pU,
        ReadFile: nU,
        RequestFile: NU,
        SetCorsBehavior: dU
      }, Object.defineProperty(ZU, "DefaultRetryStrategy", {
        get: function() {
          return FU.DefaultRetryStrategy
        },
        set: function(UU) {
          FU.DefaultRetryStrategy = UU
        }
      }), Object.defineProperty(ZU, "BaseUrl", {
        get: function() {
          return FU.BaseUrl
        },
        set: function(UU) {
          FU.BaseUrl = UU
        }
      }), Object.defineProperty(ZU, "PreprocessUrl", {
        get: function() {
          return FU.PreprocessUrl
        },
        set: function(UU) {
          FU.PreprocessUrl = UU
        }
      }), Object.defineProperty(ZU, "CorsBehavior", {
        get: function() {
          return FU.CorsBehavior
        },
        set: function(UU) {
          FU.CorsBehavior = UU
        }
      })
    };
    let QU = !1;

    function rU() {
      QU || (QU = !0, jU(JU, SU, CU, cU, yU, PU, sU, GU, hU, vU), AU.c.loadFile = PU, AU.c.loadImage = sU, oU.p.loadFile = PU)
    }
  },
  43832: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => gU,
      j: () => pU
    });
    let tU = null;

    function aU() {
      if (tU) return tU;
      const UU = new ArrayBuffer(4),
        uU = new Float32Array(UU),
        FU = new Uint32Array(UU),
        aU = new Uint32Array(512),
        gU = new Uint32Array(512);
      for (let tU = 0; tU < 256; ++tU) {
        const UU = tU - 127;
        UU < -24 ? (aU[tU] = 0, aU[256 | tU] = 32768, gU[tU] = 24, gU[256 | tU] = 24) : UU < -14 ? (aU[tU] = 1024 >> -UU - 14, aU[256 | tU] = 1024 >> -UU - 14 | 32768, gU[tU] = -UU - 1, gU[256 | tU] = -UU - 1) : UU <= 15 ? (aU[tU] = UU + 15 << 10, aU[256 | tU] = UU + 15 << 10 | 32768, gU[tU] = 13, gU[256 | tU] = 13) : UU < 128 ? (aU[tU] = 31744, aU[256 | tU] = 64512, gU[tU] = 24, gU[256 | tU] = 24) : (aU[tU] = 31744, aU[256 | tU] = 64512, gU[tU] = 13, gU[256 | tU] = 13)
      }
      const pU = new Uint32Array(2048),
        nU = new Uint32Array(64),
        NU = new Uint32Array(64);
      for (let tU = 1; tU < 1024; ++tU) {
        let UU = tU << 13,
          uU = 0;
        for (; 0 === (8388608 & UU);) UU <<= 1, uU -= 8388608;
        UU &= -8388609, uU += 947912704, pU[tU] = UU | uU
      }
      for (let tU = 1024; tU < 2048; ++tU) pU[tU] = 939524096 + (tU - 1024 << 13);
      for (let tU = 1; tU < 31; ++tU) nU[tU] = tU << 23;
      nU[31] = 1199570944, nU[32] = 2147483648;
      for (let tU = 33; tU < 63; ++tU) nU[tU] = 2147483648 + (tU - 32 << 23);
      nU[63] = 3347054592;
      for (let tU = 1; tU < 64; ++tU) 32 !== tU && (NU[tU] = 1024);
      return tU = {
        floatView: uU,
        uint32View: FU,
        baseTable: aU,
        shiftTable: gU,
        mantissaTable: pU,
        exponentTable: nU,
        offsetTable: NU
      }, tU
    }
    const gU = 65504;

    function pU(UU) {
      const uU = aU();
      uU.floatView[0] = UU;
      const FU = uU.uint32View[0],
        tU = FU >> 23 & 511;
      return uU.baseTable[tU] + ((8388607 & FU) >> uU.shiftTable[tU])
    }

    function nU(UU) {
      const uU = aU();
      return uU.uint32View[0] = uU.mantissaTable[uU.offsetTable[UU >> 10] + (1023 & UU)] + uU.exponentTable[UU >> 10], uU.floatView[0]
    }
  },
  43823: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      i: () => aU,
      m: () => tU
    });
    const tU = UU => {
        const uU = ArrayBuffer.isView(UU) ? new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength) : new Uint8Array(UU);
        return "function" === typeof uU.toBase64 ? uU.toBase64() : function(UU) {
          const uU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let FU, tU, aU, gU, pU, nU, NU, dU = "",
            AU = 0;
          for (; AU < UU.length;) FU = UU[AU++], tU = AU < UU.length ? UU[AU++] : Number.NaN, aU = AU < UU.length ? UU[AU++] : Number.NaN, gU = FU >> 2, pU = (3 & FU) << 4 | tU >> 4, nU = (15 & tU) << 2 | aU >> 6, NU = 63 & aU, isNaN(tU) ? nU = NU = 64 : isNaN(aU) && (NU = 64), dU += uU.charAt(gU) + uU.charAt(pU) + uU.charAt(nU) + uU.charAt(NU);
          return dU
        }(uU)
      },
      aU = UU => atob(UU),
      gU = UU => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(UU).buffer : function(UU) {
        const uU = aU(UU),
          FU = uU.length,
          tU = new Uint8Array(new ArrayBuffer(FU));
        for (let aU = 0; aU < FU; aU++) tU[aU] = uU.charCodeAt(aU);
        return tU.buffer
      }(UU)
  },
  43664: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      c: () => pU
    });
    let tU = [];
    class aU {
      static SetImmediate(UU) {
        0 === tU.length && setTimeout((() => {
          const UU = tU;
          tU = [];
          for (const uU of UU) uU()
        }), 1), tU.push(UU)
      }
    }

    function gU(UU, uU, FU) {
      try {
        if (UU()) return uU(), !0
      } catch (tU) {
        return FU?.(tU), !0
      }
      return !1
    }
    const pU = function(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        pU = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && gU(UU, uU, FU)) return null;
      const nU = setInterval((() => {
        gU(UU, uU, FU) ? clearInterval(nU) : (aU -= tU, aU < 0 && (clearInterval(nU), FU?.(new Error("Operation timed out after maximum retries. " + (pU || "")), !0)))
      }), tU);
      return () => clearInterval(nU)
    }
  },
  43813: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(tU.CustomRequestHeaders).length > 0 || tU.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(UU) {
        return UU = (UU = UU.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(UU) {
        return tU.SkipRequestModificationForBabylonCDN && (UU.includes("preview.babylonjs.com") || UU.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(UU) {
        const uU = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (tU._ShouldSkipRequestModifications(UU)) return {
          url: UU,
          headers: uU
        };
        for (const aU in tU.CustomRequestHeaders) {
          const UU = tU.CustomRequestHeaders[aU];
          UU && (uU[aU] = UU)
        }
        const FU = {
          setRequestHeader: (UU, FU) => {
            uU[UU] = FU
          }
        };
        for (const aU of tU.CustomRequestModifiers) {
          if (tU._ShouldSkipRequestModifications(UU)) break;
          const uU = aU(FU, UU);
          "string" === typeof uU && (UU = uU)
        }
        return {
          url: UU,
          headers: uU
        }
      }
      static async FetchAsync(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FU = uU.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: aU,
            headers: gU
          } = tU._CollectCustomizations(tU._CleanUrl(UU), uU.headers ?? {});
          return await fetch(aU, {
            method: FU,
            headers: gU,
            body: uU.body ?? void 0
          })
        }
        return await new Promise(((aU, gU) => {
          const pU = new tU;
          pU.responseType = "arraybuffer", pU.addEventListener("readystatechange", (() => {
            if (4 === pU.readyState)
              if (pU.status >= 200 && pU.status < 300) {
                const UU = "undefined" !== typeof Headers ? new Headers : void 0,
                  uU = pU.getResponseHeader("Content-Type");
                uU && UU && UU.set("Content-Type", uU), "undefined" !== typeof Response ? aU(new Response(pU.response, {
                  status: pU.status,
                  statusText: pU.statusText,
                  headers: UU
                })) : aU({
                  ok: !0,
                  status: pU.status,
                  statusText: pU.statusText,
                  headers: {
                    get: UU => pU.getResponseHeader(UU)
                  },
                  arrayBuffer: async () => await Promise.resolve(pU.response)
                })
              } else gU(new Error(`HTTP ${pU.status} loading '${pU.requestURL}': ${pU.statusText}`))
          })), pU.open(FU, UU, uU.headers), pU.send(uU.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(UU) {
        this._xhr.onprogress = UU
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
      set responseType(UU) {
        this._xhr.responseType = UU
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(UU) {
        this._xhr.timeout = UU
      }
      addEventListener(UU, uU, FU) {
        this._xhr.addEventListener(UU, uU, FU)
      }
      removeEventListener(UU, uU, FU) {
        this._xhr.removeEventListener(UU, uU, FU)
      }
      abort() {
        this._xhr.abort()
      }
      send(UU) {
        this._xhr.send(UU)
      }
      open(UU, uU, FU) {
        const {
          url: aU,
          headers: gU
        } = tU._CollectCustomizations(uU, FU);
        this._requestURL = tU._CleanUrl(aU), this._xhr.open(UU, this._requestURL, !0);
        for (const tU in gU) this._xhr.setRequestHeader(tU, gU[tU])
      }
      setRequestHeader(UU, uU) {
        this._xhr.setRequestHeader(UU, uU)
      }
      getResponseHeader(UU) {
        return this._xhr.getResponseHeader(UU)
      }
    }
    tU.CustomRequestHeaders = {}, tU.CustomRequestModifiers = new Array, tU.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);