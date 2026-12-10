export const id = 328;
export const ids = [328];
export const modules = {
  44833: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN,
      g: () => rN,
      k: () => HN,
      n: () => LN,
      o: () => FN,
      r: () => KN,
      v: () => fN
    });
    var tN = eN(42991),
      ON = eN(44839);

    function VN(NN, nN, eN, tN) {
      switch (nN) {
        case 5120: {
          let nN = NN.getInt8(eN);
          return tN && (nN = Math.max(nN / 127, -1)), nN
        }
        case 5121: {
          let nN = NN.getUint8(eN);
          return tN && (nN /= 255), nN
        }
        case 5122: {
          let nN = NN.getInt16(eN, !0);
          return tN && (nN = Math.max(nN / 32767, -1)), nN
        }
        case 5123: {
          let nN = NN.getUint16(eN, !0);
          return tN && (nN /= 65535), nN
        }
        case 5131:
          return (0, ON.c)(NN.getUint16(eN, !0));
        case 5124:
          return NN.getInt32(eN, !0);
        case 5125:
          return NN.getUint32(eN, !0);
        case 5126:
          return NN.getFloat32(eN, !0);
        default:
          throw new Error(`Invalid component type ${nN}`)
      }
    }

    function uN(NN, nN, eN, tN, VN) {
      switch (nN) {
        case 5120:
          tN && (VN = Math.round(127 * VN)), NN.setInt8(eN, VN);
          break;
        case 5121:
          tN && (VN = Math.round(255 * VN)), NN.setUint8(eN, VN);
          break;
        case 5122:
          tN && (VN = Math.round(32767 * VN)), NN.setInt16(eN, VN, !0);
          break;
        case 5123:
          tN && (VN = Math.round(65535 * VN)), NN.setUint16(eN, VN, !0);
          break;
        case 5131:
          NN.setUint16(eN, (0, ON.g)(VN), !0);
          break;
        case 5124:
          NN.setInt32(eN, VN, !0);
          break;
        case 5125:
          NN.setUint32(eN, VN, !0);
          break;
        case 5126:
          NN.setFloat32(eN, VN, !0);
          break;
        default:
          throw new Error(`Invalid component type ${nN}`)
      }
    }

    function KN(NN) {
      switch (NN) {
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
          throw new Error(`Invalid type '${NN}'`)
      }
    }

    function HN(NN, nN, eN, tN, ON, HN, FN, fN) {
      const rN = new Array(tN),
        dN = new Array(tN);
      if (NN instanceof Array) {
        let ON = nN / 4;
        const VN = eN / 4;
        for (let nN = 0; nN < HN; nN += tN) {
          for (let nN = 0; nN < tN; nN++) rN[nN] = dN[nN] = NN[ON + nN];
          fN(dN, nN);
          for (let nN = 0; nN < tN; nN++) rN[nN] !== dN[nN] && (NN[ON + nN] = dN[nN]);
          ON += VN
        }
      } else {
        const LN = ArrayBuffer.isView(NN) ? new DataView(NN.buffer, NN.byteOffset, NN.byteLength) : new DataView(NN),
          BN = KN(ON);
        for (let NN = 0; NN < HN; NN += tN) {
          for (let NN = 0, eN = nN; NN < tN; NN++, eN += BN) rN[NN] = dN[NN] = VN(LN, ON, eN, FN);
          fN(dN, NN);
          for (let NN = 0, eN = nN; NN < tN; NN++, eN += BN) rN[NN] !== dN[NN] && uN(LN, ON, eN, FN, dN[NN]);
          nN += eN
        }
      }
    }

    function FN(NN, nN, eN, ON, VN, uN, FN, fN) {
      const rN = nN * KN(eN),
        dN = FN * nN;
      if (5126 !== eN || VN !== rN) {
        const tN = new Float32Array(dN);
        return HN(NN, ON, VN, nN, eN, dN, uN, ((NN, eN) => {
          for (let ON = 0; ON < nN; ON++) tN[eN + ON] = NN[ON]
        })), tN
      }
      if (!(NN instanceof Array || NN instanceof Float32Array) || 0 !== ON || NN.length !== dN) {
        if (NN instanceof Array) {
          const nN = ON / 4;
          return NN.slice(nN, nN + dN)
        }
        if (ArrayBuffer.isView(NN)) {
          const nN = NN.byteOffset + ON;
          return 0 !== (3 & nN) && (tN.c.Warn("Float array must be aligned to 4-bytes border"), fN = !0), fN ? new Float32Array(NN.buffer.slice(nN, nN + dN * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(NN.buffer, nN, dN)
        }
        return new Float32Array(NN, ON, dN)
      }
      return fN ? NN.slice() : NN
    }

    function fN(NN, nN, eN, ON, VN, uN, FN) {
      const fN = KN(eN),
        rN = function(NN) {
          switch (NN) {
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
              throw new Error(`Invalid component type '${NN}'`)
          }
        }(eN),
        dN = uN * nN;
      if (Array.isArray(NN)) {
        if (0 !== (3 & ON) || 0 !== (3 & VN)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const tN = ON / 4,
          KN = VN / 4;
        if (tN + (uN - 1) * KN + nN > NN.length) throw new Error("Last accessed index is out of bounds.");
        if (KN < nN) throw new Error("Data stride cannot be smaller than the component size.");
        if (KN !== nN) {
          const tN = new rN(dN);
          return HN(NN, ON, VN, nN, eN, dN, !1, ((NN, eN) => {
            for (let ON = 0; ON < nN; ON++) tN[eN + ON] = NN[ON]
          })), tN
        }
        return new rN(NN.slice(tN, tN + dN))
      }
      let LN, BN = ON;
      ArrayBuffer.isView(NN) ? (LN = NN.buffer, BN += NN.byteOffset) : LN = NN;
      if (BN + (uN - 1) * VN + nN * fN > LN.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const jN = nN * fN;
      if (VN < jN) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (VN !== jN) {
        const NN = new rN(dN),
          eN = new Uint8Array(LN, BN),
          tN = new Uint8Array(NN.buffer),
          ON = nN * fN;
        for (let nN = 0, KN = 0, HN = 0; nN < uN; nN++, KN += VN, HN += ON) tN.set(eN.subarray(KN, KN + ON), HN);
        return NN
      }
      return 1 !== fN && 0 !== (BN & fN - 1) && (tN.c.Warn("Array must be aligned to border of element size. Data will be copied."), FN = !0), FN ? new rN(LN.slice(BN, BN + dN * fN)) : new rN(LN, BN, dN)
    }

    function rN(NN, nN, eN, ON, VN, uN, FN, fN) {
      const rN = nN * KN(eN),
        dN = FN * nN;
      if (fN.length !== dN) throw new Error("Output length is not valid");
      if (5126 === eN && VN === rN)
        if (NN instanceof Array) {
          const nN = ON / 4;
          fN.set(NN, nN)
        } else if (ArrayBuffer.isView(NN)) {
        const nN = NN.byteOffset + ON;
        if (0 !== (3 & nN)) return tN.c.Warn("Float array must be aligned to 4-bytes border"), void fN.set(new Float32Array(NN.buffer.slice(nN, nN + dN * Float32Array.BYTES_PER_ELEMENT)));
        const eN = new Float32Array(NN.buffer, nN, dN);
        fN.set(eN)
      } else {
        const nN = new Float32Array(NN, ON, dN);
        fN.set(nN)
      } else HN(NN, ON, VN, nN, eN, dN, uN, ((NN, eN) => {
        for (let tN = 0; tN < nN; tN++) fN[eN + tN] = NN[tN]
      }))
    }

    function dN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(NN)) {
        for (let ON = 0; ON < nN; ON++)
          if (NN[eN + ON] - tN > 65535) return !0;
        return !1
      }
      return 4 === NN.BYTES_PER_ELEMENT
    }

    function LN(NN) {
      const nN = NN.buffer;
      if (nN instanceof ArrayBuffer) return NN;
      const eN = new ArrayBuffer(NN.byteLength);
      return new Uint8Array(eN).set(new Uint8Array(nN, NN.byteOffset, NN.byteLength)), eN
    }
  },
  44661: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => wN,
      d: () => JN,
      h: () => iN,
      g: () => yN,
      l: () => CN
    });
    class tN {
      constructor() {
        this.children = []
      }
      isValid(NN) {
        return !0
      }
      process(NN, nN, eN) {
        let tN = "";
        if (this.line) {
          let eN = this.line;
          const ON = nN.processor;
          if (ON) {
            ON.lineProcessor && (eN = ON.lineProcessor(eN, nN.isFragment, nN.processingContext));
            const tN = nN.processor?.attributeKeywordName ?? "attribute",
              VN = nN.isFragment && nN.processor?.varyingFragmentKeywordName ? nN.processor?.varyingFragmentKeywordName : !nN.isFragment && nN.processor?.varyingVertexKeywordName ? nN.processor?.varyingVertexKeywordName : "varying";
            if (!nN.isFragment && ON.attributeProcessor && this.line.startsWith(tN)) eN = ON.attributeProcessor(this.line, NN, nN.processingContext);
            else if (ON.varyingProcessor && (ON.varyingCheck?.(this.line, nN.isFragment) || !ON.varyingCheck && this.line.startsWith(VN))) eN = ON.varyingProcessor(this.line, nN.isFragment, NN, nN.processingContext);
            else if (ON.uniformProcessor && ON.uniformRegexp && ON.uniformRegexp.test(this.line)) nN.lookForClosingBracketForUniformBuffer || (eN = ON.uniformProcessor(this.line, nN.isFragment, NN, nN.processingContext));
            else if (ON.uniformBufferProcessor && ON.uniformBufferRegexp && ON.uniformBufferRegexp.test(this.line)) nN.lookForClosingBracketForUniformBuffer || (eN = ON.uniformBufferProcessor(this.line, nN.isFragment, nN.processingContext), nN.lookForClosingBracketForUniformBuffer = !0);
            else if (ON.textureProcessor && ON.textureRegexp && ON.textureRegexp.test(this.line)) eN = ON.textureProcessor(this.line, nN.isFragment, NN, nN.processingContext);
            else if ((ON.uniformProcessor || ON.uniformBufferProcessor) && this.line.startsWith("uniform") && !nN.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? ON.uniformProcessor && (eN = ON.uniformProcessor(this.line, nN.isFragment, NN, nN.processingContext)) : ON.uniformBufferProcessor && (eN = ON.uniformBufferProcessor(this.line, nN.isFragment, nN.processingContext), nN.lookForClosingBracketForUniformBuffer = !0)
            }
            nN.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (nN.lookForClosingBracketForUniformBuffer = !1, ON.endOfUniformBufferProcessor && (eN = ON.endOfUniformBufferProcessor(this.line, nN.isFragment, nN.processingContext)))
          }
          tN += eN + "\n"
        }
        for (const ON of this.children) tN += ON.process(NN, nN, eN);
        return this.additionalDefineKey && (NN[this.additionalDefineKey] = this.additionalDefineValue || "true", eN[this.additionalDefineKey] = NN[this.additionalDefineKey]), tN
      }
    }
    class ON {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(NN) {
        this._lines.length = 0;
        for (const nN of NN) {
          if (!nN || "\r" === nN) continue;
          if ("#" === nN[0]) {
            this._lines.push(nN);
            continue
          }
          const NN = nN.trim();
          if (!NN) continue;
          if (NN.startsWith("//")) {
            this._lines.push(nN);
            continue
          }
          const eN = NN.indexOf(";");
          if (-1 === eN) this._lines.push(NN);
          else if (eN === NN.length - 1) NN.length > 1 && this._lines.push(NN);
          else {
            const NN = nN.split(";");
            for (let nN = 0; nN < NN.length; nN++) {
              let eN = NN[nN];
              eN && (eN = eN.trim(), eN && this._lines.push(eN + (nN !== NN.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class VN extends tN {
      process(NN, nN, eN) {
        for (let tN = 0; tN < this.children.length; tN++) {
          const ON = this.children[tN];
          if (ON.isValid(NN)) return ON.process(NN, nN, eN)
        }
        return ""
      }
    }
    class uN extends tN {
      isValid(NN) {
        return this.testExpression.isTrue(NN)
      }
    }
    class KN {
      isTrue(NN) {
        return !0
      }
      static postfixToInfix(NN) {
        const nN = [];
        for (const eN of NN)
          if (void 0 === KN._OperatorPriority[eN]) nN.push(eN);
          else {
            const NN = nN[nN.length - 1],
              tN = nN[nN.length - 2];
            nN.length -= 2, nN.push(`(${tN}${eN}${NN})`)
          } return nN[nN.length - 1]
      }
      static infixToPostfix(NN) {
        const nN = KN._InfixToPostfixCache.get(NN);
        if (nN) return nN.accessTime = Date.now(), nN.result;
        if (!NN.includes("&&") && !NN.includes("||") && !NN.includes(")") && !NN.includes("(")) return [NN];
        const eN = [];
        let tN = -1;
        const ON = () => {
            fN = fN.trim(), "" !== fN && (eN.push(fN), fN = "")
          },
          VN = NN => {
            tN < KN._Stack.length - 1 && (KN._Stack[++tN] = NN)
          },
          uN = () => KN._Stack[tN],
          HN = () => -1 === tN ? "!!INVALID EXPRESSION!!" : KN._Stack[tN--];
        let FN = 0,
          fN = "";
        for (; FN < NN.length;) {
          const nN = NN.charAt(FN),
            rN = FN < NN.length - 1 ? NN.substring(FN, 2 + FN) : "";
          if ("(" === nN) fN = "", VN(nN);
          else if (")" === nN) {
            for (ON(); - 1 !== tN && "(" !== uN();) eN.push(HN());
            HN()
          } else if (KN._OperatorPriority[rN] > 1) {
            for (ON(); - 1 !== tN && KN._OperatorPriority[uN()] >= KN._OperatorPriority[rN];) eN.push(HN());
            VN(rN), FN++
          } else fN += nN;
          FN++
        }
        for (ON(); - 1 !== tN;) "(" === uN() ? HN() : eN.push(HN());
        return KN._InfixToPostfixCache.size >= KN.InfixToPostfixCacheLimitSize && KN.ClearCache(), KN._InfixToPostfixCache.set(NN, {
          result: eN,
          accessTime: Date.now()
        }), eN
      }
      static ClearCache() {
        const NN = Array.from(KN._InfixToPostfixCache.entries()).sort(((NN, nN) => NN[1].accessTime - nN[1].accessTime));
        for (let nN = 0; nN < KN.InfixToPostfixCacheCleanupSize; nN++) KN._InfixToPostfixCache.delete(NN[nN][0])
      }
    }
    KN.InfixToPostfixCacheLimitSize = 5e4, KN.InfixToPostfixCacheCleanupSize = 25e3, KN._InfixToPostfixCache = new Map, KN._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, KN._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class HN extends KN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = NN, this.not = nN
      }
      isTrue(NN) {
        let nN = void 0 !== NN[this.define];
        return this.not && (nN = !nN), nN
      }
    }
    class FN extends KN {
      isTrue(NN) {
        return this.leftOperand.isTrue(NN) || this.rightOperand.isTrue(NN)
      }
    }
    class fN extends KN {
      isTrue(NN) {
        return this.leftOperand.isTrue(NN) && this.rightOperand.isTrue(NN)
      }
    }
    class rN extends KN {
      constructor(NN, nN, eN) {
        super(), this.define = NN, this.operand = nN, this.testValue = eN
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(NN) {
        let nN = !1;
        const eN = parseInt(void 0 != NN[this.define] ? NN[this.define] : this.define),
          tN = parseInt(void 0 != NN[this.testValue] ? NN[this.testValue] : this.testValue);
        if (isNaN(eN) || isNaN(tN)) return !1;
        switch (this.operand) {
          case ">":
            nN = eN > tN;
            break;
          case "<":
            nN = eN < tN;
            break;
          case "<=":
            nN = eN <= tN;
            break;
          case ">=":
            nN = eN >= tN;
            break;
          case "==":
            nN = eN === tN;
            break;
          case "!=":
            nN = eN !== tN
        }
        return nN
      }
    }
    var dN = eN(44658),
      LN = eN(44656);
    const BN = /defined\s*?\((.+?)\)/g,
      jN = /defined\s*?\[(.+?)\]/g,
      TN = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      hN = /__decl__/,
      RN = /light\{X\}.(\w*)/g,
      XN = /\{X\}/g,
      YN = [],
      gN = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function JN(NN) {
      NN.processor && NN.processor.initializeShaders && NN.processor.initializeShaders(NN.processingContext)
    }

    function iN(NN, nN, eN, tN) {
      nN.processor?.preProcessShaderCode && (NN = nN.processor.preProcessShaderCode(NN, nN.isFragment)), yN(NN, nN, (NN => {
        nN.processCodeAfterIncludes && (NN = nN.processCodeAfterIncludes(nN.isFragment ? "fragment" : "vertex", NN, nN.defines));
        const ON = function(NN, nN, eN) {
          let tN = function(NN, nN) {
            if (nN.processor?.noPrecision) return NN;
            const eN = nN.shouldUseHighPrecisionShader; - 1 === NN.indexOf("precision highp float") ? NN = eN ? "precision highp float;\n" + NN : "precision mediump float;\n" + NN : eN || (NN = NN.replace("precision highp float", "precision mediump float"));
            return NN
          }(NN, nN);
          if (!nN.processor) return tN;
          if (0 === nN.processor.shaderLanguage && -1 !== tN.indexOf("#version 3") && (tN = tN.replace("#version 300 es", ""), !nN.processor.parseGLES3)) return tN;
          const ON = nN.defines,
            VN = oN(nN, eN);
          nN.processor.preProcessor && (tN = nN.processor.preProcessor(tN, ON, VN, nN.isFragment, nN.processingContext));
          const uN = {};
          tN = cN(tN, VN, nN, uN), nN.processor.postProcessor && (tN = nN.processor.postProcessor(tN, ON, nN.isFragment, nN.processingContext, eN ? {
            drawBuffersExtensionDisabled: !eN.getCaps().drawBuffersExtension
          } : {}, VN, uN));
          eN?._features.needShaderCodeInlining && (tN = eN.inlineShaderCode(tN));
          return tN
        }(NN, nN, tN);
        eN(ON, NN)
      }))
    }

    function wN(NN, nN, eN) {
      return eN.processor && eN.processor.finalizeShaders ? eN.processor.finalizeShaders(NN, nN, eN.processingContext) : {
        vertexCode: NN,
        fragmentCode: nN
      }
    }

    function ZN(NN) {
      const nN = /defined\((.+)\)/.exec(NN);
      if (nN && nN.length) return new HN(nN[1].trim(), "!" === NN[0]);
      const eN = ["==", "!=", ">=", "<=", "<", ">"];
      let tN = "",
        ON = 0;
      for (tN of eN)
        if (ON = NN.indexOf(tN), ON > -1) break;
      if (-1 === ON) return new HN(NN);
      const VN = NN.substring(0, ON).trim(),
        uN = NN.substring(ON + tN.length).trim();
      return new rN(VN, tN, uN)
    }

    function bN(NN, nN) {
      const eN = new uN,
        tN = NN.substring(0, nN);
      let ON = NN.substring(nN);
      return ON = ON.substring(0, (ON.indexOf("//") + 1 || ON.length + 1) - 1).trim(), eN.testExpression = "#ifdef" === tN ? new HN(ON) : "#ifndef" === tN ? new HN(ON, !0) : function(NN) {
        NN = NN.replace(BN, "defined[$1]");
        const nN = KN.infixToPostfix(NN),
          eN = [];
        for (const ON of nN)
          if ("||" !== ON && "&&" !== ON) eN.push(ON);
          else if (eN.length >= 2) {
          let NN = eN[eN.length - 1],
            nN = eN[eN.length - 2];
          eN.length -= 2;
          const tN = "&&" == ON ? new fN : new FN;
          "string" === typeof NN && (NN = NN.replace(jN, "defined($1)")), "string" === typeof nN && (nN = nN.replace(jN, "defined($1)")), tN.leftOperand = "string" === typeof nN ? ZN(nN) : nN, tN.rightOperand = "string" === typeof NN ? ZN(NN) : NN, eN.push(tN)
        }
        let tN = eN[eN.length - 1];
        return "string" === typeof tN && (tN = tN.replace(jN, "defined($1)")), "string" === typeof tN ? ZN(tN) : tN
      }(ON), eN
    }

    function GN(NN, nN, eN, ON) {
      let VN;
      for (; sN(NN, eN, ON);) {
        VN = NN.currentLine;
        const uN = VN.substring(0, 5).toLowerCase();
        if ("#else" === uN) {
          const eN = new tN;
          return nN.children.push(eN), void sN(NN, eN, ON)
        }
        if ("#elif" === uN) {
          const NN = bN(VN, 5);
          nN.children.push(NN), eN = NN
        }
      }
    }

    function sN(NN, nN, eN) {
      for (; NN.canRead;) {
        NN.lineIndex++;
        const ON = NN.currentLine;
        if (ON.indexOf("#") >= 0) {
          const tN = gN.exec(ON);
          if (tN && tN.length) {
            switch (tN[0]) {
              case "#ifdef": {
                const tN = new VN;
                nN.children.push(tN);
                const uN = bN(ON, 6);
                tN.children.push(uN), GN(NN, tN, uN, eN);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const tN = new VN;
                nN.children.push(tN);
                const uN = bN(ON, 7);
                tN.children.push(uN), GN(NN, tN, uN, eN);
                break
              }
              case "#if": {
                const tN = new VN,
                  uN = bN(ON, 3);
                nN.children.push(tN), tN.children.push(uN), GN(NN, tN, uN, eN);
                break
              }
            }
            continue
          }
        }
        const uN = new tN;
        if (uN.line = ON, nN.children.push(uN), "#" === ON[0] && "d" === ON[1]) {
          const NN = ON.replace(";", "").split(" ");
          uN.additionalDefineKey = NN[1], 3 === NN.length && (uN.additionalDefineValue = NN[2])
        }
      }
      return !1
    }

    function cN(NN, nN, eN, VN) {
      const uN = new tN,
        KN = new ON;
      return KN.lineIndex = -1, KN.lines = NN.split("\n"), sN(KN, uN, VN), uN.process(nN, eN, VN)
    }

    function oN(NN, nN) {
      const eN = NN.defines,
        tN = {};
      for (const ON of eN) {
        const NN = ON.replace("#define", "").replace(";", "").trim().split(" ");
        tN[NN[0]] = NN.length > 1 ? NN[1] : ""
      }
      return 0 === NN.processor?.shaderLanguage && (tN.GL_ES = "true"), tN.__VERSION__ = NN.version, tN[NN.platformName] = "true", (0, LN.k)(tN, nN?.isNDCHalfZRange, nN?.PuN, nN?.useExactSrgbConversions), tN
    }

    function yN(NN, nN, eN) {
      let tN;
      for (YN.length = 0; null !== (tN = TN.exec(NN));) YN.push(tN);
      let ON = [NN],
        VN = !1;
      for (const KN of YN) {
        let NN = KN[1];
        if (-1 !== NN.indexOf("__decl__") && (NN = NN.replace(hN, ""), nN.supportsUniformBuffers && (NN = NN.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), NN += "Declaration"), !nN.includesShadersStore[NN]) {
          const tN = nN.shadersRepository + "ShadersInclude/" + NN + ".fx";
          return void CN.loadFile(tN, (tN => {
            nN.includesShadersStore[NN] = tN, yN(ON.join(""), nN, eN)
          }))
        } {
          let eN = nN.includesShadersStore[NN];
          if (KN[2]) {
            const NN = KN[3].split(",");
            for (let nN = 0; nN < NN.length; nN += 2) {
              const tN = new RegExp(NN[nN], "g"),
                ON = NN[nN + 1];
              eN = eN.replace(tN, ON)
            }
          }
          if (KN[4]) {
            const NN = KN[5];
            if (-1 !== NN.indexOf("..")) {
              const tN = NN.split(".."),
                ON = parseInt(tN[0]);
              let VN = parseInt(tN[1]),
                uN = eN.slice(0);
              eN = "", isNaN(VN) && (VN = nN.indexParameters[tN[1]]);
              for (let NN = ON; NN < VN; NN++) nN.supportsUniformBuffers || (uN = uN.replace(RN, ((NN, nN) => nN + "{X}"))), eN += uN.replace(XN, NN.toString()) + "\n"
            } else nN.supportsUniformBuffers || (eN = eN.replace(RN, ((NN, nN) => nN + "{X}"))), eN = eN.replace(XN, NN)
          }
          const tN = [];
          for (const NN of ON) {
            const nN = NN.split(KN[0]);
            for (let NN = 0; NN < nN.length - 1; NN++) tN.push(nN[NN]), tN.push(eN);
            tN.push(nN[nN.length - 1])
          }
          ON = tN, VN = VN || eN.indexOf("#include<") >= 0 || eN.indexOf("#include <") >= 0
        }
      }
      YN.length = 0;
      const uN = ON.join("");
      VN ? yN(uN.toString(), nN, eN) : eN(uN)
    }
    const CN = {
      loadFile: (NN, nN, eN, tN, ON, VN) => {
        throw (0, dN.k)("FileTools")
      }
    }
  },
  44656: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      g: () => VN,
      k: () => KN,
      o: () => uN,
      p: () => HN
    });
    var tN = eN(44658);
    const ON = {};

    function VN(NN, nN) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (nN ? nN + "\n" : "") + NN
    }

    function uN(NN, nN, eN, VN, uN, KN, HN) {
      const FN = HN || ON.loadFile;
      if (!FN) throw (0, tN.k)("FileTools");
      return FN(NN, nN, eN, VN, uN, KN)
    }

    function KN(NN, nN, eN, tN) {
      if (NN) return nN ? NN.IS_NDC_HALF_ZRANGE = "" : delete NN.IS_NDC_HALF_ZRANGE, eN ? NN.USE_REVERSE_DEPTHBUFFER = "" : delete NN.USE_REVERSE_DEPTHBUFFER, void(tN ? NN.USE_EXACT_SRGB_CONVERSIONS = "" : delete NN.USE_EXACT_SRGB_CONVERSIONS);
      {
        let NN = "";
        return nN && (NN += "#define IS_NDC_HALF_ZRANGE"), eN && (NN && (NN += "\n"), NN += "#define USE_REVERSE_DEPTHBUFFER"), tN && (NN && (NN += "\n"), NN += "#define USE_EXACT_SRGB_CONVERSIONS"), NN
      }
    }

    function HN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tN = arguments.length > 3 ? arguments[3] : void 0;
      switch (NN) {
        case 3: {
          const NN = new Int8Array(nN);
          return tN && NN.set(new Int8Array(tN)), NN
        }
        case 0: {
          const NN = new Uint8Array(nN);
          return tN && NN.set(new Uint8Array(tN)), NN
        }
        case 4: {
          const NN = "number" !== typeof nN ? new Int16Array(nN) : new Int16Array(eN ? nN / 2 : nN);
          return tN && NN.set(new Int16Array(tN)), NN
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const NN = "number" !== typeof nN ? new Uint16Array(nN) : new Uint16Array(eN ? nN / 2 : nN);
          return tN && NN.set(new Uint16Array(tN)), NN
        }
        case 6: {
          const NN = "number" !== typeof nN ? new Int32Array(nN) : new Int32Array(eN ? nN / 4 : nN);
          return tN && NN.set(new Int32Array(tN)), NN
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const NN = "number" !== typeof nN ? new Uint32Array(nN) : new Uint32Array(eN ? nN / 4 : nN);
          return tN && NN.set(new Uint32Array(tN)), NN
        }
        case 1: {
          const NN = "number" !== typeof nN ? new Float32Array(nN) : new Float32Array(eN ? nN / 4 : nN);
          return tN && NN.set(new Float32Array(tN)), NN
        }
      }
      const ON = new Uint8Array(nN);
      return tN && ON.set(new Uint8Array(tN)), ON
    }
  },
  44658: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      g: () => fN,
      i: () => HN,
      k: () => ON
    });
    const tN = {};

    function ON(NN) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !tN[NN]) return tN[NN] = !0, `${NN} needs to be imported before as it contains a side-effect required by your code.`
    }
    const VN = {};
    let uN = !1,
      KN = 0;

    function HN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tN = function() {
        if ((eN || uN) && 0 === KN) {
          const eN = `${NN}.${nN}`;
          VN[eN] || (VN[eN] = !0, console.warn(`[Babylon.js] ${eN}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return tN.__isSideEffectStub = !0, tN
    }

    function FN(NN) {
      return !!NN && !NN.__isSideEffectStub
    }

    function fN(NN, nN) {
      return {
        get() {},
        set(NN) {
          Object.defineProperty(this, nN, {
            value: NN,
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
  44648: (NN, nN, eN) => {
    function tN() {
      return "undefined" !== typeof window
    }

    function ON() {
      return "undefined" !== typeof navigator
    }

    function VN() {
      return "undefined" !== typeof document
    }

    function uN(NN) {
      let nN = "",
        eN = NN.firstChild;
      for (; eN;) 3 === eN.nodeType && (nN += eN.textContent), eN = eN.nextSibling;
      return nN
    }
    eN.d(nN, {
      b: () => uN,
      d: () => VN,
      h: () => ON,
      i: () => tN
    })
  },
  44824: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      h: () => ON,
      j: () => VN
    });
    class tN extends Error {}
    tN._setPrototypeOf = Object.setPrototypeOf || ((NN, nN) => (NN.__proto__ = nN, NN));
    const ON = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class VN extends tN {
      constructor(NN, nN, eN) {
        super(NN), this.errorCode = nN, this.innerError = eN, this.name = "RuntimeError", tN._setPrototypeOf(this, VN.prototype)
      }
    }
  },
  44810: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => oN,
      e: () => XN,
      i: () => bN,
      m: () => sN,
      p: () => wN,
      t: () => JN,
      v: () => iN,
      w: () => pN,
      A: () => ZN,
      B: () => YN
    });
    var tN = eN(44816),
      ON = eN(44648),
      VN = eN(41280);
    class uN {}
    uN.FilesToLoad = {};
    var KN = eN(44824),
      HN = eN(44831),
      FN = eN(41274),
      fN = eN(44656),
      rN = eN(44661),
      dN = eN(42991),
      LN = eN(44668),
      BN = eN(44833);
    const jN = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class TN extends KN.j {
      constructor(NN, nN) {
        super(NN, KN.h.LoadFileError), this.name = "LoadFileError", KN.d._setPrototypeOf(this, TN.prototype), nN instanceof tN.b ? this.request = nN : this.file = nN
      }
    }
    class hN extends KN.j {
      constructor(NN, nN) {
        super(NN, KN.h.RequestFileError), this.request = nN, this.name = "RequestFileError", KN.d._setPrototypeOf(this, hN.prototype)
      }
    }
    class RN extends KN.j {
      constructor(NN, nN) {
        super(NN, KN.h.ReadFileError), this.file = nN, this.name = "ReadFileError", KN.d._setPrototypeOf(this, RN.prototype)
      }
    }
    const XN = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (eN, tN, ON) => 0 !== tN.status || ON >= NN || -1 !== eN.indexOf("file:") ? -1 : Math.pow(2, ON) * nN
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: NN => NN,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: NN => NN,
        CleanUrl: NN => NN = NN.replace(/#/gm, "%23")
      },
      YN = (NN, nN) => {
        if ((!NN || 0 !== NN.indexOf("data:")) && XN.CorsBehavior)
          if ("string" === typeof XN.CorsBehavior || XN.CorsBehavior instanceof String) nN.crossOrigin = XN.CorsBehavior;
          else {
            const eN = XN.CorsBehavior(NN);
            eN && (nN.crossOrigin = eN)
          }
      },
      gN = {
        getRequiredSize: null
      },
      JN = function(NN, nN, eN, ON) {
        let VN, KN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          fN = arguments.length > 5 ? arguments[5] : void 0,
          rN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FN.e.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !rN?._features.forceBitmapOverHTMLImageElement) return eN("LoadImage is only supported in web or BabylonNative environments."), null;
        if (rN?._features.forceBitmapOverHTMLImageElement && "string" !== typeof NN && "undefined" !== typeof Blob) {
          let tN;
          if (NN instanceof Blob) tN = NN;
          else {
            const nN = NN instanceof ArrayBuffer ? NN : (0, BN.n)(NN);
            tN = new Blob([nN], {
              type: KN
            })
          }
          return rN.createImageBitmap(tN, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...fN
          }).then(nN).catch((nN => {
            eN && eN("Error while trying to load image: " + NN, nN)
          })), null
        }
        let dN = !1;
        if (NN instanceof ArrayBuffer || ArrayBuffer.isView(NN))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let nN;
            nN = NN instanceof ArrayBuffer ? NN : (0, BN.n)(NN), VN = URL.createObjectURL(new Blob([nN], {
              type: KN
            })), dN = !0
          } else VN = `data:${KN};base64,` + (0, HN.f)(NN);
        else NN instanceof Blob ? (VN = URL.createObjectURL(NN), dN = !0) : (VN = XN.CleanUrl(NN), VN = XN.PreprocessUrl(VN));
        const LN = nN => {
          if (eN) {
            const tN = VN || NN.toString();
            eN(`Error while trying to load image: ${0===tN.indexOf("http")||tN.length<=128?tN:tN.slice(0,128)+"..."}`, nN)
          }
        };
        if (rN?._features.forceBitmapOverHTMLImageElement) return wN(VN, (tN => {
          rN.createImageBitmap(new Blob([tN], {
            type: KN
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...fN
          }).then((NN => {
            nN(NN), dN && URL.revokeObjectURL(VN)
          })).catch((nN => {
            eN && eN("Error while trying to load image: " + NN, nN)
          }))
        }), void 0, ON || void 0, !0, ((NN, nN) => {
          LN(nN)
        })), null;
        const jN = new Image;
        if (gN.getRequiredSize) {
          const nN = gN.getRequiredSize(NN);
          nN.width && (jN.width = nN.width), nN.height && (jN.height = nN.height)
        }
        YN(VN, jN);
        const TN = [],
          hN = () => {
            for (const NN of TN) NN.target.removeEventListener(NN.name, NN.handler);
            TN.length = 0
          };
        TN.push({
          target: jN,
          name: "load",
          handler: () => {
            hN(), nN(jN), dN && jN.src && URL.revokeObjectURL(jN.src)
          }
        }), TN.push({
          target: jN,
          name: "error",
          handler: NN => {
            hN(), LN(NN), dN && jN.src && URL.revokeObjectURL(jN.src)
          }
        }), TN.push({
          target: document,
          name: "securitypolicyviolation",
          handler: NN => {
            if (NN.blockedURI !== jN.src || "Yr" === NN.disposition) return;
            hN();
            const nN = new Error(`CSP violation of policy ${NN.effectiveDirective} ${NN.blockedURI}. Current policy is ${NN.originalPolicy}`);
            FN.e.UseFallbackTexture = !1, LN(nN), dN && jN.src && URL.revokeObjectURL(jN.src), jN.src = ""
          }
        }), (() => {
          for (const NN of TN) NN.target.addEventListener(NN.name, NN.handler)
        })();
        const RN = "blob:" === VN.substring(0, 5),
          JN = "data:" === VN.substring(0, 5),
          iN = () => {
            RN || JN || !tN.b.IsCustomRequestAvailable ? jN.src = VN : wN(VN, ((NN, nN, eN) => {
              const tN = new Blob([NN], {
                  type: !KN && eN ? eN : KN
                }),
                ON = URL.createObjectURL(tN);
              dN = !0, jN.src = ON
            }), void 0, ON || void 0, !0, ((NN, nN) => {
              LN(nN)
            }))
          },
          ZN = () => {
            ON && ON.loadImage(VN, jN)
          };
        if (!RN && !JN && ON && ON.enableTexturesOffline) ON.open(ZN, iN);
        else {
          if (-1 !== VN.indexOf("file:")) {
            const NN = decodeURIComponent(VN.substring(5).toLowerCase());
            if (uN.FilesToLoad[NN] && "undefined" !== typeof URL) {
              try {
                let nN;
                try {
                  nN = URL.createObjectURL(uN.FilesToLoad[NN])
                } catch (bN) {
                  nN = URL.createObjectURL(uN.FilesToLoad[NN])
                }
                jN.src = nN, dN = !0
              } catch (GN) {
                jN.src = ""
              }
              return jN
            }
          }
          iN()
        }
        return jN
      },
      iN = (NN, nN, eN, tN, ON) => {
        const uN = new FileReader,
          KN = {
            onCompleteObservable: new VN.c,
            abort: () => uN.abort()
          };
        return uN.onloadend = () => KN.onCompleteObservable.notifyObservers(KN), ON && (uN.onerror = () => {
          ON(new RN(`Unable to read ${NN.name}`, NN))
        }), uN.onload = NN => {
          nN(NN.target.result)
        }, eN && (uN.onprogress = eN), tN ? uN.readAsArrayBuffer(NN) : uN.readAsText(NN), KN
      },
      wN = (NN, nN, eN, tN, ON, HN, FN) => {
        if (NN.name) return iN(NN, nN, eN, ON, HN ? NN => {
          HN(void 0, NN)
        } : void 0);
        const fN = NN;
        if (-1 !== fN.indexOf("file:")) {
          let NN = decodeURIComponent(fN.substring(5).toLowerCase());
          0 === NN.indexOf("./") && (NN = NN.substring(2));
          const tN = uN.FilesToLoad[NN];
          if (tN) return iN(tN, nN, eN, ON, HN ? NN => HN(void 0, new TN(NN.message, NN.file)) : void 0)
        }
        const {
          match: rN,
          type: BN
        } = cN(fN);
        if (rN) {
          const NN = {
            onCompleteObservable: new VN.c,
            abort: () => () => {}
          };
          try {
            const NN = ON ? oN(fN) : yN(fN);
            nN(NN, void 0, BN)
          } catch (KN) {
            HN ? HN(void 0, KN) : dN.c.Error(KN.message || "Failed to parse the Data URL")
          }
          return LN.e.SetImmediate((() => {
            NN.onCompleteObservable.notifyObservers(NN)
          })), NN
        }
        return ZN(fN, ((NN, eN) => {
          nN(NN, eN?.responseURL, eN?.getResponseHeader("content-type"))
        }), eN, tN, ON, HN ? NN => {
          HN(NN.request, new TN(NN.message, NN.request))
        } : void 0, FN)
      },
      ZN = (NN, nN, eN, uN, KN, HN, fN) => {
        null !== uN && (uN ?? (uN = FN.e.LastCreatedScene?.offlineProvider)), NN = XN.CleanUrl(NN), NN = XN.PreprocessUrl(NN);
        const rN = XN.BaseUrl + NN;
        let LN = !1;
        const BN = {
            onCompleteObservable: new VN.c,
            abort: () => LN = !0
          },
          jN = () => {
            let NN, VN = new tN.b,
              uN = null;
            const FN = () => {
              VN && (eN && VN.removeEventListener("progress", eN), NN && VN.removeEventListener("readystatechange", NN), VN.removeEventListener("loadend", jN))
            };
            let jN = () => {
              FN(), BN.onCompleteObservable.notifyObservers(BN), BN.onCompleteObservable.clear(), eN = void 0, NN = null, jN = null, HN = void 0, fN = void 0, nN = void 0
            };
            BN.abort = () => {
              LN = !0, jN && jN(), VN && VN.readyState !== (XMLHttpRequest.DONE || 4) && VN.abort(), null !== uN && (clearTimeout(uN), uN = null), VN = null
            };
            const TN = NN => {
                const nN = NN.message || "Unknown error";
                HN && VN ? HN(new hN(nN, VN)) : dN.c.Error(nN)
              },
              RN = dN => {
                if (VN) {
                  if (VN.open("GET", rN), fN) try {
                    fN(VN)
                  } catch (BN) {
                    return void TN(BN)
                  }
                  KN && (VN.responseType = "arraybuffer"), eN && VN.addEventListener("progress", eN), jN && VN.addEventListener("loadend", jN), NN = () => {
                    if (!LN && VN && VN.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (NN && VN.removeEventListener("readystatechange", NN), VN.status >= 200 && VN.status < 300 || 0 === VN.status && (!(0, ON.i)() || GN())) {
                        const NN = KN ? VN.response : VN.responseText;
                        if (null !== NN) {
                          try {
                            nN && nN(NN, VN)
                          } catch (BN) {
                            TN(BN)
                          }
                          return
                        }
                      }
                      const eN = XN.DefaultRetryStrategy;
                      if (eN) {
                        const NN = eN(rN, VN, dN);
                        if (-1 !== NN) return FN(), VN = new tN.b, void(uN = setTimeout((() => RN(dN + 1)), NN))
                      }
                      const fN = new hN("Error status: " + VN.status + " " + VN.statusText + " - Unable to load " + rN, VN);
                      HN && HN(fN)
                    }
                  }, VN.addEventListener("readystatechange", NN), VN.send()
                }
              };
            RN(0)
          };
        if (uN && uN.enableSceneOffline && !NN.startsWith("blob:")) {
          const tN = NN => {
              NN && NN.status > 400 ? HN && HN(NN) : jN()
            },
            ON = () => {
              uN && uN.loadFile(XN.BaseUrl + NN, (NN => {
                !LN && nN && nN(NN), BN.onCompleteObservable.notifyObservers(BN)
              }), eN ? NN => {
                !LN && eN && eN(NN)
              } : void 0, tN, KN)
            };
          uN.open(ON, tN)
        } else jN();
        return BN
      },
      bN = NN => {
        const {
          match: nN,
          type: eN
        } = cN(NN);
        if (nN) return eN || void 0;
        const tN = NN.lastIndexOf(".");
        switch (NN.substring(tN + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "yE":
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
      GN = () => "undefined" !== typeof location && "file:" === location.protocol,
      sN = NN => jN.test(NN),
      cN = NN => {
        const nN = jN.exec(NN);
        if (null === nN || 0 === nN.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: nN[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function oN(NN) {
      return (0, HN.b)(NN.split(",")[1])
    }
    const yN = NN => (0, HN.c)(NN.split(",")[1]);
    let CN;
    const MN = (NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) => {
      CN = {
        DecodeBase64UrlToBinary: NN,
        DecodeBase64UrlToString: nN,
        DefaultRetryStrategy: eN.DefaultRetryStrategy,
        BaseUrl: eN.BaseUrl,
        CorsBehavior: eN.CorsBehavior,
        PreprocessUrl: eN.PreprocessUrl,
        IsBase64DataUrl: tN,
        IsFileURL: ON,
        LoadFile: VN,
        LoadImage: uN,
        ReadFile: KN,
        RequestFile: HN,
        SetCorsBehavior: FN
      }, Object.defineProperty(CN, "DefaultRetryStrategy", {
        get: function() {
          return eN.DefaultRetryStrategy
        },
        set: function(NN) {
          eN.DefaultRetryStrategy = NN
        }
      }), Object.defineProperty(CN, "BaseUrl", {
        get: function() {
          return eN.BaseUrl
        },
        set: function(NN) {
          eN.BaseUrl = NN
        }
      }), Object.defineProperty(CN, "PreprocessUrl", {
        get: function() {
          return eN.PreprocessUrl
        },
        set: function(NN) {
          eN.PreprocessUrl = NN
        }
      }), Object.defineProperty(CN, "CorsBehavior", {
        get: function() {
          return eN.CorsBehavior
        },
        set: function(NN) {
          eN.CorsBehavior = NN
        }
      })
    };
    let DN = !1;

    function pN() {
      DN || (DN = !0, MN(oN, yN, XN, sN, GN, wN, JN, iN, ZN, YN), fN.c.loadFile = wN, fN.c.loadImage = JN, rN.l.loadFile = wN)
    }
  },
  44839: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      f: () => VN,
      g: () => uN
    });
    let tN = null;

    function ON() {
      if (tN) return tN;
      const NN = new ArrayBuffer(4),
        nN = new Float32Array(NN),
        eN = new Uint32Array(NN),
        ON = new Uint32Array(512),
        VN = new Uint32Array(512);
      for (let tN = 0; tN < 256; ++tN) {
        const NN = tN - 127;
        NN < -24 ? (ON[tN] = 0, ON[256 | tN] = 32768, VN[tN] = 24, VN[256 | tN] = 24) : NN < -14 ? (ON[tN] = 1024 >> -NN - 14, ON[256 | tN] = 1024 >> -NN - 14 | 32768, VN[tN] = -NN - 1, VN[256 | tN] = -NN - 1) : NN <= 15 ? (ON[tN] = NN + 15 << 10, ON[256 | tN] = NN + 15 << 10 | 32768, VN[tN] = 13, VN[256 | tN] = 13) : NN < 128 ? (ON[tN] = 31744, ON[256 | tN] = 64512, VN[tN] = 24, VN[256 | tN] = 24) : (ON[tN] = 31744, ON[256 | tN] = 64512, VN[tN] = 13, VN[256 | tN] = 13)
      }
      const uN = new Uint32Array(2048),
        KN = new Uint32Array(64),
        HN = new Uint32Array(64);
      for (let tN = 1; tN < 1024; ++tN) {
        let NN = tN << 13,
          nN = 0;
        for (; 0 === (8388608 & NN);) NN <<= 1, nN -= 8388608;
        NN &= -8388609, nN += 947912704, uN[tN] = NN | nN
      }
      for (let tN = 1024; tN < 2048; ++tN) uN[tN] = 939524096 + (tN - 1024 << 13);
      for (let tN = 1; tN < 31; ++tN) KN[tN] = tN << 23;
      KN[31] = 1199570944, KN[32] = 2147483648;
      for (let tN = 33; tN < 63; ++tN) KN[tN] = 2147483648 + (tN - 32 << 23);
      KN[63] = 3347054592;
      for (let tN = 1; tN < 64; ++tN) 32 !== tN && (HN[tN] = 1024);
      return tN = {
        floatView: nN,
        uint32View: eN,
        baseTable: ON,
        shiftTable: VN,
        mantissaTable: uN,
        exponentTable: KN,
        offsetTable: HN
      }, tN
    }
    const VN = 65504;

    function uN(NN) {
      const nN = ON();
      nN.floatView[0] = NN;
      const eN = nN.uint32View[0],
        tN = eN >> 23 & 511;
      return nN.baseTable[tN] + ((8388607 & eN) >> nN.shiftTable[tN])
    }

    function KN(NN) {
      const nN = ON();
      return nN.uint32View[0] = nN.mantissaTable[nN.offsetTable[NN >> 10] + (1023 & NN)] + nN.exponentTable[NN >> 10], nN.floatView[0]
    }
  },
  44831: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      c: () => ON,
      f: () => tN
    });
    const tN = NN => {
        const nN = ArrayBuffer.isView(NN) ? new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength) : new Uint8Array(NN);
        return "function" === typeof nN.toBase64 ? nN.toBase64() : function(NN) {
          const nN = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let eN, tN, ON, VN, uN, KN, HN, FN = "",
            fN = 0;
          for (; fN < NN.length;) eN = NN[fN++], tN = fN < NN.length ? NN[fN++] : Number.NaN, ON = fN < NN.length ? NN[fN++] : Number.NaN, VN = eN >> 2, uN = (3 & eN) << 4 | tN >> 4, KN = (15 & tN) << 2 | ON >> 6, HN = 63 & ON, isNaN(tN) ? KN = HN = 64 : isNaN(ON) && (HN = 64), FN += nN.charAt(VN) + nN.charAt(uN) + nN.charAt(KN) + nN.charAt(HN);
          return FN
        }(nN)
      },
      ON = NN => atob(NN),
      VN = NN => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(NN).buffer : function(NN) {
        const nN = ON(NN),
          eN = nN.length,
          tN = new Uint8Array(new ArrayBuffer(eN));
        for (let ON = 0; ON < eN; ON++) tN[ON] = nN.charCodeAt(ON);
        return tN.buffer
      }(NN)
  },
  44668: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      f: () => uN
    });
    let tN = [];
    class ON {
      static SetImmediate(NN) {
        0 === tN.length && setTimeout((() => {
          const NN = tN;
          tN = [];
          for (const nN of NN) nN()
        }), 1), tN.push(NN)
      }
    }

    function VN(NN, nN, eN) {
      try {
        if (NN()) return nN(), !0
      } catch (tN) {
        return eN?.(tN), !0
      }
      return !1
    }
    const uN = function(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        uN = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && VN(NN, nN, eN)) return null;
      const KN = setInterval((() => {
        VN(NN, nN, eN) ? clearInterval(KN) : (ON -= tN, ON < 0 && (clearInterval(KN), eN?.(new Error("Operation timed out after maximum retries. " + (uN || "")), !0)))
      }), tN);
      return () => clearInterval(KN)
    }
  },
  44816: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(tN.CustomRequestHeaders).length > 0 || tN.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(NN) {
        return NN = (NN = NN.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(NN) {
        return tN.SkipRequestModificationForBabylonCDN && (NN.includes("preview.babylonjs.com") || NN.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(NN) {
        const nN = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (tN._ShouldSkipRequestModifications(NN)) return {
          url: NN,
          headers: nN
        };
        for (const ON in tN.CustomRequestHeaders) {
          const NN = tN.CustomRequestHeaders[ON];
          NN && (nN[ON] = NN)
        }
        const eN = {
          setRequestHeader: (NN, eN) => {
            nN[NN] = eN
          }
        };
        for (const ON of tN.CustomRequestModifiers) {
          if (tN._ShouldSkipRequestModifications(NN)) break;
          const nN = ON(eN, NN);
          "string" === typeof nN && (NN = nN)
        }
        return {
          url: NN,
          headers: nN
        }
      }
      static async FetchAsync(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eN = nN.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: ON,
            headers: VN
          } = tN._CollectCustomizations(tN._CleanUrl(NN), nN.headers ?? {});
          return await fetch(ON, {
            method: eN,
            headers: VN,
            body: nN.body ?? void 0
          })
        }
        return await new Promise(((ON, VN) => {
          const uN = new tN;
          uN.responseType = "arraybuffer", uN.addEventListener("readystatechange", (() => {
            if (4 === uN.readyState)
              if (uN.status >= 200 && uN.status < 300) {
                const NN = "undefined" !== typeof Headers ? new Headers : void 0,
                  nN = uN.getResponseHeader("Content-Type");
                nN && NN && NN.set("Content-Type", nN), "undefined" !== typeof Response ? ON(new Response(uN.response, {
                  status: uN.status,
                  statusText: uN.statusText,
                  headers: NN
                })) : ON({
                  ok: !0,
                  status: uN.status,
                  statusText: uN.statusText,
                  headers: {
                    get: NN => uN.getResponseHeader(NN)
                  },
                  arrayBuffer: async () => await Promise.resolve(uN.response)
                })
              } else VN(new Error(`HTTP ${uN.status} loading '${uN.requestURL}': ${uN.statusText}`))
          })), uN.open(eN, NN, nN.headers), uN.send(nN.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(NN) {
        this._xhr.onprogress = NN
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
      set responseType(NN) {
        this._xhr.responseType = NN
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(NN) {
        this._xhr.timeout = NN
      }
      addEventListener(NN, nN, eN) {
        this._xhr.addEventListener(NN, nN, eN)
      }
      removeEventListener(NN, nN, eN) {
        this._xhr.removeEventListener(NN, nN, eN)
      }
      abort() {
        this._xhr.abort()
      }
      send(NN) {
        this._xhr.send(NN)
      }
      open(NN, nN, eN) {
        const {
          url: ON,
          headers: VN
        } = tN._CollectCustomizations(nN, eN);
        this._requestURL = tN._CleanUrl(ON), this._xhr.open(NN, this._requestURL, !0);
        for (const tN in VN) this._xhr.setRequestHeader(tN, VN[tN])
      }
      setRequestHeader(NN, nN) {
        this._xhr.setRequestHeader(NN, nN)
      }
      getResponseHeader(NN) {
        return this._xhr.getResponseHeader(NN)
      }
    }
    tN.CustomRequestHeaders = {}, tN.CustomRequestModifiers = new Array, tN.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);