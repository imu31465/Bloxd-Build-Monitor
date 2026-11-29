export const id = 290;
export const ids = [290];
export const modules = {
  42042: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX,
      e: () => dX,
      h: () => iX,
      l: () => PX,
      m: () => LX,
      q: () => oX,
      s: () => cX
    });
    var fX = CX(40278),
      aX = CX(42047);

    function nX(XX, RX, CX, fX) {
      switch (RX) {
        case 5120: {
          let RX = XX.getInt8(CX);
          return fX && (RX = Math.max(RX / 127, -1)), RX
        }
        case 5121: {
          let RX = XX.getUint8(CX);
          return fX && (RX /= 255), RX
        }
        case 5122: {
          let RX = XX.getInt16(CX, !0);
          return fX && (RX = Math.max(RX / 32767, -1)), RX
        }
        case 5123: {
          let RX = XX.getUint16(CX, !0);
          return fX && (RX /= 65535), RX
        }
        case 5131:
          return (0, aX.c)(XX.getUint16(CX, !0));
        case 5124:
          return XX.getInt32(CX, !0);
        case 5125:
          return XX.getUint32(CX, !0);
        case 5126:
          return XX.getFloat32(CX, !0);
        default:
          throw new Error(`Invalid component type ${RX}`)
      }
    }

    function AX(XX, RX, CX, fX, nX) {
      switch (RX) {
        case 5120:
          fX && (nX = Math.round(127 * nX)), XX.setInt8(CX, nX);
          break;
        case 5121:
          fX && (nX = Math.round(255 * nX)), XX.setUint8(CX, nX);
          break;
        case 5122:
          fX && (nX = Math.round(32767 * nX)), XX.setInt16(CX, nX, !0);
          break;
        case 5123:
          fX && (nX = Math.round(65535 * nX)), XX.setUint16(CX, nX, !0);
          break;
        case 5131:
          XX.setUint16(CX, (0, aX.h)(nX), !0);
          break;
        case 5124:
          XX.setInt32(CX, nX, !0);
          break;
        case 5125:
          XX.setUint32(CX, nX, !0);
          break;
        case 5126:
          XX.setFloat32(CX, nX, !0);
          break;
        default:
          throw new Error(`Invalid component type ${RX}`)
      }
    }

    function oX(XX) {
      switch (XX) {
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
          throw new Error(`Invalid type '${XX}'`)
      }
    }

    function iX(XX, RX, CX, fX, aX, iX, LX, cX) {
      const dX = new Array(fX),
        hX = new Array(fX);
      if (XX instanceof Array) {
        let aX = RX / 4;
        const nX = CX / 4;
        for (let RX = 0; RX < iX; RX += fX) {
          for (let RX = 0; RX < fX; RX++) dX[RX] = hX[RX] = XX[aX + RX];
          cX(hX, RX);
          for (let RX = 0; RX < fX; RX++) dX[RX] !== hX[RX] && (XX[aX + RX] = hX[RX]);
          aX += nX
        }
      } else {
        const PX = ArrayBuffer.isView(XX) ? new DataView(XX.buffer, XX.byteOffset, XX.byteLength) : new DataView(XX),
          GX = oX(aX);
        for (let XX = 0; XX < iX; XX += fX) {
          for (let XX = 0, CX = RX; XX < fX; XX++, CX += GX) dX[XX] = hX[XX] = nX(PX, aX, CX, LX);
          cX(hX, XX);
          for (let XX = 0, CX = RX; XX < fX; XX++, CX += GX) dX[XX] !== hX[XX] && AX(PX, aX, CX, LX, hX[XX]);
          RX += CX
        }
      }
    }

    function LX(XX, RX, CX, aX, nX, AX, LX, cX) {
      const dX = RX * oX(CX),
        hX = LX * RX;
      if (5126 !== CX || nX !== dX) {
        const fX = new Float32Array(hX);
        return iX(XX, aX, nX, RX, CX, hX, AX, ((XX, CX) => {
          for (let aX = 0; aX < RX; aX++) fX[CX + aX] = XX[aX]
        })), fX
      }
      if (!(XX instanceof Array || XX instanceof Float32Array) || 0 !== aX || XX.length !== hX) {
        if (XX instanceof Array) {
          const RX = aX / 4;
          return XX.slice(RX, RX + hX)
        }
        if (ArrayBuffer.isView(XX)) {
          const RX = XX.byteOffset + aX;
          return 0 !== (3 & RX) && (fX.e.Warn("Float array must be aligned to 4-bytes border"), cX = !0), cX ? new Float32Array(XX.buffer.slice(RX, RX + hX * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(XX.buffer, RX, hX)
        }
        return new Float32Array(XX, aX, hX)
      }
      return cX ? XX.slice() : XX
    }

    function cX(XX, RX, CX, aX, nX, AX, LX) {
      const cX = oX(CX),
        dX = function(XX) {
          switch (XX) {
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
              throw new Error(`Invalid component type '${XX}'`)
          }
        }(CX),
        hX = AX * RX;
      if (Array.isArray(XX)) {
        if (0 !== (3 & aX) || 0 !== (3 & nX)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const fX = aX / 4,
          oX = nX / 4;
        if (fX + (AX - 1) * oX + RX > XX.length) throw new Error("Last accessed index is out of bounds.");
        if (oX < RX) throw new Error("Data stride cannot be smaller than the component size.");
        if (oX !== RX) {
          const fX = new dX(hX);
          return iX(XX, aX, nX, RX, CX, hX, !1, ((XX, CX) => {
            for (let aX = 0; aX < RX; aX++) fX[CX + aX] = XX[aX]
          })), fX
        }
        return new dX(XX.slice(fX, fX + hX))
      }
      let PX, GX = aX;
      ArrayBuffer.isView(XX) ? (PX = XX.buffer, GX += XX.byteOffset) : PX = XX;
      if (GX + (AX - 1) * nX + RX * cX > PX.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const NX = RX * cX;
      if (nX < NX) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (nX !== NX) {
        const XX = new dX(hX),
          CX = new Uint8Array(PX, GX),
          fX = new Uint8Array(XX.buffer),
          aX = RX * cX;
        for (let RX = 0, oX = 0, iX = 0; RX < AX; RX++, oX += nX, iX += aX) fX.set(CX.subarray(oX, oX + aX), iX);
        return XX
      }
      return 1 !== cX && 0 !== (GX & cX - 1) && (fX.e.Warn("Array must be aligned to border of element size. Data will be copied."), LX = !0), LX ? new dX(PX.slice(GX, GX + hX * cX)) : new dX(PX, GX, hX)
    }

    function dX(XX, RX, CX, aX, nX, AX, LX, cX) {
      const dX = RX * oX(CX),
        hX = LX * RX;
      if (cX.length !== hX) throw new Error("Output length is not valid");
      if (5126 === CX && nX === dX)
        if (XX instanceof Array) {
          const RX = aX / 4;
          cX.set(XX, RX)
        } else if (ArrayBuffer.isView(XX)) {
        const RX = XX.byteOffset + aX;
        if (0 !== (3 & RX)) return fX.e.Warn("Float array must be aligned to 4-bytes border"), void cX.set(new Float32Array(XX.buffer.slice(RX, RX + hX * Float32Array.BYTES_PER_ELEMENT)));
        const CX = new Float32Array(XX.buffer, RX, hX);
        cX.set(CX)
      } else {
        const RX = new Float32Array(XX, aX, hX);
        cX.set(RX)
      } else iX(XX, aX, nX, RX, CX, hX, AX, ((XX, CX) => {
        for (let fX = 0; fX < RX; fX++) cX[CX + fX] = XX[fX]
      }))
    }

    function hX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(XX)) {
        for (let aX = 0; aX < RX; aX++)
          if (XX[CX + aX] - fX > 65535) return !0;
        return !1
      }
      return 4 === XX.BYTES_PER_ELEMENT
    }

    function PX(XX) {
      const RX = XX.buffer;
      if (RX instanceof ArrayBuffer) return XX;
      const CX = new ArrayBuffer(XX.byteLength);
      return new Uint8Array(CX).set(new Uint8Array(RX, XX.byteOffset, XX.byteLength)), CX
    }
  },
  41868: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => WX,
      f: () => SX,
      k: () => zX,
      h: () => UX,
      n: () => FX
    });
    class fX {
      constructor() {
        this.children = []
      }
      isValid(XX) {
        return !0
      }
      process(XX, RX, CX) {
        let fX = "";
        if (this.line) {
          let CX = this.line;
          const aX = RX.processor;
          if (aX) {
            aX.lineProcessor && (CX = aX.lineProcessor(CX, RX.isFragment, RX.processingContext));
            const fX = RX.processor?.attributeKeywordName ?? "attribute",
              nX = RX.isFragment && RX.processor?.varyingFragmentKeywordName ? RX.processor?.varyingFragmentKeywordName : !RX.isFragment && RX.processor?.varyingVertexKeywordName ? RX.processor?.varyingVertexKeywordName : "varying";
            if (!RX.isFragment && aX.attributeProcessor && this.line.startsWith(fX)) CX = aX.attributeProcessor(this.line, XX, RX.processingContext);
            else if (aX.varyingProcessor && (aX.varyingCheck?.(this.line, RX.isFragment) || !aX.varyingCheck && this.line.startsWith(nX))) CX = aX.varyingProcessor(this.line, RX.isFragment, XX, RX.processingContext);
            else if (aX.uniformProcessor && aX.uniformRegexp && aX.uniformRegexp.test(this.line)) RX.lookForClosingBracketForUniformBuffer || (CX = aX.uniformProcessor(this.line, RX.isFragment, XX, RX.processingContext));
            else if (aX.uniformBufferProcessor && aX.uniformBufferRegexp && aX.uniformBufferRegexp.test(this.line)) RX.lookForClosingBracketForUniformBuffer || (CX = aX.uniformBufferProcessor(this.line, RX.isFragment, RX.processingContext), RX.lookForClosingBracketForUniformBuffer = !0);
            else if (aX.textureProcessor && aX.textureRegexp && aX.textureRegexp.test(this.line)) CX = aX.textureProcessor(this.line, RX.isFragment, XX, RX.processingContext);
            else if ((aX.uniformProcessor || aX.uniformBufferProcessor) && this.line.startsWith("uniform") && !RX.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? aX.uniformProcessor && (CX = aX.uniformProcessor(this.line, RX.isFragment, XX, RX.processingContext)) : aX.uniformBufferProcessor && (CX = aX.uniformBufferProcessor(this.line, RX.isFragment, RX.processingContext), RX.lookForClosingBracketForUniformBuffer = !0)
            }
            RX.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (RX.lookForClosingBracketForUniformBuffer = !1, aX.endOfUniformBufferProcessor && (CX = aX.endOfUniformBufferProcessor(this.line, RX.isFragment, RX.processingContext)))
          }
          fX += CX + "\n"
        }
        for (const aX of this.children) fX += aX.process(XX, RX, CX);
        return this.additionalDefineKey && (XX[this.additionalDefineKey] = this.additionalDefineValue || "true", CX[this.additionalDefineKey] = XX[this.additionalDefineKey]), fX
      }
    }
    class aX {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(XX) {
        this._lines.length = 0;
        for (const RX of XX) {
          if (!RX || "\r" === RX) continue;
          if ("#" === RX[0]) {
            this._lines.push(RX);
            continue
          }
          const XX = RX.trim();
          if (!XX) continue;
          if (XX.startsWith("//")) {
            this._lines.push(RX);
            continue
          }
          const CX = XX.indexOf(";");
          if (-1 === CX) this._lines.push(XX);
          else if (CX === XX.length - 1) XX.length > 1 && this._lines.push(XX);
          else {
            const XX = RX.split(";");
            for (let RX = 0; RX < XX.length; RX++) {
              let CX = XX[RX];
              CX && (CX = CX.trim(), CX && this._lines.push(CX + (RX !== XX.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class nX extends fX {
      process(XX, RX, CX) {
        for (let fX = 0; fX < this.children.length; fX++) {
          const aX = this.children[fX];
          if (aX.isValid(XX)) return aX.process(XX, RX, CX)
        }
        return ""
      }
    }
    class AX extends fX {
      isValid(XX) {
        return this.testExpression.isTrue(XX)
      }
    }
    class oX {
      isTrue(XX) {
        return !0
      }
      static postfixToInfix(XX) {
        const RX = [];
        for (const CX of XX)
          if (void 0 === oX._OperatorPriority[CX]) RX.push(CX);
          else {
            const XX = RX[RX.length - 1],
              fX = RX[RX.length - 2];
            RX.length -= 2, RX.push(`(${fX}${CX}${XX})`)
          } return RX[RX.length - 1]
      }
      static infixToPostfix(XX) {
        const RX = oX._InfixToPostfixCache.get(XX);
        if (RX) return RX.accessTime = Date.now(), RX.result;
        if (!XX.includes("&&") && !XX.includes("||") && !XX.includes(")") && !XX.includes("(")) return [XX];
        const CX = [];
        let fX = -1;
        const aX = () => {
            cX = cX.trim(), "" !== cX && (CX.push(cX), cX = "")
          },
          nX = XX => {
            fX < oX._Stack.length - 1 && (oX._Stack[++fX] = XX)
          },
          AX = () => oX._Stack[fX],
          iX = () => -1 === fX ? "!!INVALID EXPRESSION!!" : oX._Stack[fX--];
        let LX = 0,
          cX = "";
        for (; LX < XX.length;) {
          const RX = XX.charAt(LX),
            dX = LX < XX.length - 1 ? XX.substring(LX, 2 + LX) : "";
          if ("(" === RX) cX = "", nX(RX);
          else if (")" === RX) {
            for (aX(); - 1 !== fX && "(" !== AX();) CX.push(iX());
            iX()
          } else if (oX._OperatorPriority[dX] > 1) {
            for (aX(); - 1 !== fX && oX._OperatorPriority[AX()] >= oX._OperatorPriority[dX];) CX.push(iX());
            nX(dX), LX++
          } else cX += RX;
          LX++
        }
        for (aX(); - 1 !== fX;) "(" === AX() ? iX() : CX.push(iX());
        return oX._InfixToPostfixCache.size >= oX.InfixToPostfixCacheLimitSize && oX.ClearCache(), oX._InfixToPostfixCache.set(XX, {
          result: CX,
          accessTime: Date.now()
        }), CX
      }
      static ClearCache() {
        const XX = Array.from(oX._InfixToPostfixCache.entries()).sort(((XX, RX) => XX[1].accessTime - RX[1].accessTime));
        for (let RX = 0; RX < oX.InfixToPostfixCacheCleanupSize; RX++) oX._InfixToPostfixCache.delete(XX[RX][0])
      }
    }
    oX.InfixToPostfixCacheLimitSize = 5e4, oX.InfixToPostfixCacheCleanupSize = 25e3, oX._InfixToPostfixCache = new Map, oX._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, oX._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class iX extends oX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = XX, this.not = RX
      }
      isTrue(XX) {
        let RX = void 0 !== XX[this.define];
        return this.not && (RX = !RX), RX
      }
    }
    class LX extends oX {
      isTrue(XX) {
        return this.leftOperand.isTrue(XX) || this.rightOperand.isTrue(XX)
      }
    }
    class cX extends oX {
      isTrue(XX) {
        return this.leftOperand.isTrue(XX) && this.rightOperand.isTrue(XX)
      }
    }
    class dX extends oX {
      constructor(XX, RX, CX) {
        super(), this.define = XX, this.operand = RX, this.testValue = CX
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(XX) {
        let RX = !1;
        const CX = parseInt(void 0 != XX[this.define] ? XX[this.define] : this.define),
          fX = parseInt(void 0 != XX[this.testValue] ? XX[this.testValue] : this.testValue);
        if (isNaN(CX) || isNaN(fX)) return !1;
        switch (this.operand) {
          case ">":
            RX = CX > fX;
            break;
          case "<":
            RX = CX < fX;
            break;
          case "<=":
            RX = CX <= fX;
            break;
          case ">=":
            RX = CX >= fX;
            break;
          case "==":
            RX = CX === fX;
            break;
          case "!=":
            RX = CX !== fX
        }
        return RX
      }
    }
    var hX = CX(41861),
      PX = CX(41854);
    const GX = /defined\s*?\((.+?)\)/g,
      NX = /defined\s*?\[(.+?)\]/g,
      eX = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      bX = /__decl__/,
      QX = /light\{X\}.(\w*)/g,
      TX = /\{X\}/g,
      uX = [],
      jX = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function SX(XX) {
      XX.processor && XX.processor.initializeShaders && XX.processor.initializeShaders(XX.processingContext)
    }

    function zX(XX, RX, CX, fX) {
      RX.processor?.preProcessShaderCode && (XX = RX.processor.preProcessShaderCode(XX, RX.isFragment)), UX(XX, RX, (XX => {
        RX.processCodeAfterIncludes && (XX = RX.processCodeAfterIncludes(RX.isFragment ? "fragment" : "vertex", XX, RX.defines));
        const aX = function(XX, RX, CX) {
          let fX = function(XX, RX) {
            if (RX.processor?.noPrecision) return XX;
            const CX = RX.shouldUseHighPrecisionShader; - 1 === XX.indexOf("precision highp float") ? XX = CX ? "precision highp float;\n" + XX : "precision mediump float;\n" + XX : CX || (XX = XX.replace("precision highp float", "precision mediump float"));
            return XX
          }(XX, RX);
          if (!RX.processor) return fX;
          if (0 === RX.processor.shaderLanguage && -1 !== fX.indexOf("#version 3") && (fX = fX.replace("#version 300 es", ""), !RX.processor.parseGLES3)) return fX;
          const aX = RX.defines,
            nX = MX(RX, CX);
          RX.processor.preProcessor && (fX = RX.processor.preProcessor(fX, aX, nX, RX.isFragment, RX.processingContext));
          const AX = {};
          fX = VX(fX, nX, RX, AX), RX.processor.postProcessor && (fX = RX.processor.postProcessor(fX, aX, RX.isFragment, RX.processingContext, CX ? {
            drawBuffersExtensionDisabled: !CX.getCaps().drawBuffersExtension
          } : {}, nX, AX));
          CX?._features.needShaderCodeInlining && (fX = CX.inlineShaderCode(fX));
          return fX
        }(XX, RX, fX);
        CX(aX, XX)
      }))
    }

    function WX(XX, RX, CX) {
      return CX.processor && CX.processor.finalizeShaders ? CX.processor.finalizeShaders(XX, RX, CX.processingContext) : {
        vertexCode: XX,
        fragmentCode: RX
      }
    }

    function ZX(XX) {
      const RX = /defined\((.+)\)/.exec(XX);
      if (RX && RX.length) return new iX(RX[1].trim(), "!" === XX[0]);
      const CX = ["==", "!=", ">=", "<=", "<", ">"];
      let fX = "",
        aX = 0;
      for (fX of CX)
        if (aX = XX.indexOf(fX), aX > -1) break;
      if (-1 === aX) return new iX(XX);
      const nX = XX.substring(0, aX).trim(),
        AX = XX.substring(aX + fX.length).trim();
      return new dX(nX, fX, AX)
    }

    function JX(XX, RX) {
      const CX = new AX,
        fX = XX.substring(0, RX);
      let aX = XX.substring(RX);
      return aX = aX.substring(0, (aX.indexOf("//") + 1 || aX.length + 1) - 1).trim(), CX.testExpression = "#ifdef" === fX ? new iX(aX) : "#ifndef" === fX ? new iX(aX, !0) : function(XX) {
        XX = XX.replace(GX, "defined[$1]");
        const RX = oX.infixToPostfix(XX),
          CX = [];
        for (const aX of RX)
          if ("||" !== aX && "&&" !== aX) CX.push(aX);
          else if (CX.length >= 2) {
          let XX = CX[CX.length - 1],
            RX = CX[CX.length - 2];
          CX.length -= 2;
          const fX = "&&" == aX ? new cX : new LX;
          "string" === typeof XX && (XX = XX.replace(NX, "defined($1)")), "string" === typeof RX && (RX = RX.replace(NX, "defined($1)")), fX.leftOperand = "string" === typeof RX ? ZX(RX) : RX, fX.rightOperand = "string" === typeof XX ? ZX(XX) : XX, CX.push(fX)
        }
        let fX = CX[CX.length - 1];
        return "string" === typeof fX && (fX = fX.replace(NX, "defined($1)")), "string" === typeof fX ? ZX(fX) : fX
      }(aX), CX
    }

    function pX(XX, RX, CX, aX) {
      let nX;
      for (; BX(XX, CX, aX);) {
        nX = XX.currentLine;
        const AX = nX.substring(0, 5).toLowerCase();
        if ("#else" === AX) {
          const CX = new fX;
          return RX.children.push(CX), void BX(XX, CX, aX)
        }
        if ("#elif" === AX) {
          const XX = JX(nX, 5);
          RX.children.push(XX), CX = XX
        }
      }
    }

    function BX(XX, RX, CX) {
      for (; XX.canRead;) {
        XX.lineIndex++;
        const aX = XX.currentLine;
        if (aX.indexOf("#") >= 0) {
          const fX = jX.exec(aX);
          if (fX && fX.length) {
            switch (fX[0]) {
              case "#ifdef": {
                const fX = new nX;
                RX.children.push(fX);
                const AX = JX(aX, 6);
                fX.children.push(AX), pX(XX, fX, AX, CX);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const fX = new nX;
                RX.children.push(fX);
                const AX = JX(aX, 7);
                fX.children.push(AX), pX(XX, fX, AX, CX);
                break
              }
              case "#if": {
                const fX = new nX,
                  AX = JX(aX, 3);
                RX.children.push(fX), fX.children.push(AX), pX(XX, fX, AX, CX);
                break
              }
            }
            continue
          }
        }
        const AX = new fX;
        if (AX.line = aX, RX.children.push(AX), "#" === aX[0] && "d" === aX[1]) {
          const XX = aX.replace(";", "").split(" ");
          AX.additionalDefineKey = XX[1], 3 === XX.length && (AX.additionalDefineValue = XX[2])
        }
      }
      return !1
    }

    function VX(XX, RX, CX, nX) {
      const AX = new fX,
        oX = new aX;
      return oX.lineIndex = -1, oX.lines = XX.split("\n"), BX(oX, AX, nX), AX.process(RX, CX, nX)
    }

    function MX(XX, RX) {
      const CX = XX.defines,
        fX = {};
      for (const aX of CX) {
        const XX = aX.replace("#define", "").replace(";", "").trim().split(" ");
        fX[XX[0]] = XX.length > 1 ? XX[1] : ""
      }
      return 0 === XX.processor?.shaderLanguage && (fX.GL_ES = "true"), fX.__VERSION__ = XX.version, fX[XX.platformName] = "true", (0, PX.f)(fX, RX?.isNDCHalfZRange, RX?.bfX, RX?.useExactSrgbConversions), fX
    }

    function UX(XX, RX, CX) {
      let fX;
      for (uX.length = 0; null !== (fX = eX.exec(XX));) uX.push(fX);
      let aX = [XX],
        nX = !1;
      for (const oX of uX) {
        let XX = oX[1];
        if (-1 !== XX.indexOf("__decl__") && (XX = XX.replace(bX, ""), RX.supportsUniformBuffers && (XX = XX.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), XX += "Declaration"), !RX.includesShadersStore[XX]) {
          const fX = RX.shadersRepository + "ShadersInclude/" + XX + ".fx";
          return void FX.loadFile(fX, (fX => {
            RX.includesShadersStore[XX] = fX, UX(aX.join(""), RX, CX)
          }))
        } {
          let CX = RX.includesShadersStore[XX];
          if (oX[2]) {
            const XX = oX[3].split(",");
            for (let RX = 0; RX < XX.length; RX += 2) {
              const fX = new RegExp(XX[RX], "g"),
                aX = XX[RX + 1];
              CX = CX.replace(fX, aX)
            }
          }
          if (oX[4]) {
            const XX = oX[5];
            if (-1 !== XX.indexOf("..")) {
              const fX = XX.split(".."),
                aX = parseInt(fX[0]);
              let nX = parseInt(fX[1]),
                AX = CX.slice(0);
              CX = "", isNaN(nX) && (nX = RX.indexParameters[fX[1]]);
              for (let XX = aX; XX < nX; XX++) RX.supportsUniformBuffers || (AX = AX.replace(QX, ((XX, RX) => RX + "{X}"))), CX += AX.replace(TX, XX.toString()) + "\n"
            } else RX.supportsUniformBuffers || (CX = CX.replace(QX, ((XX, RX) => RX + "{X}"))), CX = CX.replace(TX, XX)
          }
          const fX = [];
          for (const XX of aX) {
            const RX = XX.split(oX[0]);
            for (let XX = 0; XX < RX.length - 1; XX++) fX.push(RX[XX]), fX.push(CX);
            fX.push(RX[RX.length - 1])
          }
          aX = fX, nX = nX || CX.indexOf("#include<") >= 0 || CX.indexOf("#include <") >= 0
        }
      }
      uX.length = 0;
      const AX = aX.join("");
      nX ? UX(AX.toString(), RX, CX) : CX(AX)
    }
    const FX = {
      loadFile: (XX, RX, CX, fX, aX, nX) => {
        throw (0, hX.j)("FileTools")
      }
    }
  },
  41854: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      d: () => nX,
      f: () => oX,
      g: () => AX,
      i: () => iX
    });
    var fX = CX(41861);
    const aX = {};

    function nX(XX, RX) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (RX ? RX + "\n" : "") + XX
    }

    function AX(XX, RX, CX, nX, AX, oX, iX) {
      const LX = iX || aX.loadFile;
      if (!LX) throw (0, fX.j)("FileTools");
      return LX(XX, RX, CX, nX, AX, oX)
    }

    function oX(XX, RX, CX, fX) {
      if (XX) return RX ? XX.IS_NDC_HALF_ZRANGE = "" : delete XX.IS_NDC_HALF_ZRANGE, CX ? XX.USE_REVERSE_DEPTHBUFFER = "" : delete XX.USE_REVERSE_DEPTHBUFFER, void(fX ? XX.USE_EXACT_SRGB_CONVERSIONS = "" : delete XX.USE_EXACT_SRGB_CONVERSIONS);
      {
        let XX = "";
        return RX && (XX += "#define IS_NDC_HALF_ZRANGE"), CX && (XX && (XX += "\n"), XX += "#define USE_REVERSE_DEPTHBUFFER"), fX && (XX && (XX += "\n"), XX += "#define USE_EXACT_SRGB_CONVERSIONS"), XX
      }
    }

    function iX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fX = arguments.length > 3 ? arguments[3] : void 0;
      switch (XX) {
        case 3: {
          const XX = new Int8Array(RX);
          return fX && XX.set(new Int8Array(fX)), XX
        }
        case 0: {
          const XX = new Uint8Array(RX);
          return fX && XX.set(new Uint8Array(fX)), XX
        }
        case 4: {
          const XX = "number" !== typeof RX ? new Int16Array(RX) : new Int16Array(CX ? RX / 2 : RX);
          return fX && XX.set(new Int16Array(fX)), XX
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const XX = "number" !== typeof RX ? new Uint16Array(RX) : new Uint16Array(CX ? RX / 2 : RX);
          return fX && XX.set(new Uint16Array(fX)), XX
        }
        case 6: {
          const XX = "number" !== typeof RX ? new Int32Array(RX) : new Int32Array(CX ? RX / 4 : RX);
          return fX && XX.set(new Int32Array(fX)), XX
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const XX = "number" !== typeof RX ? new Uint32Array(RX) : new Uint32Array(CX ? RX / 4 : RX);
          return fX && XX.set(new Uint32Array(fX)), XX
        }
        case 1: {
          const XX = "number" !== typeof RX ? new Float32Array(RX) : new Float32Array(CX ? RX / 4 : RX);
          return fX && XX.set(new Float32Array(fX)), XX
        }
      }
      const aX = new Uint8Array(RX);
      return fX && aX.set(new Uint8Array(fX)), aX
    }
  },
  41861: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      d: () => cX,
      g: () => iX,
      j: () => aX
    });
    const fX = {};

    function aX(XX) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !fX[XX]) return fX[XX] = !0, `${XX} needs to be imported before as it contains a side-effect required by your code.`
    }
    const nX = {};
    let AX = !1,
      oX = 0;

    function iX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fX = function() {
        if ((CX || AX) && 0 === oX) {
          const CX = `${XX}.${RX}`;
          nX[CX] || (nX[CX] = !0, console.warn(`[Babylon.js] ${CX}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return fX.__isSideEffectStub = !0, fX
    }

    function LX(XX) {
      return !!XX && !XX.__isSideEffectStub
    }

    function cX(XX, RX) {
      return {
        get() {},
        set(XX) {
          Object.defineProperty(this, RX, {
            value: XX,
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
  41840: (XX, RX, CX) => {
    function fX() {
      return "undefined" !== typeof window
    }

    function aX() {
      return "undefined" !== typeof navigator
    }

    function nX() {
      return "undefined" !== typeof document
    }

    function AX(XX) {
      let RX = "",
        CX = XX.firstChild;
      for (; CX;) 3 === CX.nodeType && (RX += CX.textContent), CX = CX.nextSibling;
      return RX
    }
    CX.d(RX, {
      d: () => AX,
      g: () => nX,
      h: () => aX,
      j: () => fX
    })
  },
  42031: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      h: () => aX,
      l: () => nX
    });
    class fX extends Error {}
    fX._setPrototypeOf = Object.setPrototypeOf || ((XX, RX) => (XX.__proto__ = RX, XX));
    const aX = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class nX extends fX {
      constructor(XX, RX, CX) {
        super(XX), this.errorCode = RX, this.innerError = CX, this.name = "RuntimeError", fX._setPrototypeOf(this, nX.prototype)
      }
    }
  },
  42016: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => MX,
      g: () => TX,
      j: () => JX,
      n: () => BX,
      o: () => WX,
      r: () => SX,
      s: () => zX,
      u: () => kX,
      v: () => ZX,
      z: () => uX
    });
    var fX = CX(42025),
      aX = CX(41840),
      nX = CX(38580);
    class AX {}
    AX.FilesToLoad = {};
    var oX = CX(42031),
      iX = CX(42040),
      LX = CX(38574),
      cX = CX(41854),
      dX = CX(41868),
      hX = CX(40278),
      PX = CX(41873),
      GX = CX(42042);
    const NX = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class eX extends oX.l {
      constructor(XX, RX) {
        super(XX, oX.h.LoadFileError), this.name = "LoadFileError", oX.d._setPrototypeOf(this, eX.prototype), RX instanceof fX.c ? this.request = RX : this.file = RX
      }
    }
    class bX extends oX.l {
      constructor(XX, RX) {
        super(XX, oX.h.RequestFileError), this.request = RX, this.name = "RequestFileError", oX.d._setPrototypeOf(this, bX.prototype)
      }
    }
    class QX extends oX.l {
      constructor(XX, RX) {
        super(XX, oX.h.ReadFileError), this.file = RX, this.name = "ReadFileError", oX.d._setPrototypeOf(this, QX.prototype)
      }
    }
    const TX = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (CX, fX, aX) => 0 !== fX.status || aX >= XX || -1 !== CX.indexOf("file:") ? -1 : Math.pow(2, aX) * RX
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: XX => XX,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: XX => XX,
        CleanUrl: XX => XX = XX.replace(/#/gm, "%23")
      },
      uX = (XX, RX) => {
        if ((!XX || 0 !== XX.indexOf("data:")) && TX.CorsBehavior)
          if ("string" === typeof TX.CorsBehavior || TX.CorsBehavior instanceof String) RX.crossOrigin = TX.CorsBehavior;
          else {
            const CX = TX.CorsBehavior(XX);
            CX && (RX.crossOrigin = CX)
          }
      },
      jX = {
        getRequiredSize: null
      },
      SX = function(XX, RX, CX, aX) {
        let nX, oX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          cX = arguments.length > 5 ? arguments[5] : void 0,
          dX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : LX.b.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !dX?._features.forceBitmapOverHTMLImageElement) return CX("LoadImage is only supported in web or BabylonNative environments."), null;
        if (dX?._features.forceBitmapOverHTMLImageElement && "string" !== typeof XX && "undefined" !== typeof Blob) {
          let fX;
          if (XX instanceof Blob) fX = XX;
          else {
            const RX = XX instanceof ArrayBuffer ? XX : (0, GX.l)(XX);
            fX = new Blob([RX], {
              type: oX
            })
          }
          return dX.createImageBitmap(fX, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...cX
          }).then(RX).catch((RX => {
            CX && CX("Error while trying to load image: " + XX, RX)
          })), null
        }
        let hX = !1;
        if (XX instanceof ArrayBuffer || ArrayBuffer.isView(XX))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let RX;
            RX = XX instanceof ArrayBuffer ? XX : (0, GX.l)(XX), nX = URL.createObjectURL(new Blob([RX], {
              type: oX
            })), hX = !0
          } else nX = `data:${oX};base64,` + (0, iX.l)(XX);
        else XX instanceof Blob ? (nX = URL.createObjectURL(XX), hX = !0) : (nX = TX.CleanUrl(XX), nX = TX.PreprocessUrl(nX));
        const PX = RX => {
          if (CX) {
            const fX = nX || XX.toString();
            CX(`Error while trying to load image: ${0===fX.indexOf("http")||fX.length<=128?fX:fX.slice(0,128)+"..."}`, RX)
          }
        };
        if (dX?._features.forceBitmapOverHTMLImageElement) return WX(nX, (fX => {
          dX.createImageBitmap(new Blob([fX], {
            type: oX
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...cX
          }).then((XX => {
            RX(XX), hX && URL.revokeObjectURL(nX)
          })).catch((RX => {
            CX && CX("Error while trying to load image: " + XX, RX)
          }))
        }), void 0, aX || void 0, !0, ((XX, RX) => {
          PX(RX)
        })), null;
        const NX = new Image;
        if (jX.getRequiredSize) {
          const RX = jX.getRequiredSize(XX);
          RX.width && (NX.width = RX.width), RX.height && (NX.height = RX.height)
        }
        uX(nX, NX);
        const eX = [],
          bX = () => {
            for (const XX of eX) XX.target.removeEventListener(XX.name, XX.handler);
            eX.length = 0
          };
        eX.push({
          target: NX,
          name: "load",
          handler: () => {
            bX(), RX(NX), hX && NX.src && URL.revokeObjectURL(NX.src)
          }
        }), eX.push({
          target: NX,
          name: "error",
          handler: XX => {
            bX(), PX(XX), hX && NX.src && URL.revokeObjectURL(NX.src)
          }
        }), eX.push({
          target: document,
          name: "securitypolicyviolation",
          handler: XX => {
            if (XX.blockedURI !== NX.src || "Wd" === XX.disposition) return;
            bX();
            const RX = new Error(`CSP violation of policy ${XX.effectiveDirective} ${XX.blockedURI}. Current policy is ${XX.originalPolicy}`);
            LX.b.UseFallbackTexture = !1, PX(RX), hX && NX.src && URL.revokeObjectURL(NX.src), NX.src = ""
          }
        }), (() => {
          for (const XX of eX) XX.target.addEventListener(XX.name, XX.handler)
        })();
        const QX = "blob:" === nX.substring(0, 5),
          SX = "data:" === nX.substring(0, 5),
          zX = () => {
            QX || SX || !fX.c.IsCustomRequestAvailable ? NX.src = nX : WX(nX, ((XX, RX, CX) => {
              const fX = new Blob([XX], {
                  type: !oX && CX ? CX : oX
                }),
                aX = URL.createObjectURL(fX);
              hX = !0, NX.src = aX
            }), void 0, aX || void 0, !0, ((XX, RX) => {
              PX(RX)
            }))
          },
          ZX = () => {
            aX && aX.loadImage(nX, NX)
          };
        if (!QX && !SX && aX && aX.enableTexturesOffline) aX.open(ZX, zX);
        else {
          if (-1 !== nX.indexOf("file:")) {
            const XX = decodeURIComponent(nX.substring(5).toLowerCase());
            if (AX.FilesToLoad[XX] && "undefined" !== typeof URL) {
              try {
                let RX;
                try {
                  RX = URL.createObjectURL(AX.FilesToLoad[XX])
                } catch (JX) {
                  RX = URL.createObjectURL(AX.FilesToLoad[XX])
                }
                NX.src = RX, hX = !0
              } catch (pX) {
                NX.src = ""
              }
              return NX
            }
          }
          zX()
        }
        return NX
      },
      zX = (XX, RX, CX, fX, aX) => {
        const AX = new FileReader,
          oX = {
            onCompleteObservable: new nX.d,
            abort: () => AX.abort()
          };
        return AX.onloadend = () => oX.onCompleteObservable.notifyObservers(oX), aX && (AX.onerror = () => {
          aX(new QX(`Unable to read ${XX.name}`, XX))
        }), AX.onload = XX => {
          RX(XX.target.result)
        }, CX && (AX.onprogress = CX), fX ? AX.readAsArrayBuffer(XX) : AX.readAsText(XX), oX
      },
      WX = (XX, RX, CX, fX, aX, iX, LX) => {
        if (XX.name) return zX(XX, RX, CX, aX, iX ? XX => {
          iX(void 0, XX)
        } : void 0);
        const cX = XX;
        if (-1 !== cX.indexOf("file:")) {
          let XX = decodeURIComponent(cX.substring(5).toLowerCase());
          0 === XX.indexOf("./") && (XX = XX.substring(2));
          const fX = AX.FilesToLoad[XX];
          if (fX) return zX(fX, RX, CX, aX, iX ? XX => iX(void 0, new eX(XX.message, XX.file)) : void 0)
        }
        const {
          match: dX,
          type: GX
        } = VX(cX);
        if (dX) {
          const XX = {
            onCompleteObservable: new nX.d,
            abort: () => () => {}
          };
          try {
            const XX = aX ? MX(cX) : UX(cX);
            RX(XX, void 0, GX)
          } catch (oX) {
            iX ? iX(void 0, oX) : hX.e.Error(oX.message || "Failed to parse the Data URL")
          }
          return PX.c.SetImmediate((() => {
            XX.onCompleteObservable.notifyObservers(XX)
          })), XX
        }
        return ZX(cX, ((XX, CX) => {
          RX(XX, CX?.responseURL, CX?.getResponseHeader("content-type"))
        }), CX, fX, aX, iX ? XX => {
          iX(XX.request, new eX(XX.message, XX.request))
        } : void 0, LX)
      },
      ZX = (XX, RX, CX, AX, oX, iX, cX) => {
        null !== AX && (AX ?? (AX = LX.b.LastCreatedScene?.offlineProvider)), XX = TX.CleanUrl(XX), XX = TX.PreprocessUrl(XX);
        const dX = TX.BaseUrl + XX;
        let PX = !1;
        const GX = {
            onCompleteObservable: new nX.d,
            abort: () => PX = !0
          },
          NX = () => {
            let XX, nX = new fX.c,
              AX = null;
            const LX = () => {
              nX && (CX && nX.removeEventListener("progress", CX), XX && nX.removeEventListener("readystatechange", XX), nX.removeEventListener("loadend", NX))
            };
            let NX = () => {
              LX(), GX.onCompleteObservable.notifyObservers(GX), GX.onCompleteObservable.clear(), CX = void 0, XX = null, NX = null, iX = void 0, cX = void 0, RX = void 0
            };
            GX.abort = () => {
              PX = !0, NX && NX(), nX && nX.readyState !== (XMLHttpRequest.DONE || 4) && nX.abort(), null !== AX && (clearTimeout(AX), AX = null), nX = null
            };
            const eX = XX => {
                const RX = XX.message || "Unknown error";
                iX && nX ? iX(new bX(RX, nX)) : hX.e.Error(RX)
              },
              QX = hX => {
                if (nX) {
                  if (nX.open("GET", dX), cX) try {
                    cX(nX)
                  } catch (GX) {
                    return void eX(GX)
                  }
                  oX && (nX.responseType = "arraybuffer"), CX && nX.addEventListener("progress", CX), NX && nX.addEventListener("loadend", NX), XX = () => {
                    if (!PX && nX && nX.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (XX && nX.removeEventListener("readystatechange", XX), nX.status >= 200 && nX.status < 300 || 0 === nX.status && (!(0, aX.j)() || pX())) {
                        const XX = oX ? nX.response : nX.responseText;
                        if (null !== XX) {
                          try {
                            RX && RX(XX, nX)
                          } catch (GX) {
                            eX(GX)
                          }
                          return
                        }
                      }
                      const CX = TX.DefaultRetryStrategy;
                      if (CX) {
                        const XX = CX(dX, nX, hX);
                        if (-1 !== XX) return LX(), nX = new fX.c, void(AX = setTimeout((() => QX(hX + 1)), XX))
                      }
                      const cX = new bX("Error status: " + nX.status + " " + nX.statusText + " - Unable to load " + dX, nX);
                      iX && iX(cX)
                    }
                  }, nX.addEventListener("readystatechange", XX), nX.send()
                }
              };
            QX(0)
          };
        if (AX && AX.enableSceneOffline && !XX.startsWith("blob:")) {
          const fX = XX => {
              XX && XX.status > 400 ? iX && iX(XX) : NX()
            },
            aX = () => {
              AX && AX.loadFile(TX.BaseUrl + XX, (XX => {
                !PX && RX && RX(XX), GX.onCompleteObservable.notifyObservers(GX)
              }), CX ? XX => {
                !PX && CX && CX(XX)
              } : void 0, fX, oX)
            };
          AX.open(aX, fX)
        } else NX();
        return GX
      },
      JX = XX => {
        const {
          match: RX,
          type: CX
        } = VX(XX);
        if (RX) return CX || void 0;
        const fX = XX.lastIndexOf(".");
        switch (XX.substring(fX + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "rU":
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
      pX = () => "undefined" !== typeof location && "file:" === location.protocol,
      BX = XX => NX.test(XX),
      VX = XX => {
        const RX = NX.exec(XX);
        if (null === RX || 0 === RX.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: RX[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function MX(XX) {
      return (0, iX.e)(XX.split(",")[1])
    }
    const UX = XX => (0, iX.h)(XX.split(",")[1]);
    let FX;
    const xX = (XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) => {
      FX = {
        DecodeBase64UrlToBinary: XX,
        DecodeBase64UrlToString: RX,
        DefaultRetryStrategy: CX.DefaultRetryStrategy,
        BaseUrl: CX.BaseUrl,
        CorsBehavior: CX.CorsBehavior,
        PreprocessUrl: CX.PreprocessUrl,
        IsBase64DataUrl: fX,
        IsFileURL: aX,
        LoadFile: nX,
        LoadImage: AX,
        ReadFile: oX,
        RequestFile: iX,
        SetCorsBehavior: LX
      }, Object.defineProperty(FX, "DefaultRetryStrategy", {
        get: function() {
          return CX.DefaultRetryStrategy
        },
        set: function(XX) {
          CX.DefaultRetryStrategy = XX
        }
      }), Object.defineProperty(FX, "BaseUrl", {
        get: function() {
          return CX.BaseUrl
        },
        set: function(XX) {
          CX.BaseUrl = XX
        }
      }), Object.defineProperty(FX, "PreprocessUrl", {
        get: function() {
          return CX.PreprocessUrl
        },
        set: function(XX) {
          CX.PreprocessUrl = XX
        }
      }), Object.defineProperty(FX, "CorsBehavior", {
        get: function() {
          return CX.CorsBehavior
        },
        set: function(XX) {
          CX.CorsBehavior = XX
        }
      })
    };
    let yX = !1;

    function kX() {
      yX || (yX = !0, xX(MX, UX, TX, BX, pX, WX, SX, zX, ZX, uX), cX.c.loadFile = WX, cX.c.loadImage = SX, dX.n.loadFile = WX)
    }
  },
  42047: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      e: () => nX,
      h: () => AX
    });
    let fX = null;

    function aX() {
      if (fX) return fX;
      const XX = new ArrayBuffer(4),
        RX = new Float32Array(XX),
        CX = new Uint32Array(XX),
        aX = new Uint32Array(512),
        nX = new Uint32Array(512);
      for (let fX = 0; fX < 256; ++fX) {
        const XX = fX - 127;
        XX < -24 ? (aX[fX] = 0, aX[256 | fX] = 32768, nX[fX] = 24, nX[256 | fX] = 24) : XX < -14 ? (aX[fX] = 1024 >> -XX - 14, aX[256 | fX] = 1024 >> -XX - 14 | 32768, nX[fX] = -XX - 1, nX[256 | fX] = -XX - 1) : XX <= 15 ? (aX[fX] = XX + 15 << 10, aX[256 | fX] = XX + 15 << 10 | 32768, nX[fX] = 13, nX[256 | fX] = 13) : XX < 128 ? (aX[fX] = 31744, aX[256 | fX] = 64512, nX[fX] = 24, nX[256 | fX] = 24) : (aX[fX] = 31744, aX[256 | fX] = 64512, nX[fX] = 13, nX[256 | fX] = 13)
      }
      const AX = new Uint32Array(2048),
        oX = new Uint32Array(64),
        iX = new Uint32Array(64);
      for (let fX = 1; fX < 1024; ++fX) {
        let XX = fX << 13,
          RX = 0;
        for (; 0 === (8388608 & XX);) XX <<= 1, RX -= 8388608;
        XX &= -8388609, RX += 947912704, AX[fX] = XX | RX
      }
      for (let fX = 1024; fX < 2048; ++fX) AX[fX] = 939524096 + (fX - 1024 << 13);
      for (let fX = 1; fX < 31; ++fX) oX[fX] = fX << 23;
      oX[31] = 1199570944, oX[32] = 2147483648;
      for (let fX = 33; fX < 63; ++fX) oX[fX] = 2147483648 + (fX - 32 << 23);
      oX[63] = 3347054592;
      for (let fX = 1; fX < 64; ++fX) 32 !== fX && (iX[fX] = 1024);
      return fX = {
        floatView: RX,
        uint32View: CX,
        baseTable: aX,
        shiftTable: nX,
        mantissaTable: AX,
        exponentTable: oX,
        offsetTable: iX
      }, fX
    }
    const nX = 65504;

    function AX(XX) {
      const RX = aX();
      RX.floatView[0] = XX;
      const CX = RX.uint32View[0],
        fX = CX >> 23 & 511;
      return RX.baseTable[fX] + ((8388607 & CX) >> RX.shiftTable[fX])
    }

    function oX(XX) {
      const RX = aX();
      return RX.uint32View[0] = RX.mantissaTable[RX.offsetTable[XX >> 10] + (1023 & XX)] + RX.exponentTable[XX >> 10], RX.floatView[0]
    }
  },
  42040: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      h: () => aX,
      l: () => fX
    });
    const fX = XX => {
        const RX = ArrayBuffer.isView(XX) ? new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength) : new Uint8Array(XX);
        return "function" === typeof RX.toBase64 ? RX.toBase64() : function(XX) {
          const RX = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let CX, fX, aX, nX, AX, oX, iX, LX = "",
            cX = 0;
          for (; cX < XX.length;) CX = XX[cX++], fX = cX < XX.length ? XX[cX++] : Number.NaN, aX = cX < XX.length ? XX[cX++] : Number.NaN, nX = CX >> 2, AX = (3 & CX) << 4 | fX >> 4, oX = (15 & fX) << 2 | aX >> 6, iX = 63 & aX, isNaN(fX) ? oX = iX = 64 : isNaN(aX) && (iX = 64), LX += RX.charAt(nX) + RX.charAt(AX) + RX.charAt(oX) + RX.charAt(iX);
          return LX
        }(RX)
      },
      aX = XX => atob(XX),
      nX = XX => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(XX).buffer : function(XX) {
        const RX = aX(XX),
          CX = RX.length,
          fX = new Uint8Array(new ArrayBuffer(CX));
        for (let aX = 0; aX < CX; aX++) fX[aX] = RX.charCodeAt(aX);
        return fX.buffer
      }(XX)
  },
  41873: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      f: () => AX
    });
    let fX = [];
    class aX {
      static SetImmediate(XX) {
        0 === fX.length && setTimeout((() => {
          const XX = fX;
          fX = [];
          for (const RX of XX) RX()
        }), 1), fX.push(XX)
      }
    }

    function nX(XX, RX, CX) {
      try {
        if (XX()) return RX(), !0
      } catch (fX) {
        return CX?.(fX), !0
      }
      return !1
    }
    const AX = function(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        AX = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && nX(XX, RX, CX)) return null;
      const oX = setInterval((() => {
        nX(XX, RX, CX) ? clearInterval(oX) : (aX -= fX, aX < 0 && (clearInterval(oX), CX?.(new Error("Operation timed out after maximum retries. " + (AX || "")), !0)))
      }), fX);
      return () => clearInterval(oX)
    }
  },
  42025: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(fX.CustomRequestHeaders).length > 0 || fX.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(XX) {
        return XX = (XX = XX.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(XX) {
        return fX.SkipRequestModificationForBabylonCDN && (XX.includes("preview.babylonjs.com") || XX.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(XX) {
        const RX = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (fX._ShouldSkipRequestModifications(XX)) return {
          url: XX,
          headers: RX
        };
        for (const aX in fX.CustomRequestHeaders) {
          const XX = fX.CustomRequestHeaders[aX];
          XX && (RX[aX] = XX)
        }
        const CX = {
          setRequestHeader: (XX, CX) => {
            RX[XX] = CX
          }
        };
        for (const aX of fX.CustomRequestModifiers) {
          if (fX._ShouldSkipRequestModifications(XX)) break;
          const RX = aX(CX, XX);
          "string" === typeof RX && (XX = RX)
        }
        return {
          url: XX,
          headers: RX
        }
      }
      static async FetchAsync(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const CX = RX.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: aX,
            headers: nX
          } = fX._CollectCustomizations(fX._CleanUrl(XX), RX.headers ?? {});
          return await fetch(aX, {
            method: CX,
            headers: nX,
            body: RX.body ?? void 0
          })
        }
        return await new Promise(((aX, nX) => {
          const AX = new fX;
          AX.responseType = "arraybuffer", AX.addEventListener("readystatechange", (() => {
            if (4 === AX.readyState)
              if (AX.status >= 200 && AX.status < 300) {
                const XX = "undefined" !== typeof Headers ? new Headers : void 0,
                  RX = AX.getResponseHeader("Content-Type");
                RX && XX && XX.set("Content-Type", RX), "undefined" !== typeof Response ? aX(new Response(AX.response, {
                  status: AX.status,
                  statusText: AX.statusText,
                  headers: XX
                })) : aX({
                  ok: !0,
                  status: AX.status,
                  statusText: AX.statusText,
                  headers: {
                    get: XX => AX.getResponseHeader(XX)
                  },
                  arrayBuffer: async () => await Promise.resolve(AX.response)
                })
              } else nX(new Error(`HTTP ${AX.status} loading '${AX.requestURL}': ${AX.statusText}`))
          })), AX.open(CX, XX, RX.headers), AX.send(RX.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(XX) {
        this._xhr.onprogress = XX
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
      set responseType(XX) {
        this._xhr.responseType = XX
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(XX) {
        this._xhr.timeout = XX
      }
      addEventListener(XX, RX, CX) {
        this._xhr.addEventListener(XX, RX, CX)
      }
      removeEventListener(XX, RX, CX) {
        this._xhr.removeEventListener(XX, RX, CX)
      }
      abort() {
        this._xhr.abort()
      }
      send(XX) {
        this._xhr.send(XX)
      }
      open(XX, RX, CX) {
        const {
          url: aX,
          headers: nX
        } = fX._CollectCustomizations(RX, CX);
        this._requestURL = fX._CleanUrl(aX), this._xhr.open(XX, this._requestURL, !0);
        for (const fX in nX) this._xhr.setRequestHeader(fX, nX[fX])
      }
      setRequestHeader(XX, RX) {
        this._xhr.setRequestHeader(XX, RX)
      }
      getResponseHeader(XX) {
        return this._xhr.getResponseHeader(XX)
      }
    }
    fX.CustomRequestHeaders = {}, fX.CustomRequestModifiers = new Array, fX.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);