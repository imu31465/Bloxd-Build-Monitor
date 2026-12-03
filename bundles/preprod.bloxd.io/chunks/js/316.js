export const id = 316;
export const ids = [316];
export const modules = {
  43690: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      d: () => AI,
      g: () => MI,
      j: () => zI,
      k: () => OI,
      m: () => gI,
      p: () => lI
    });
    var WI = sI(41907),
      QI = sI(43694);

    function TI(II, RI, sI, WI) {
      switch (RI) {
        case 5120: {
          let RI = II.getInt8(sI);
          return WI && (RI = Math.max(RI / 127, -1)), RI
        }
        case 5121: {
          let RI = II.getUint8(sI);
          return WI && (RI /= 255), RI
        }
        case 5122: {
          let RI = II.getInt16(sI, !0);
          return WI && (RI = Math.max(RI / 32767, -1)), RI
        }
        case 5123: {
          let RI = II.getUint16(sI, !0);
          return WI && (RI /= 65535), RI
        }
        case 5131:
          return (0, QI.d)(II.getUint16(sI, !0));
        case 5124:
          return II.getInt32(sI, !0);
        case 5125:
          return II.getUint32(sI, !0);
        case 5126:
          return II.getFloat32(sI, !0);
        default:
          throw new Error(`Invalid component type ${RI}`)
      }
    }

    function eI(II, RI, sI, WI, TI) {
      switch (RI) {
        case 5120:
          WI && (TI = Math.round(127 * TI)), II.setInt8(sI, TI);
          break;
        case 5121:
          WI && (TI = Math.round(255 * TI)), II.setUint8(sI, TI);
          break;
        case 5122:
          WI && (TI = Math.round(32767 * TI)), II.setInt16(sI, TI, !0);
          break;
        case 5123:
          WI && (TI = Math.round(65535 * TI)), II.setUint16(sI, TI, !0);
          break;
        case 5131:
          II.setUint16(sI, (0, QI.l)(TI), !0);
          break;
        case 5124:
          II.setInt32(sI, TI, !0);
          break;
        case 5125:
          II.setUint32(sI, TI, !0);
          break;
        case 5126:
          II.setFloat32(sI, TI, !0);
          break;
        default:
          throw new Error(`Invalid component type ${RI}`)
      }
    }

    function gI(II) {
      switch (II) {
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
          throw new Error(`Invalid type '${II}'`)
      }
    }

    function MI(II, RI, sI, WI, QI, MI, OI, lI) {
      const AI = new Array(WI),
        cI = new Array(WI);
      if (II instanceof Array) {
        let QI = RI / 4;
        const TI = sI / 4;
        for (let RI = 0; RI < MI; RI += WI) {
          for (let RI = 0; RI < WI; RI++) AI[RI] = cI[RI] = II[QI + RI];
          lI(cI, RI);
          for (let RI = 0; RI < WI; RI++) AI[RI] !== cI[RI] && (II[QI + RI] = cI[RI]);
          QI += TI
        }
      } else {
        const zI = ArrayBuffer.isView(II) ? new DataView(II.buffer, II.byteOffset, II.byteLength) : new DataView(II),
          JI = gI(QI);
        for (let II = 0; II < MI; II += WI) {
          for (let II = 0, sI = RI; II < WI; II++, sI += JI) AI[II] = cI[II] = TI(zI, QI, sI, OI);
          lI(cI, II);
          for (let II = 0, sI = RI; II < WI; II++, sI += JI) AI[II] !== cI[II] && eI(zI, QI, sI, OI, cI[II]);
          RI += sI
        }
      }
    }

    function OI(II, RI, sI, QI, TI, eI, OI, lI) {
      const AI = RI * gI(sI),
        cI = OI * RI;
      if (5126 !== sI || TI !== AI) {
        const WI = new Float32Array(cI);
        return MI(II, QI, TI, RI, sI, cI, eI, ((II, sI) => {
          for (let QI = 0; QI < RI; QI++) WI[sI + QI] = II[QI]
        })), WI
      }
      if (!(II instanceof Array || II instanceof Float32Array) || 0 !== QI || II.length !== cI) {
        if (II instanceof Array) {
          const RI = QI / 4;
          return II.slice(RI, RI + cI)
        }
        if (ArrayBuffer.isView(II)) {
          const RI = II.byteOffset + QI;
          return 0 !== (3 & RI) && (WI.c.Warn("Float array must be aligned to 4-bytes border"), lI = !0), lI ? new Float32Array(II.buffer.slice(RI, RI + cI * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(II.buffer, RI, cI)
        }
        return new Float32Array(II, QI, cI)
      }
      return lI ? II.slice() : II
    }

    function lI(II, RI, sI, QI, TI, eI, OI) {
      const lI = gI(sI),
        AI = function(II) {
          switch (II) {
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
              throw new Error(`Invalid component type '${II}'`)
          }
        }(sI),
        cI = eI * RI;
      if (Array.isArray(II)) {
        if (0 !== (3 & QI) || 0 !== (3 & TI)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const WI = QI / 4,
          gI = TI / 4;
        if (WI + (eI - 1) * gI + RI > II.length) throw new Error("Last accessed index is out of bounds.");
        if (gI < RI) throw new Error("Data stride cannot be smaller than the component size.");
        if (gI !== RI) {
          const WI = new AI(cI);
          return MI(II, QI, TI, RI, sI, cI, !1, ((II, sI) => {
            for (let QI = 0; QI < RI; QI++) WI[sI + QI] = II[QI]
          })), WI
        }
        return new AI(II.slice(WI, WI + cI))
      }
      let zI, JI = QI;
      ArrayBuffer.isView(II) ? (zI = II.buffer, JI += II.byteOffset) : zI = II;
      if (JI + (eI - 1) * TI + RI * lI > zI.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const qI = RI * lI;
      if (TI < qI) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (TI !== qI) {
        const II = new AI(cI),
          sI = new Uint8Array(zI, JI),
          WI = new Uint8Array(II.buffer),
          QI = RI * lI;
        for (let RI = 0, gI = 0, MI = 0; RI < eI; RI++, gI += TI, MI += QI) WI.set(sI.subarray(gI, gI + QI), MI);
        return II
      }
      return 1 !== lI && 0 !== (JI & lI - 1) && (WI.c.Warn("Array must be aligned to border of element size. Data will be copied."), OI = !0), OI ? new AI(zI.slice(JI, JI + cI * lI)) : new AI(zI, JI, cI)
    }

    function AI(II, RI, sI, QI, TI, eI, OI, lI) {
      const AI = RI * gI(sI),
        cI = OI * RI;
      if (lI.length !== cI) throw new Error("Output length is not valid");
      if (5126 === sI && TI === AI)
        if (II instanceof Array) {
          const RI = QI / 4;
          lI.set(II, RI)
        } else if (ArrayBuffer.isView(II)) {
        const RI = II.byteOffset + QI;
        if (0 !== (3 & RI)) return WI.c.Warn("Float array must be aligned to 4-bytes border"), void lI.set(new Float32Array(II.buffer.slice(RI, RI + cI * Float32Array.BYTES_PER_ELEMENT)));
        const sI = new Float32Array(II.buffer, RI, cI);
        lI.set(sI)
      } else {
        const RI = new Float32Array(II, QI, cI);
        lI.set(RI)
      } else MI(II, QI, TI, RI, sI, cI, eI, ((II, sI) => {
        for (let WI = 0; WI < RI; WI++) lI[sI + WI] = II[WI]
      }))
    }

    function cI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(II)) {
        for (let QI = 0; QI < RI; QI++)
          if (II[sI + QI] - WI > 65535) return !0;
        return !1
      }
      return 4 === II.BYTES_PER_ELEMENT
    }

    function zI(II) {
      const RI = II.buffer;
      if (RI instanceof ArrayBuffer) return II;
      const sI = new ArrayBuffer(II.byteLength);
      return new Uint8Array(sI).set(new Uint8Array(RI, II.byteOffset, II.byteLength)), sI
    }
  },
  43518: (II, RI, sI) => {
    sI.d(RI, {
      b: () => pI,
      f: () => SI,
      l: () => HI,
      j: () => ZI,
      m: () => LI
    });
    class WI {
      constructor() {
        this.children = []
      }
      isValid(II) {
        return !0
      }
      process(II, RI, sI) {
        let WI = "";
        if (this.line) {
          let sI = this.line;
          const QI = RI.processor;
          if (QI) {
            QI.lineProcessor && (sI = QI.lineProcessor(sI, RI.isFragment, RI.processingContext));
            const WI = RI.processor?.attributeKeywordName ?? "attribute",
              TI = RI.isFragment && RI.processor?.varyingFragmentKeywordName ? RI.processor?.varyingFragmentKeywordName : !RI.isFragment && RI.processor?.varyingVertexKeywordName ? RI.processor?.varyingVertexKeywordName : "varying";
            if (!RI.isFragment && QI.attributeProcessor && this.line.startsWith(WI)) sI = QI.attributeProcessor(this.line, II, RI.processingContext);
            else if (QI.varyingProcessor && (QI.varyingCheck?.(this.line, RI.isFragment) || !QI.varyingCheck && this.line.startsWith(TI))) sI = QI.varyingProcessor(this.line, RI.isFragment, II, RI.processingContext);
            else if (QI.uniformProcessor && QI.uniformRegexp && QI.uniformRegexp.test(this.line)) RI.lookForClosingBracketForUniformBuffer || (sI = QI.uniformProcessor(this.line, RI.isFragment, II, RI.processingContext));
            else if (QI.uniformBufferProcessor && QI.uniformBufferRegexp && QI.uniformBufferRegexp.test(this.line)) RI.lookForClosingBracketForUniformBuffer || (sI = QI.uniformBufferProcessor(this.line, RI.isFragment, RI.processingContext), RI.lookForClosingBracketForUniformBuffer = !0);
            else if (QI.textureProcessor && QI.textureRegexp && QI.textureRegexp.test(this.line)) sI = QI.textureProcessor(this.line, RI.isFragment, II, RI.processingContext);
            else if ((QI.uniformProcessor || QI.uniformBufferProcessor) && this.line.startsWith("uniform") && !RI.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? QI.uniformProcessor && (sI = QI.uniformProcessor(this.line, RI.isFragment, II, RI.processingContext)) : QI.uniformBufferProcessor && (sI = QI.uniformBufferProcessor(this.line, RI.isFragment, RI.processingContext), RI.lookForClosingBracketForUniformBuffer = !0)
            }
            RI.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (RI.lookForClosingBracketForUniformBuffer = !1, QI.endOfUniformBufferProcessor && (sI = QI.endOfUniformBufferProcessor(this.line, RI.isFragment, RI.processingContext)))
          }
          WI += sI + "\n"
        }
        for (const QI of this.children) WI += QI.process(II, RI, sI);
        return this.additionalDefineKey && (II[this.additionalDefineKey] = this.additionalDefineValue || "true", sI[this.additionalDefineKey] = II[this.additionalDefineKey]), WI
      }
    }
    class QI {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(II) {
        this._lines.length = 0;
        for (const RI of II) {
          if (!RI || "\r" === RI) continue;
          if ("#" === RI[0]) {
            this._lines.push(RI);
            continue
          }
          const II = RI.trim();
          if (!II) continue;
          if (II.startsWith("//")) {
            this._lines.push(RI);
            continue
          }
          const sI = II.indexOf(";");
          if (-1 === sI) this._lines.push(II);
          else if (sI === II.length - 1) II.length > 1 && this._lines.push(II);
          else {
            const II = RI.split(";");
            for (let RI = 0; RI < II.length; RI++) {
              let sI = II[RI];
              sI && (sI = sI.trim(), sI && this._lines.push(sI + (RI !== II.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class TI extends WI {
      process(II, RI, sI) {
        for (let WI = 0; WI < this.children.length; WI++) {
          const QI = this.children[WI];
          if (QI.isValid(II)) return QI.process(II, RI, sI)
        }
        return ""
      }
    }
    class eI extends WI {
      isValid(II) {
        return this.testExpression.isTrue(II)
      }
    }
    class gI {
      isTrue(II) {
        return !0
      }
      static postfixToInfix(II) {
        const RI = [];
        for (const sI of II)
          if (void 0 === gI._OperatorPriority[sI]) RI.push(sI);
          else {
            const II = RI[RI.length - 1],
              WI = RI[RI.length - 2];
            RI.length -= 2, RI.push(`(${WI}${sI}${II})`)
          } return RI[RI.length - 1]
      }
      static infixToPostfix(II) {
        const RI = gI._InfixToPostfixCache.get(II);
        if (RI) return RI.accessTime = Date.now(), RI.result;
        if (!II.includes("&&") && !II.includes("||") && !II.includes(")") && !II.includes("(")) return [II];
        const sI = [];
        let WI = -1;
        const QI = () => {
            lI = lI.trim(), "" !== lI && (sI.push(lI), lI = "")
          },
          TI = II => {
            WI < gI._Stack.length - 1 && (gI._Stack[++WI] = II)
          },
          eI = () => gI._Stack[WI],
          MI = () => -1 === WI ? "!!INVALID EXPRESSION!!" : gI._Stack[WI--];
        let OI = 0,
          lI = "";
        for (; OI < II.length;) {
          const RI = II.charAt(OI),
            AI = OI < II.length - 1 ? II.substring(OI, 2 + OI) : "";
          if ("(" === RI) lI = "", TI(RI);
          else if (")" === RI) {
            for (QI(); - 1 !== WI && "(" !== eI();) sI.push(MI());
            MI()
          } else if (gI._OperatorPriority[AI] > 1) {
            for (QI(); - 1 !== WI && gI._OperatorPriority[eI()] >= gI._OperatorPriority[AI];) sI.push(MI());
            TI(AI), OI++
          } else lI += RI;
          OI++
        }
        for (QI(); - 1 !== WI;) "(" === eI() ? MI() : sI.push(MI());
        return gI._InfixToPostfixCache.size >= gI.InfixToPostfixCacheLimitSize && gI.ClearCache(), gI._InfixToPostfixCache.set(II, {
          result: sI,
          accessTime: Date.now()
        }), sI
      }
      static ClearCache() {
        const II = Array.from(gI._InfixToPostfixCache.entries()).sort(((II, RI) => II[1].accessTime - RI[1].accessTime));
        for (let RI = 0; RI < gI.InfixToPostfixCacheCleanupSize; RI++) gI._InfixToPostfixCache.delete(II[RI][0])
      }
    }
    gI.InfixToPostfixCacheLimitSize = 5e4, gI.InfixToPostfixCacheCleanupSize = 25e3, gI._InfixToPostfixCache = new Map, gI._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, gI._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class MI extends gI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = II, this.not = RI
      }
      isTrue(II) {
        let RI = void 0 !== II[this.define];
        return this.not && (RI = !RI), RI
      }
    }
    class OI extends gI {
      isTrue(II) {
        return this.leftOperand.isTrue(II) || this.rightOperand.isTrue(II)
      }
    }
    class lI extends gI {
      isTrue(II) {
        return this.leftOperand.isTrue(II) && this.rightOperand.isTrue(II)
      }
    }
    class AI extends gI {
      constructor(II, RI, sI) {
        super(), this.define = II, this.operand = RI, this.testValue = sI
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(II) {
        let RI = !1;
        const sI = parseInt(void 0 != II[this.define] ? II[this.define] : this.define),
          WI = parseInt(void 0 != II[this.testValue] ? II[this.testValue] : this.testValue);
        if (isNaN(sI) || isNaN(WI)) return !1;
        switch (this.operand) {
          case ">":
            RI = sI > WI;
            break;
          case "<":
            RI = sI < WI;
            break;
          case "<=":
            RI = sI <= WI;
            break;
          case ">=":
            RI = sI >= WI;
            break;
          case "==":
            RI = sI === WI;
            break;
          case "!=":
            RI = sI !== WI
        }
        return RI
      }
    }
    var cI = sI(43516),
      zI = sI(43512);
    const JI = /defined\s*?\((.+?)\)/g,
      qI = /defined\s*?\[(.+?)\]/g,
      XI = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      wI = /__decl__/,
      EI = /light\{X\}.(\w*)/g,
      kI = /\{X\}/g,
      bI = [],
      xI = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function SI(II) {
      II.processor && II.processor.initializeShaders && II.processor.initializeShaders(II.processingContext)
    }

    function HI(II, RI, sI, WI) {
      RI.processor?.preProcessShaderCode && (II = RI.processor.preProcessShaderCode(II, RI.isFragment)), ZI(II, RI, (II => {
        RI.processCodeAfterIncludes && (II = RI.processCodeAfterIncludes(RI.isFragment ? "fragment" : "vertex", II, RI.defines));
        const QI = function(II, RI, sI) {
          let WI = function(II, RI) {
            if (RI.processor?.noPrecision) return II;
            const sI = RI.shouldUseHighPrecisionShader; - 1 === II.indexOf("precision highp float") ? II = sI ? "precision highp float;\n" + II : "precision mediump float;\n" + II : sI || (II = II.replace("precision highp float", "precision mediump float"));
            return II
          }(II, RI);
          if (!RI.processor) return WI;
          if (0 === RI.processor.shaderLanguage && -1 !== WI.indexOf("#version 3") && (WI = WI.replace("#version 300 es", ""), !RI.processor.parseGLES3)) return WI;
          const QI = RI.defines,
            TI = nI(RI, sI);
          RI.processor.preProcessor && (WI = RI.processor.preProcessor(WI, QI, TI, RI.isFragment, RI.processingContext));
          const eI = {};
          WI = jI(WI, TI, RI, eI), RI.processor.postProcessor && (WI = RI.processor.postProcessor(WI, QI, RI.isFragment, RI.processingContext, sI ? {
            drawBuffersExtensionDisabled: !sI.getCaps().drawBuffersExtension
          } : {}, TI, eI));
          sI?._features.needShaderCodeInlining && (WI = sI.inlineShaderCode(WI));
          return WI
        }(II, RI, WI);
        sI(QI, II)
      }))
    }

    function pI(II, RI, sI) {
      return sI.processor && sI.processor.finalizeShaders ? sI.processor.finalizeShaders(II, RI, sI.processingContext) : {
        vertexCode: II,
        fragmentCode: RI
      }
    }

    function vI(II) {
      const RI = /defined\((.+)\)/.exec(II);
      if (RI && RI.length) return new MI(RI[1].trim(), "!" === II[0]);
      const sI = ["==", "!=", ">=", "<=", "<", ">"];
      let WI = "",
        QI = 0;
      for (WI of sI)
        if (QI = II.indexOf(WI), QI > -1) break;
      if (-1 === QI) return new MI(II);
      const TI = II.substring(0, QI).trim(),
        eI = II.substring(QI + WI.length).trim();
      return new AI(TI, WI, eI)
    }

    function KI(II, RI) {
      const sI = new eI,
        WI = II.substring(0, RI);
      let QI = II.substring(RI);
      return QI = QI.substring(0, (QI.indexOf("//") + 1 || QI.length + 1) - 1).trim(), sI.testExpression = "#ifdef" === WI ? new MI(QI) : "#ifndef" === WI ? new MI(QI, !0) : function(II) {
        II = II.replace(JI, "defined[$1]");
        const RI = gI.infixToPostfix(II),
          sI = [];
        for (const QI of RI)
          if ("||" !== QI && "&&" !== QI) sI.push(QI);
          else if (sI.length >= 2) {
          let II = sI[sI.length - 1],
            RI = sI[sI.length - 2];
          sI.length -= 2;
          const WI = "&&" == QI ? new lI : new OI;
          "string" === typeof II && (II = II.replace(qI, "defined($1)")), "string" === typeof RI && (RI = RI.replace(qI, "defined($1)")), WI.leftOperand = "string" === typeof RI ? vI(RI) : RI, WI.rightOperand = "string" === typeof II ? vI(II) : II, sI.push(WI)
        }
        let WI = sI[sI.length - 1];
        return "string" === typeof WI && (WI = WI.replace(qI, "defined($1)")), "string" === typeof WI ? vI(WI) : WI
      }(QI), sI
    }

    function rI(II, RI, sI, QI) {
      let TI;
      for (; dI(II, sI, QI);) {
        TI = II.currentLine;
        const eI = TI.substring(0, 5).toLowerCase();
        if ("#else" === eI) {
          const sI = new WI;
          return RI.children.push(sI), void dI(II, sI, QI)
        }
        if ("#elif" === eI) {
          const II = KI(TI, 5);
          RI.children.push(II), sI = II
        }
      }
    }

    function dI(II, RI, sI) {
      for (; II.canRead;) {
        II.lineIndex++;
        const QI = II.currentLine;
        if (QI.indexOf("#") >= 0) {
          const WI = xI.exec(QI);
          if (WI && WI.length) {
            switch (WI[0]) {
              case "#ifdef": {
                const WI = new TI;
                RI.children.push(WI);
                const eI = KI(QI, 6);
                WI.children.push(eI), rI(II, WI, eI, sI);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const WI = new TI;
                RI.children.push(WI);
                const eI = KI(QI, 7);
                WI.children.push(eI), rI(II, WI, eI, sI);
                break
              }
              case "#if": {
                const WI = new TI,
                  eI = KI(QI, 3);
                RI.children.push(WI), WI.children.push(eI), rI(II, WI, eI, sI);
                break
              }
            }
            continue
          }
        }
        const eI = new WI;
        if (eI.line = QI, RI.children.push(eI), "#" === QI[0] && "d" === QI[1]) {
          const II = QI.replace(";", "").split(" ");
          eI.additionalDefineKey = II[1], 3 === II.length && (eI.additionalDefineValue = II[2])
        }
      }
      return !1
    }

    function jI(II, RI, sI, TI) {
      const eI = new WI,
        gI = new QI;
      return gI.lineIndex = -1, gI.lines = II.split("\n"), dI(gI, eI, TI), eI.process(RI, sI, TI)
    }

    function nI(II, RI) {
      const sI = II.defines,
        WI = {};
      for (const QI of sI) {
        const II = QI.replace("#define", "").replace(";", "").trim().split(" ");
        WI[II[0]] = II.length > 1 ? II[1] : ""
      }
      return 0 === II.processor?.shaderLanguage && (WI.GL_ES = "true"), WI.__VERSION__ = II.version, WI[II.platformName] = "true", (0, zI.e)(WI, RI?.isNDCHalfZRange, RI?.OeI, RI?.useExactSrgbConversions), WI
    }

    function ZI(II, RI, sI) {
      let WI;
      for (bI.length = 0; null !== (WI = XI.exec(II));) bI.push(WI);
      let QI = [II],
        TI = !1;
      for (const gI of bI) {
        let II = gI[1];
        if (-1 !== II.indexOf("__decl__") && (II = II.replace(wI, ""), RI.supportsUniformBuffers && (II = II.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), II += "Declaration"), !RI.includesShadersStore[II]) {
          const WI = RI.shadersRepository + "ShadersInclude/" + II + ".fx";
          return void LI.loadFile(WI, (WI => {
            RI.includesShadersStore[II] = WI, ZI(QI.join(""), RI, sI)
          }))
        } {
          let sI = RI.includesShadersStore[II];
          if (gI[2]) {
            const II = gI[3].split(",");
            for (let RI = 0; RI < II.length; RI += 2) {
              const WI = new RegExp(II[RI], "g"),
                QI = II[RI + 1];
              sI = sI.replace(WI, QI)
            }
          }
          if (gI[4]) {
            const II = gI[5];
            if (-1 !== II.indexOf("..")) {
              const WI = II.split(".."),
                QI = parseInt(WI[0]);
              let TI = parseInt(WI[1]),
                eI = sI.slice(0);
              sI = "", isNaN(TI) && (TI = RI.indexParameters[WI[1]]);
              for (let II = QI; II < TI; II++) RI.supportsUniformBuffers || (eI = eI.replace(EI, ((II, RI) => RI + "{X}"))), sI += eI.replace(kI, II.toString()) + "\n"
            } else RI.supportsUniformBuffers || (sI = sI.replace(EI, ((II, RI) => RI + "{X}"))), sI = sI.replace(kI, II)
          }
          const WI = [];
          for (const II of QI) {
            const RI = II.split(gI[0]);
            for (let II = 0; II < RI.length - 1; II++) WI.push(RI[II]), WI.push(sI);
            WI.push(RI[RI.length - 1])
          }
          QI = WI, TI = TI || sI.indexOf("#include<") >= 0 || sI.indexOf("#include <") >= 0
        }
      }
      bI.length = 0;
      const eI = QI.join("");
      TI ? ZI(eI.toString(), RI, sI) : sI(eI)
    }
    const LI = {
      loadFile: (II, RI, sI, WI, QI, TI) => {
        throw (0, cI.l)("FileTools")
      }
    }
  },
  43512: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => TI,
      e: () => gI,
      g: () => eI,
      j: () => MI
    });
    var WI = sI(43516);
    const QI = {};

    function TI(II, RI) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (RI ? RI + "\n" : "") + II
    }

    function eI(II, RI, sI, TI, eI, gI, MI) {
      const OI = MI || QI.loadFile;
      if (!OI) throw (0, WI.l)("FileTools");
      return OI(II, RI, sI, TI, eI, gI)
    }

    function gI(II, RI, sI, WI) {
      if (II) return RI ? II.IS_NDC_HALF_ZRANGE = "" : delete II.IS_NDC_HALF_ZRANGE, sI ? II.USE_REVERSE_DEPTHBUFFER = "" : delete II.USE_REVERSE_DEPTHBUFFER, void(WI ? II.USE_EXACT_SRGB_CONVERSIONS = "" : delete II.USE_EXACT_SRGB_CONVERSIONS);
      {
        let II = "";
        return RI && (II += "#define IS_NDC_HALF_ZRANGE"), sI && (II && (II += "\n"), II += "#define USE_REVERSE_DEPTHBUFFER"), WI && (II && (II += "\n"), II += "#define USE_EXACT_SRGB_CONVERSIONS"), II
      }
    }

    function MI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        WI = arguments.length > 3 ? arguments[3] : void 0;
      switch (II) {
        case 3: {
          const II = new Int8Array(RI);
          return WI && II.set(new Int8Array(WI)), II
        }
        case 0: {
          const II = new Uint8Array(RI);
          return WI && II.set(new Uint8Array(WI)), II
        }
        case 4: {
          const II = "number" !== typeof RI ? new Int16Array(RI) : new Int16Array(sI ? RI / 2 : RI);
          return WI && II.set(new Int16Array(WI)), II
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const II = "number" !== typeof RI ? new Uint16Array(RI) : new Uint16Array(sI ? RI / 2 : RI);
          return WI && II.set(new Uint16Array(WI)), II
        }
        case 6: {
          const II = "number" !== typeof RI ? new Int32Array(RI) : new Int32Array(sI ? RI / 4 : RI);
          return WI && II.set(new Int32Array(WI)), II
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const II = "number" !== typeof RI ? new Uint32Array(RI) : new Uint32Array(sI ? RI / 4 : RI);
          return WI && II.set(new Uint32Array(WI)), II
        }
        case 1: {
          const II = "number" !== typeof RI ? new Float32Array(RI) : new Float32Array(sI ? RI / 4 : RI);
          return WI && II.set(new Float32Array(WI)), II
        }
      }
      const QI = new Uint8Array(RI);
      return WI && QI.set(new Uint8Array(WI)), QI
    }
  },
  43516: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      g: () => lI,
      h: () => MI,
      l: () => QI
    });
    const WI = {};

    function QI(II) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !WI[II]) return WI[II] = !0, `${II} needs to be imported before as it contains a side-effect required by your code.`
    }
    const TI = {};
    let eI = !1,
      gI = 0;

    function MI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const WI = function() {
        if ((sI || eI) && 0 === gI) {
          const sI = `${II}.${RI}`;
          TI[sI] || (TI[sI] = !0, console.warn(`[Babylon.js] ${sI}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return WI.__isSideEffectStub = !0, WI
    }

    function OI(II) {
      return !!II && !II.__isSideEffectStub
    }

    function lI(II, RI) {
      return {
        get() {},
        set(II) {
          Object.defineProperty(this, RI, {
            value: II,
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
  43499: (II, RI, sI) => {
    function WI() {
      return "undefined" !== typeof window
    }

    function QI() {
      return "undefined" !== typeof navigator
    }

    function TI() {
      return "undefined" !== typeof document
    }

    function eI(II) {
      let RI = "",
        sI = II.firstChild;
      for (; sI;) 3 === sI.nodeType && (RI += sI.textContent), sI = sI.nextSibling;
      return RI
    }
    sI.d(RI, {
      b: () => eI,
      e: () => TI,
      i: () => QI,
      l: () => WI
    })
  },
  43682: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      c: () => QI,
      d: () => TI
    });
    class WI extends Error {}
    WI._setPrototypeOf = Object.setPrototypeOf || ((II, RI) => (II.__proto__ = RI, II));
    const QI = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class TI extends WI {
      constructor(II, RI, sI) {
        super(II), this.errorCode = RI, this.innerError = sI, this.name = "RuntimeError", WI._setPrototypeOf(this, TI.prototype)
      }
    }
  },
  43673: (II, RI, sI) => {
    sI.d(RI, {
      d: () => nI,
      f: () => kI,
      h: () => KI,
      i: () => dI,
      k: () => pI,
      l: () => SI,
      n: () => HI,
      r: () => iI,
      v: () => vI,
      w: () => bI
    });
    var WI = sI(43675),
      QI = sI(43499),
      TI = sI(40266);
    class eI {}
    eI.FilesToLoad = {};
    var gI = sI(43682),
      MI = sI(43687),
      OI = sI(40261),
      lI = sI(43512),
      AI = sI(43518),
      cI = sI(41907),
      zI = sI(43521),
      JI = sI(43690);
    const qI = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class XI extends gI.d {
      constructor(II, RI) {
        super(II, gI.c.LoadFileError), this.name = "LoadFileError", gI.b._setPrototypeOf(this, XI.prototype), RI instanceof WI.c ? this.request = RI : this.file = RI
      }
    }
    class wI extends gI.d {
      constructor(II, RI) {
        super(II, gI.c.RequestFileError), this.request = RI, this.name = "RequestFileError", gI.b._setPrototypeOf(this, wI.prototype)
      }
    }
    class EI extends gI.d {
      constructor(II, RI) {
        super(II, gI.c.ReadFileError), this.file = RI, this.name = "ReadFileError", gI.b._setPrototypeOf(this, EI.prototype)
      }
    }
    const kI = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (sI, WI, QI) => 0 !== WI.status || QI >= II || -1 !== sI.indexOf("file:") ? -1 : Math.pow(2, QI) * RI
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: II => II,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: II => II,
        CleanUrl: II => II = II.replace(/#/gm, "%23")
      },
      bI = (II, RI) => {
        if ((!II || 0 !== II.indexOf("data:")) && kI.CorsBehavior)
          if ("string" === typeof kI.CorsBehavior || kI.CorsBehavior instanceof String) RI.crossOrigin = kI.CorsBehavior;
          else {
            const sI = kI.CorsBehavior(II);
            sI && (RI.crossOrigin = sI)
          }
      },
      xI = {
        getRequiredSize: null
      },
      SI = function(II, RI, sI, QI) {
        let TI, gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          lI = arguments.length > 5 ? arguments[5] : void 0,
          AI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : OI.e.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !AI?._features.forceBitmapOverHTMLImageElement) return sI("LoadImage is only supported in web or BabylonNative environments."), null;
        if (AI?._features.forceBitmapOverHTMLImageElement && "string" !== typeof II && "undefined" !== typeof Blob) {
          let WI;
          if (II instanceof Blob) WI = II;
          else {
            const RI = II instanceof ArrayBuffer ? II : (0, JI.j)(II);
            WI = new Blob([RI], {
              type: gI
            })
          }
          return AI.createImageBitmap(WI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...lI
          }).then(RI).catch((RI => {
            sI && sI("Error while trying to load image: " + II, RI)
          })), null
        }
        let cI = !1;
        if (II instanceof ArrayBuffer || ArrayBuffer.isView(II))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let RI;
            RI = II instanceof ArrayBuffer ? II : (0, JI.j)(II), TI = URL.createObjectURL(new Blob([RI], {
              type: gI
            })), cI = !0
          } else TI = `data:${gI};base64,` + (0, MI.i)(II);
        else II instanceof Blob ? (TI = URL.createObjectURL(II), cI = !0) : (TI = kI.CleanUrl(II), TI = kI.PreprocessUrl(TI));
        const zI = RI => {
          if (sI) {
            const WI = TI || II.toString();
            sI(`Error while trying to load image: ${0===WI.indexOf("http")||WI.length<=128?WI:WI.slice(0,128)+"..."}`, RI)
          }
        };
        if (AI?._features.forceBitmapOverHTMLImageElement) return pI(TI, (WI => {
          AI.createImageBitmap(new Blob([WI], {
            type: gI
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...lI
          }).then((II => {
            RI(II), cI && URL.revokeObjectURL(TI)
          })).catch((RI => {
            sI && sI("Error while trying to load image: " + II, RI)
          }))
        }), void 0, QI || void 0, !0, ((II, RI) => {
          zI(RI)
        })), null;
        const qI = new Image;
        if (xI.getRequiredSize) {
          const RI = xI.getRequiredSize(II);
          RI.width && (qI.width = RI.width), RI.height && (qI.height = RI.height)
        }
        bI(TI, qI);
        const XI = [],
          wI = () => {
            for (const II of XI) II.target.removeEventListener(II.name, II.handler);
            XI.length = 0
          };
        XI.push({
          target: qI,
          name: "load",
          handler: () => {
            wI(), RI(qI), cI && qI.src && URL.revokeObjectURL(qI.src)
          }
        }), XI.push({
          target: qI,
          name: "error",
          handler: II => {
            wI(), zI(II), cI && qI.src && URL.revokeObjectURL(qI.src)
          }
        }), XI.push({
          target: document,
          name: "securitypolicyviolation",
          handler: II => {
            if (II.blockedURI !== qI.src || "cA" === II.disposition) return;
            wI();
            const RI = new Error(`CSP violation of policy ${II.effectiveDirective} ${II.blockedURI}. Current policy is ${II.originalPolicy}`);
            OI.e.UseFallbackTexture = !1, zI(RI), cI && qI.src && URL.revokeObjectURL(qI.src), qI.src = ""
          }
        }), (() => {
          for (const II of XI) II.target.addEventListener(II.name, II.handler)
        })();
        const EI = "blob:" === TI.substring(0, 5),
          SI = "data:" === TI.substring(0, 5),
          HI = () => {
            EI || SI || !WI.c.IsCustomRequestAvailable ? qI.src = TI : pI(TI, ((II, RI, sI) => {
              const WI = new Blob([II], {
                  type: !gI && sI ? sI : gI
                }),
                QI = URL.createObjectURL(WI);
              cI = !0, qI.src = QI
            }), void 0, QI || void 0, !0, ((II, RI) => {
              zI(RI)
            }))
          },
          vI = () => {
            QI && QI.loadImage(TI, qI)
          };
        if (!EI && !SI && QI && QI.enableTexturesOffline) QI.open(vI, HI);
        else {
          if (-1 !== TI.indexOf("file:")) {
            const II = decodeURIComponent(TI.substring(5).toLowerCase());
            if (eI.FilesToLoad[II] && "undefined" !== typeof URL) {
              try {
                let RI;
                try {
                  RI = URL.createObjectURL(eI.FilesToLoad[II])
                } catch (KI) {
                  RI = URL.createObjectURL(eI.FilesToLoad[II])
                }
                qI.src = RI, cI = !0
              } catch (rI) {
                qI.src = ""
              }
              return qI
            }
          }
          HI()
        }
        return qI
      },
      HI = (II, RI, sI, WI, QI) => {
        const eI = new FileReader,
          gI = {
            onCompleteObservable: new TI.d,
            abort: () => eI.abort()
          };
        return eI.onloadend = () => gI.onCompleteObservable.notifyObservers(gI), QI && (eI.onerror = () => {
          QI(new EI(`Unable to read ${II.name}`, II))
        }), eI.onload = II => {
          RI(II.target.result)
        }, sI && (eI.onprogress = sI), WI ? eI.readAsArrayBuffer(II) : eI.readAsText(II), gI
      },
      pI = (II, RI, sI, WI, QI, MI, OI) => {
        if (II.name) return HI(II, RI, sI, QI, MI ? II => {
          MI(void 0, II)
        } : void 0);
        const lI = II;
        if (-1 !== lI.indexOf("file:")) {
          let II = decodeURIComponent(lI.substring(5).toLowerCase());
          0 === II.indexOf("./") && (II = II.substring(2));
          const WI = eI.FilesToLoad[II];
          if (WI) return HI(WI, RI, sI, QI, MI ? II => MI(void 0, new XI(II.message, II.file)) : void 0)
        }
        const {
          match: AI,
          type: JI
        } = jI(lI);
        if (AI) {
          const II = {
            onCompleteObservable: new TI.d,
            abort: () => () => {}
          };
          try {
            const II = QI ? nI(lI) : ZI(lI);
            RI(II, void 0, JI)
          } catch (gI) {
            MI ? MI(void 0, gI) : cI.c.Error(gI.message || "Failed to parse the Data URL")
          }
          return zI.d.SetImmediate((() => {
            II.onCompleteObservable.notifyObservers(II)
          })), II
        }
        return vI(lI, ((II, sI) => {
          RI(II, sI?.responseURL, sI?.getResponseHeader("content-type"))
        }), sI, WI, QI, MI ? II => {
          MI(II.request, new XI(II.message, II.request))
        } : void 0, OI)
      },
      vI = (II, RI, sI, eI, gI, MI, lI) => {
        null !== eI && (eI ?? (eI = OI.e.LastCreatedScene?.offlineProvider)), II = kI.CleanUrl(II), II = kI.PreprocessUrl(II);
        const AI = kI.BaseUrl + II;
        let zI = !1;
        const JI = {
            onCompleteObservable: new TI.d,
            abort: () => zI = !0
          },
          qI = () => {
            let II, TI = new WI.c,
              eI = null;
            const OI = () => {
              TI && (sI && TI.removeEventListener("progress", sI), II && TI.removeEventListener("readystatechange", II), TI.removeEventListener("loadend", qI))
            };
            let qI = () => {
              OI(), JI.onCompleteObservable.notifyObservers(JI), JI.onCompleteObservable.clear(), sI = void 0, II = null, qI = null, MI = void 0, lI = void 0, RI = void 0
            };
            JI.abort = () => {
              zI = !0, qI && qI(), TI && TI.readyState !== (XMLHttpRequest.DONE || 4) && TI.abort(), null !== eI && (clearTimeout(eI), eI = null), TI = null
            };
            const XI = II => {
                const RI = II.message || "Unknown error";
                MI && TI ? MI(new wI(RI, TI)) : cI.c.Error(RI)
              },
              EI = cI => {
                if (TI) {
                  if (TI.open("GET", AI), lI) try {
                    lI(TI)
                  } catch (JI) {
                    return void XI(JI)
                  }
                  gI && (TI.responseType = "arraybuffer"), sI && TI.addEventListener("progress", sI), qI && TI.addEventListener("loadend", qI), II = () => {
                    if (!zI && TI && TI.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (II && TI.removeEventListener("readystatechange", II), TI.status >= 200 && TI.status < 300 || 0 === TI.status && (!(0, QI.l)() || rI())) {
                        const II = gI ? TI.response : TI.responseText;
                        if (null !== II) {
                          try {
                            RI && RI(II, TI)
                          } catch (JI) {
                            XI(JI)
                          }
                          return
                        }
                      }
                      const sI = kI.DefaultRetryStrategy;
                      if (sI) {
                        const II = sI(AI, TI, cI);
                        if (-1 !== II) return OI(), TI = new WI.c, void(eI = setTimeout((() => EI(cI + 1)), II))
                      }
                      const lI = new wI("Error status: " + TI.status + " " + TI.statusText + " - Unable to load " + AI, TI);
                      MI && MI(lI)
                    }
                  }, TI.addEventListener("readystatechange", II), TI.send()
                }
              };
            EI(0)
          };
        if (eI && eI.enableSceneOffline && !II.startsWith("blob:")) {
          const WI = II => {
              II && II.status > 400 ? MI && MI(II) : qI()
            },
            QI = () => {
              eI && eI.loadFile(kI.BaseUrl + II, (II => {
                !zI && RI && RI(II), JI.onCompleteObservable.notifyObservers(JI)
              }), sI ? II => {
                !zI && sI && sI(II)
              } : void 0, WI, gI)
            };
          eI.open(QI, WI)
        } else qI();
        return JI
      },
      KI = II => {
        const {
          match: RI,
          type: sI
        } = jI(II);
        if (RI) return sI || void 0;
        const WI = II.lastIndexOf(".");
        switch (II.substring(WI + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "EY":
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
      rI = () => "undefined" !== typeof location && "file:" === location.protocol,
      dI = II => qI.test(II),
      jI = II => {
        const RI = qI.exec(II);
        if (null === RI || 0 === RI.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: RI[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function nI(II) {
      return (0, MI.c)(II.split(",")[1])
    }
    const ZI = II => (0, MI.e)(II.split(",")[1]);
    let LI;
    const CI = (II, RI, sI, WI, QI, TI, eI, gI, MI, OI) => {
      LI = {
        DecodeBase64UrlToBinary: II,
        DecodeBase64UrlToString: RI,
        DefaultRetryStrategy: sI.DefaultRetryStrategy,
        BaseUrl: sI.BaseUrl,
        CorsBehavior: sI.CorsBehavior,
        PreprocessUrl: sI.PreprocessUrl,
        IsBase64DataUrl: WI,
        IsFileURL: QI,
        LoadFile: TI,
        LoadImage: eI,
        ReadFile: gI,
        RequestFile: MI,
        SetCorsBehavior: OI
      }, Object.defineProperty(LI, "DefaultRetryStrategy", {
        get: function() {
          return sI.DefaultRetryStrategy
        },
        set: function(II) {
          sI.DefaultRetryStrategy = II
        }
      }), Object.defineProperty(LI, "BaseUrl", {
        get: function() {
          return sI.BaseUrl
        },
        set: function(II) {
          sI.BaseUrl = II
        }
      }), Object.defineProperty(LI, "PreprocessUrl", {
        get: function() {
          return sI.PreprocessUrl
        },
        set: function(II) {
          sI.PreprocessUrl = II
        }
      }), Object.defineProperty(LI, "CorsBehavior", {
        get: function() {
          return sI.CorsBehavior
        },
        set: function(II) {
          sI.CorsBehavior = II
        }
      })
    };
    let FI = !1;

    function iI() {
      FI || (FI = !0, CI(nI, ZI, kI, dI, rI, pI, SI, HI, vI, bI), lI.b.loadFile = pI, lI.b.loadImage = SI, AI.m.loadFile = pI)
    }
  },
  43694: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      h: () => TI,
      l: () => eI
    });
    let WI = null;

    function QI() {
      if (WI) return WI;
      const II = new ArrayBuffer(4),
        RI = new Float32Array(II),
        sI = new Uint32Array(II),
        QI = new Uint32Array(512),
        TI = new Uint32Array(512);
      for (let WI = 0; WI < 256; ++WI) {
        const II = WI - 127;
        II < -24 ? (QI[WI] = 0, QI[256 | WI] = 32768, TI[WI] = 24, TI[256 | WI] = 24) : II < -14 ? (QI[WI] = 1024 >> -II - 14, QI[256 | WI] = 1024 >> -II - 14 | 32768, TI[WI] = -II - 1, TI[256 | WI] = -II - 1) : II <= 15 ? (QI[WI] = II + 15 << 10, QI[256 | WI] = II + 15 << 10 | 32768, TI[WI] = 13, TI[256 | WI] = 13) : II < 128 ? (QI[WI] = 31744, QI[256 | WI] = 64512, TI[WI] = 24, TI[256 | WI] = 24) : (QI[WI] = 31744, QI[256 | WI] = 64512, TI[WI] = 13, TI[256 | WI] = 13)
      }
      const eI = new Uint32Array(2048),
        gI = new Uint32Array(64),
        MI = new Uint32Array(64);
      for (let WI = 1; WI < 1024; ++WI) {
        let II = WI << 13,
          RI = 0;
        for (; 0 === (8388608 & II);) II <<= 1, RI -= 8388608;
        II &= -8388609, RI += 947912704, eI[WI] = II | RI
      }
      for (let WI = 1024; WI < 2048; ++WI) eI[WI] = 939524096 + (WI - 1024 << 13);
      for (let WI = 1; WI < 31; ++WI) gI[WI] = WI << 23;
      gI[31] = 1199570944, gI[32] = 2147483648;
      for (let WI = 33; WI < 63; ++WI) gI[WI] = 2147483648 + (WI - 32 << 23);
      gI[63] = 3347054592;
      for (let WI = 1; WI < 64; ++WI) 32 !== WI && (MI[WI] = 1024);
      return WI = {
        floatView: RI,
        uint32View: sI,
        baseTable: QI,
        shiftTable: TI,
        mantissaTable: eI,
        exponentTable: gI,
        offsetTable: MI
      }, WI
    }
    const TI = 65504;

    function eI(II) {
      const RI = QI();
      RI.floatView[0] = II;
      const sI = RI.uint32View[0],
        WI = sI >> 23 & 511;
      return RI.baseTable[WI] + ((8388607 & sI) >> RI.shiftTable[WI])
    }

    function gI(II) {
      const RI = QI();
      return RI.uint32View[0] = RI.mantissaTable[RI.offsetTable[II >> 10] + (1023 & II)] + RI.exponentTable[II >> 10], RI.floatView[0]
    }
  },
  43687: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => QI,
      i: () => WI
    });
    const WI = II => {
        const RI = ArrayBuffer.isView(II) ? new Uint8Array(II.buffer, II.byteOffset, II.byteLength) : new Uint8Array(II);
        return "function" === typeof RI.toBase64 ? RI.toBase64() : function(II) {
          const RI = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let sI, WI, QI, TI, eI, gI, MI, OI = "",
            lI = 0;
          for (; lI < II.length;) sI = II[lI++], WI = lI < II.length ? II[lI++] : Number.NaN, QI = lI < II.length ? II[lI++] : Number.NaN, TI = sI >> 2, eI = (3 & sI) << 4 | WI >> 4, gI = (15 & WI) << 2 | QI >> 6, MI = 63 & QI, isNaN(WI) ? gI = MI = 64 : isNaN(QI) && (MI = 64), OI += RI.charAt(TI) + RI.charAt(eI) + RI.charAt(gI) + RI.charAt(MI);
          return OI
        }(RI)
      },
      QI = II => atob(II),
      TI = II => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(II).buffer : function(II) {
        const RI = QI(II),
          sI = RI.length,
          WI = new Uint8Array(new ArrayBuffer(sI));
        for (let QI = 0; QI < sI; QI++) WI[QI] = RI.charCodeAt(QI);
        return WI.buffer
      }(II)
  },
  43521: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      e: () => eI
    });
    let WI = [];
    class QI {
      static SetImmediate(II) {
        0 === WI.length && setTimeout((() => {
          const II = WI;
          WI = [];
          for (const RI of II) RI()
        }), 1), WI.push(II)
      }
    }

    function TI(II, RI, sI) {
      try {
        if (II()) return RI(), !0
      } catch (WI) {
        return sI?.(WI), !0
      }
      return !1
    }
    const eI = function(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        eI = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && TI(II, RI, sI)) return null;
      const gI = setInterval((() => {
        TI(II, RI, sI) ? clearInterval(gI) : (QI -= WI, QI < 0 && (clearInterval(gI), sI?.(new Error("Operation timed out after maximum retries. " + (eI || "")), !0)))
      }), WI);
      return () => clearInterval(gI)
    }
  },
  43675: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(WI.CustomRequestHeaders).length > 0 || WI.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(II) {
        return II = (II = II.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(II) {
        return WI.SkipRequestModificationForBabylonCDN && (II.includes("preview.babylonjs.com") || II.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(II) {
        const RI = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (WI._ShouldSkipRequestModifications(II)) return {
          url: II,
          headers: RI
        };
        for (const QI in WI.CustomRequestHeaders) {
          const II = WI.CustomRequestHeaders[QI];
          II && (RI[QI] = II)
        }
        const sI = {
          setRequestHeader: (II, sI) => {
            RI[II] = sI
          }
        };
        for (const QI of WI.CustomRequestModifiers) {
          if (WI._ShouldSkipRequestModifications(II)) break;
          const RI = QI(sI, II);
          "string" === typeof RI && (II = RI)
        }
        return {
          url: II,
          headers: RI
        }
      }
      static async FetchAsync(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sI = RI.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: QI,
            headers: TI
          } = WI._CollectCustomizations(WI._CleanUrl(II), RI.headers ?? {});
          return await fetch(QI, {
            method: sI,
            headers: TI,
            body: RI.body ?? void 0
          })
        }
        return await new Promise(((QI, TI) => {
          const eI = new WI;
          eI.responseType = "arraybuffer", eI.addEventListener("readystatechange", (() => {
            if (4 === eI.readyState)
              if (eI.status >= 200 && eI.status < 300) {
                const II = "undefined" !== typeof Headers ? new Headers : void 0,
                  RI = eI.getResponseHeader("Content-Type");
                RI && II && II.set("Content-Type", RI), "undefined" !== typeof Response ? QI(new Response(eI.response, {
                  status: eI.status,
                  statusText: eI.statusText,
                  headers: II
                })) : QI({
                  ok: !0,
                  status: eI.status,
                  statusText: eI.statusText,
                  headers: {
                    get: II => eI.getResponseHeader(II)
                  },
                  arrayBuffer: async () => await Promise.resolve(eI.response)
                })
              } else TI(new Error(`HTTP ${eI.status} loading '${eI.requestURL}': ${eI.statusText}`))
          })), eI.open(sI, II, RI.headers), eI.send(RI.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(II) {
        this._xhr.onprogress = II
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
      set responseType(II) {
        this._xhr.responseType = II
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(II) {
        this._xhr.timeout = II
      }
      addEventListener(II, RI, sI) {
        this._xhr.addEventListener(II, RI, sI)
      }
      removeEventListener(II, RI, sI) {
        this._xhr.removeEventListener(II, RI, sI)
      }
      abort() {
        this._xhr.abort()
      }
      send(II) {
        this._xhr.send(II)
      }
      open(II, RI, sI) {
        const {
          url: QI,
          headers: TI
        } = WI._CollectCustomizations(RI, sI);
        this._requestURL = WI._CleanUrl(QI), this._xhr.open(II, this._requestURL, !0);
        for (const WI in TI) this._xhr.setRequestHeader(WI, TI[WI])
      }
      setRequestHeader(II, RI) {
        this._xhr.setRequestHeader(II, RI)
      }
      getResponseHeader(II) {
        return this._xhr.getResponseHeader(II)
      }
    }
    WI.CustomRequestHeaders = {}, WI.CustomRequestModifiers = new Array, WI.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);